import app from './app.v2';

const server = Bun.serve({
    port: process.env.PORT || 3000,
    fetch: app.fetch
});

console.log(`Listening on http://localhost:${server.port} ...`);
