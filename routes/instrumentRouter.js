import { Router } from 'express';

import { instrumentsGet, instrumentNewGet, instrumentNewPost, instrumentUpdateGet, instrumentUpdatePost, instrumentDeletePost } from '../controllers/instrumentController.js';
import { validateInstrument } from '../middleware/instrumentValidator.js';

const instrumentRouter = Router();

instrumentRouter.get('/new', instrumentNewGet);

instrumentRouter.post('/new', validateInstrument, instrumentNewPost);

instrumentRouter.get('/:instrumentId/update', instrumentUpdateGet);

instrumentRouter.post('/:instrumentId/update', validateInstrument, instrumentUpdatePost);

instrumentRouter.post('/:instrumentId/delete', instrumentDeletePost);

instrumentRouter.get('/:instrumentId', instrumentsGet);

export default instrumentRouter;