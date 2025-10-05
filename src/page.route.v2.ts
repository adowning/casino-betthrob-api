
import { Hono } from 'hono';

const page = new Hono();

page.get('/', async (c) => {
  const file = Bun.file('src/public/frontend/index.html');
  const content = await file.text();
  return c.html(content);
});

export default page;
