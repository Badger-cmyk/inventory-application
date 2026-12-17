import { Router } from 'express';

import { instrumentsGet } from '../controllers/instrumentController.js';

const instrumentRouter = Router();

instrumentRouter.get('/:instrumentId', instrumentsGet);

export default instrumentRouter;