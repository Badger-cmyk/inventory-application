import { Router } from 'express';

import { instrumentsGet, instrumentNewGet, instrumentNewPost } from '../controllers/instrumentController.js';

const instrumentRouter = Router();

instrumentRouter.get('/new', instrumentNewGet)

instrumentRouter.post('/new', instrumentNewPost)

instrumentRouter.get('/:instrumentId', instrumentsGet);


export default instrumentRouter;