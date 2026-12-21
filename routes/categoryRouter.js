import { Router } from 'express';

import { categoryGet, categoryNewGet, categoryNewPost, categoryUpdateGet, categoryUpdatePost, categoryDeletePost} from '../controllers/categoryController.js';
import { validateCategory , validateCategoryUpdate} from '../middleware/categoryValidator.js';
import { typeNewGet, typeNewPost, typeDeletePost } from '../controllers/typeController.js';
import { loadCategory } from '../middleware/loadCategory.js';
import { validateInstrumentType } from '../middleware/typeValidator.js';

const categoryRouter = Router();

categoryRouter.get('/new', categoryNewGet);
categoryRouter.post('/new', validateCategory, categoryNewPost);
categoryRouter.get('/:categoryId', loadCategory, categoryGet);
categoryRouter.get('/:categoryId/update', loadCategory, categoryUpdateGet);
categoryRouter.post('/:categoryId/update', loadCategory, validateCategoryUpdate, categoryUpdatePost);
categoryRouter.get('/:categoryId/types/new', loadCategory, typeNewGet);
categoryRouter.post('/:categoryId/types/new', loadCategory, validateInstrumentType, typeNewPost);
categoryRouter.post('/:categoryId/types/:typeId/delete', loadCategory, typeDeletePost);
categoryRouter.post('/:categoryId/delete', loadCategory, categoryDeletePost);

export default categoryRouter;