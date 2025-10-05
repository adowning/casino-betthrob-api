import * as fs from 'fs';
import * as path from 'path';
import { Project, CallExpression, SyntaxKind } from 'ts-morph';

// Initialize ts-morph project
const project = new Project();

function convertJoiToZod(joiSchema: string): string {
    return joiSchema
        .replace(/Joi\.object/g, 'z.object')
        .replace(/Joi\.string/g, 'z.string')
        .replace(/Joi\.number/g, 'z.number')
        .replace(/Joi\.boolean/g, 'z.boolean')
        .replace(/Joi\.date/g, 'z.date')
        .replace(/Joi\.array/g, 'z.array')
        .replace(/\.required\(\)/g, '')
        .replace(/\.optional\(\)/g, '.optional()')
        .replace(/\.allow\(''\)/g, '.optional()')
        .replace(/\.min\((\d+)\)/g, '.min($1)')
        .replace(/\.max\((\d+)\)/g, '.max($1)')
        .replace(/\.email\(\)/g, '.email()')
        .replace(/\.valid\(([^)]+)\)/g, (match, p1) => {
            const values = p1.split(',').map((s: string) => s.trim());
            return `.enum([${values.join(', ')}])`;
        });
}

function camelToWords(s: string) {
    const result = s.replace(/([A-Z])/g, ' $1');
    return result.charAt(0).toUpperCase() + result.slice(1);
}

