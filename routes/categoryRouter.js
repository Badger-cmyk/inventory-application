import { Router } from 'express';

import { categoryGet, categoryNewGet, categoryNewPost } from '../controllers/categoryController.js';
import { validateCategory } from '../middleware/categoryValidator.js';

const categoryRouter = Router();

categoryRouter.get('/new', categoryNewGet);
categoryRouter.post('/new', validateCategory, categoryNewPost);
categoryRouter.get('/:categoryId', categoryGet);

export default categoryRouter;