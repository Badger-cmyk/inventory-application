import { Router } from 'express';

import { instrumentsGet, instrumentNewGet, instrumentNewPost, instrumentUpdateGet, instrumentUpdatePost } from '../controllers/instrumentController.js';

const instrumentRouter = Router();

instrumentRouter.get('/new', instrumentNewGet)

instrumentRouter.post('/new', instrumentNewPost)

instrumentRouter.get('/:instrumentId/update', instrumentUpdateGet);

instrumentRouter.post('/:instrumentId/update', instrumentUpdatePost);

instrumentRouter.get('/:instrumentId', instrumentsGet);


export default instrumentRouter;