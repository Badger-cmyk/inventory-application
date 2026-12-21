import { insertInstrumentType, updateInstrumentType, countInstrumentsByType, deleteInstrumentType } from '../db/queries.js';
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

export function typeUpdateGet(req, res) {
    res.render('typeEditForm', {
        category: res.locals.category,
        instrumentType: res.locals.instrumentType
    });
}

export async function typeUpdatePost(req, res) {
    const category = res.locals.category;
    const instrumentType = res.locals.instrumentType;
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).render('typeEditForm', {
            category,
            instrumentType,
            errors: errors.array(),
            formData: req.body
        });
    }

    const { name } = matchedData(req);
    const updatedInstrumentType = await updateInstrumentType(instrumentType.id, name);

    if (!updatedInstrumentType) {
        return res.status(404).render('404', {
            message: 'Instrument type not found'
        });
    }

    res.redirect(`/categories/${category.id}`);
}

export async function typeDeletePost(req, res) {
    const category = res.locals.category;
    const instrumentType = res.locals.instrumentType;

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