import { insertInstrumentType } from '../db/queries.js';
import { validationResult, matchedData } from 'express-validator';

export function typeNewGet(req, res) {
    res.render('typeForm');
}

export async function typeNewPost(req, res) {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).render('typeForm', {
            errors: errors.array(),
            formData: req.body
        });
    }

    const { name } = matchedData(req);
    const categoryId = res.locals.category.id;

    await insertInstrumentType(categoryId, name);

    res.redirect(`/categories/${categoryId}`);
}