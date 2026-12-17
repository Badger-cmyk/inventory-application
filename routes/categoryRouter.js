import { Router } from 'express';

import { categoryGet } from '../controllers/categoryController.js';

const categoryRouter = Router();

categoryRouter.get('/:categoryId', categoryGet);

export default categoryRouter;