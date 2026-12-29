import './style.css';
import { createOverworld } from './overworld.js';
import { startRouter } from './router.js';

let navigate = () => {};
const world = createOverworld((id, event) => navigate(id, event));
navigate = startRouter(world);
