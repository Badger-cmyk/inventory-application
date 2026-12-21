import { body } from 'express-validator';
import { getInstrumentTypeByNameInCategory } from '../db/queries.js';

export const validateInstrumentType = [
    body('name')
        .trim()
        .notEmpty()
        .withMessage('Type name is required')
        .isLength({ max: 255 })
        .withMessage('Type name must not exceed 255 characters')
        .custom(async (name, { req }) => {
            const existing = await getInstrumentTypeByNameInCategory(req.params.categoryId, name);

            if (existing) {
                throw new Error('This category already has a type with that name');
            }

            return true;
        })
];

export const validateInstrumentTypeUpdate = [
    body('name')
        .trim()
        .notEmpty()
        .withMessage('Type name is required')
        .isLength({ max: 255 })
        .withMessage('Type name must not exceed 255 characters')
        .custom(async (name, { req }) => {
            const existing = await getInstrumentTypeByNameInCategory(req.params.categoryId, name);

            if (existing && String(existing.id) !== String(req.params.typeId)) {
                throw new Error('This category already has a type with that name');
            }

            return true;
        })
];