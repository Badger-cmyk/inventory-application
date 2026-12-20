import { Router } from 'express';

import { categoryGet, categoryNewGet, categoryNewPost } from '../controllers/categoryController.js';
import { validateCategory } from '../middleware/categoryValidator.js';
import { typeNewGet, typeNewPost } from '../controllers/typeController.js';
import { loadCategory } from '../middleware/loadCategory.js';
import { validateInstrumentType } from '../middleware/typeValidator.js';

const categoryRouter = Router();

categoryRouter.get('/new', categoryNewGet);
categoryRouter.post('/new', validateCategory, categoryNewPost);
categoryRouter.get('/:categoryId', categoryGet);
categoryRouter.get('/:categoryId/types/new', loadCategory, typeNewGet);
categoryRouter.post('/:categoryId/types/new', loadCategory, validateInstrumentType, typeNewPost);

export default categoryRouter;