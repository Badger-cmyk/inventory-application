import { body } from 'express-validator';
import { getCategoryByName } from '../db/queries.js';

export const validateCategory = [
    body('name')
        .trim()
        .notEmpty()
        .withMessage('Category name is required')
        .isLength({ max: 255 })
        .withMessage('Category name must not exceed 255 characters')
        .custom(async (name) => {
            const existing = await getCategoryByName(name);

            if (existing) {
                throw new Error('A category with this name already exists');
            }

            return true;
        })
];

export const validateCategoryUpdate = [
    body('name')
        .trim()
        .notEmpty()
        .withMessage('Category name is required')
        .isLength({ max: 255 })
        .withMessage('Category name must not exceed 255 characters')
        .custom(async (name, { req }) => {
            const existing = await getCategoryByName(name);

            if (existing && String(existing.id) !== String(req.params.categoryId)) {
                throw new Error('A category with this name already exists');
            }

            return true;
        })
];