import { insertInstrumentType, getInstrumentTypeById, countInstrumentsByType, deleteInstrumentType } from '../db/queries.js';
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

export async function typeDeletePost(req, res) {
    const category = res.locals.category;
    const { typeId } = req.params;

    if (!/^\d+$/.test(typeId)) {
        return res.status(404).render('404', {
            message: 'Instrument type not found'
        });
    }

    const instrumentType = await getInstrumentTypeById(typeId);

    if (!instrumentType || String(instrumentType.category_id) !== String(category.id)) {
        return res.status(404).render('404', {
            message: 'Instrument type not found'
        });
    }

    const instrumentCount = await countInstrumentsByType(instrumentType.id);

    if (instrumentCount > 0) {
        return res.status(409).render('cannotDelete', {
            message: `Cannot delete ${instrumentType.name} because it still has ${instrumentCount} instrument${instrumentCount === 1 ? '' : 's'}. Reassign or delete ${instrumentCount === 1 ? 'it' : 'them'} before deleting this type.`,
            backHref: `/categories/${category.id}`,
            backText: `Back to ${category.name}`
        });
    }

    await deleteInstrumentType(instrumentType.id);

    res.redirect(`/categories/${category.id}`);
}