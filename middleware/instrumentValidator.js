import { body } from 'express-validator';
import { getInstrumentTypeById } from '../db/queries.js';

export const validateInstrument = [
    body('brand')
        .trim()
        .notEmpty()
        .withMessage('Brand is required')
        .isLength({ max: 100 })
        .withMessage('Brand must not exceed 100 characters'),

    body('model')
        .trim()
        .notEmpty()
        .withMessage('Model is required')
        .isLength({ max: 100 })
        .withMessage('Model must not exceed 100 characters'),

    body('instrument_type_id')
        .notEmpty()
        .withMessage('Instrument type is required')
        .isInt({ min: 1 })
        .withMessage('Instrument type must be a valid integer')
        .custom(async (instrumentTypeId) => {
            const instrumentType = await getInstrumentTypeById(instrumentTypeId);

            if(!instrumentType){
                throw new Error('Selected instrument type does not exist');
            }

            return true;
        }),

    body('description')
        .trim()
        .notEmpty()
        .withMessage('Description is required')
        .isLength({ max: 1000 })
        .withMessage('Description must not exceed 1000 characters'),

    body('price')
        .notEmpty()
        .withMessage('Price is required')
        .isFloat({ min: 0.01 })
        .withMessage('Price must be a valid number greater than or equal to 0.01'),

    body('stock_quantity')
        .notEmpty()
        .withMessage('Stock quantity is required')
        .isInt({ min: 0 })
        .withMessage('Stock quantity must be a valid integer greater than or equal to 0')
]