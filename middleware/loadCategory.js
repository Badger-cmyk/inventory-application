import { getCategoryById } from '../db/queries.js';

export async function loadCategory(req, res, next) {
    const { categoryId } = req.params;

    if (!/^\d+$/.test(categoryId)) {
        return res.status(404).render('404', { message: 'Category not found' });
    }

    const category = await getCategoryById(categoryId);

    if (!category) {
        return res.status(404).render('404', { message: 'Category not found' });
    }

    res.locals.category = category;
    next();
}