async function convertRouter(filePath: string) {
    const routerFileName = path.basename(filePath, '.ts');
    const routeName = routerFileName.split('.')[0].replace('.router', '');
    const outputDir = path.resolve(process.cwd(), 'src/main/hono-routes');
    const outputPath = path.join(outputDir, `${routeName}.router.ts`);

    const sourceFile = project.addSourceFileAtPath(filePath);

    let honoOutput = `
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import * as controller from '@main/controllers/${routeName}.controller';

const ErrorSchema = z.object({
  error: z.string(),
});
`;

    const joiSchemas = new Map<string, string>();
    const joiImport = sourceFile.getImportDeclaration((d) =>
        d.getModuleSpecifierValue().startsWith('@main/validators')
    );

    if (joiImport) {
        const moduleSpecifier = joiImport.getModuleSpecifierValue();
        const schemaFilePath = path.resolve(process.cwd(), 'src', 'main', moduleSpecifier.replace('@main', '') + '.ts');

        if (fs.existsSync(schemaFilePath)) {
            const joiSchemaFile = project.addSourceFileAtPath(schemaFilePath);
            joiSchemaFile.getVariableDeclarations().forEach((schema) => {
                const schemaName = schema.getName() + 'Schema';
                const zodSchema = convertJoiToZod(schema.getInitializer()?.getText() || '');
                honoOutput += `const ${schemaName} = ${zodSchema};\n`;
                joiSchemas.set(schema.getName(), schemaName);
            });
        }
    }

    honoOutput += `\nconst ${routeName} = new OpenAPIHono();\n\n`;

    sourceFile.getDescendantsOfKind(SyntaxKind.CallExpression).forEach((callExpr) => {
        const expression = callExpr.getExpression();
        const exprText = expression.getText();

        if (exprText.endsWith('.route') || exprText.startsWith('router.')) {
            let routePath: string | undefined;
            let httpMethod: string | undefined;
            let mainHandler: string | undefined;
            let bodySchema: string | undefined;
            let paramsSchema: string | undefined;

            if (exprText.endsWith('.route')) {
                const parent = callExpr.getParent();
                const routePathArg = callExpr.getArguments()[0];
                if (routePathArg) {
                    routePath = routePathArg.getText().slice(1, -1);
                }

                if (parent && parent.getKind() === SyntaxKind.PropertyAccessExpression) {
                    const methodCall = parent.getParent();
                    if (methodCall && methodCall.getKind() === SyntaxKind.CallExpression) {
                        httpMethod = parent.getName();
                        const handlers = (methodCall as CallExpression).getArguments();
                        if (handlers.length > 0) {
                            mainHandler = handlers[handlers.length - 1].getText();
                        }

                        handlers.forEach((h) => {
                            if (h.getText().includes('validator.body')) {
                                const schemaName = h.getText().match(/joiSchema\.(\w+)/)?.[1];
                                if (schemaName) bodySchema = joiSchemas.get(schemaName);
                            } else if (h.getText().includes('validator.params')) {
                                const schemaName = h.getText().match(/joiSchema\.(\w+)/)?.[1];
                                if (schemaName) paramsSchema = joiSchemas.get(schemaName);
                            }
                        });
                    }
                }
            } else if (exprText.startsWith('router.')) {
                const methodMatch = exprText.match(/router\.(get|post|patch|put|delete)$/);
                if (methodMatch) {
                    httpMethod = methodMatch[1];
                    const routePathArg = callExpr.getArguments()[0];
                    if (routePathArg) {
                        routePath = routePathArg.getText().slice(1, -1);
                    }
                    const handlers = callExpr.getArguments();
                    if (handlers.length > 0) {
                        mainHandler = handlers[handlers.length - 1].getText();
                    }

                    handlers.forEach((h) => {
                        if (h.getText().includes('validator.body')) {
                            const schemaName = h.getText().match(/joiSchema\.(\w+)/)?.[1];
                            if (schemaName) bodySchema = joiSchemas.get(schemaName);
                        } else if (h.getText().includes('validator.params')) {
                            const schemaName = h.getText().match(/joiSchema\.(\w+)/)?.[1];
                            if (schemaName) paramsSchema = joiSchemas.get(schemaName);
                        }
                    });
                }
            }

            if (routePath !== undefined && httpMethod && mainHandler) {
                const routeVarName = `${mainHandler}Route`;
                honoOutput += `const ${routeVarName} = createRoute({\n`;
                honoOutput += `  method: '${httpMethod}',\n`;
                honoOutput += `  path: '${routePath}',\n`;
                honoOutput += `  tags: ['${camelToWords(routeName)}'],\n`;
                honoOutput += `  summary: '${camelToWords(mainHandler)}',\n`;

                if (bodySchema || paramsSchema) {
                    honoOutput += `  request: {\n`;
                    if (paramsSchema) {
                        honoOutput += `    params: ${paramsSchema},\n`;
                    }
                    if (bodySchema) {
                        honoOutput += `    body: {\n`;
                        honoOutput += `      content: {\n`;
                        honoOutput += `        'application/json': {\n`;
                        honoOutput += `          schema: ${bodySchema},\n`;
                        honoOutput += `        },\n`;
                        honoOutput += `      },\n`;
                        honoOutput += `    },\n`;
                    }
                    honoOutput += `  },\n`;
                }

                honoOutput += `  responses: {\n`;
                honoOutput += `    200: {\n`;
                honoOutput += `      description: 'Success',\n`;
                honoOutput += `    },\n`;
                honoOutput += `    400: {\n`;
                honoOutput += `      description: 'Bad Request',\n`;
                honoOutput += `      content: { 'application/json': { schema: ErrorSchema } },\n`;
                honoOutput += `    },\n`;
                honoOutput += `    500: {\n`;
                honoOutput += `      description: 'Internal Server Error',\n`;
                honoOutput += `      content: { 'application/json': { schema: ErrorSchema } },\n`;
                honoOutput += `    },\n`;
                honoOutput += `  },\n`;
                honoOutput += `});\n\n`;

                honoOutput += `${routeName}.openapi(${routeVarName}, controller.${mainHandler} as any);\n\n`;
            }
        }
    });

    honoOutput += `export default ${routeName};\n`;

    fs.writeFileSync(outputPath, honoOutput, { encoding: 'utf-8' });
    console.log(`✅ Converted ${routerFileName} to Hono router at ${outputPath}`);
}

async function main() {
    const routesDir = path.resolve(process.cwd(), 'src/main/routes');
    const outputDir = path.resolve(process.cwd(), 'src/main/hono-routes');

    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }

    const files = fs.readdirSync(routesDir);
    for (const file of files) {
        if (file.endsWith('.router.ts')) {
            await convertRouter(path.join(routesDir, file));
        }
    }
}

main().catch((err) => console.error(err));
