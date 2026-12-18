import { Router } from 'express';

import { instrumentsGet, instrumentNewGet } from '../controllers/instrumentController.js';

const instrumentRouter = Router();

instrumentRouter.get('/new', instrumentNewGet)

instrumentRouter.get('/:instrumentId', instrumentsGet);

export default instrumentRouter;