
import { Hono } from 'hono';

// controller
import { getDefaultData } from '@main/controllers/setting.controller.v2';

const setting = new Hono();

setting.get('/site', getDefaultData);

export default setting;
