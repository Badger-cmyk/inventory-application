import { getCategoryById, getInstrumentsByCategory, insertCategory, getInstrumentTypesByCategory } from '../db/queries.js';
import { validationResult, matchedData } from 'express-validator';

export async function categoryGet(req, res) {
    const category = await getCategoryById(req.params.categoryId);

    if (!category) {
        return res.status(404).render('404', {
            message: 'Category not found'
        });
    }

    const categoryInstruments = await getInstrumentsByCategory(req.params.categoryId);
    const instrumentTypes = await getInstrumentTypesByCategory(req.params.categoryId);
    let message = null;

    if (categoryInstruments.length === 0) {
        message = 'No instruments in this category yet';
    }

    res.render('category', {
        categoryInstruments: categoryInstruments,
        instrumentTypes: instrumentTypes,
        categoryName: category.name,
        categoryId: category.id,
        message: message
    });
}

export function categoryNewGet(req,res){
    res.render('categoryForm');
}

export async function categoryNewPost(req,res){
    const errors = validationResult(req);

    if(!errors.isEmpty()){
        return res.status(400).render('categoryForm', {
            errors: errors.array(),
            formData: req.body
        });
    }

    const { name } = matchedData(req);
    const category = await insertCategory(name);

    res.redirect(`/categories/${category.id}`);
}
