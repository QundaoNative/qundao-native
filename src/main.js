import './style.css';
import { createOverworld } from './overworld.js';
import { startRouter } from './router.js';

const world = createOverworld((id, event) => navigate(id, event));
const navigate = startRouter(world);
