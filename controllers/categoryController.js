import { getCategoryById, getInstrumentsByCategory, insertCategory, getInstrumentTypesByCategory, updateCategory } from '../db/queries.js';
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

export async function categoryUpdateGet(req,res){
    const categoryId = req.params.categoryId;
    const category = await getCategoryById(categoryId);

    if(!category){
        return res.status(404).render('404', {
            message: 'Category not found'
        });
    }

    res.render('categoryEditForm', {
        category: category
    });
}

export async function categoryUpdatePost(req,res){
    const categoryId = req.params.categoryId;
    const category = await getCategoryById(categoryId);

    if (!category) {
        return res.status(404).render('404', {
            message: 'Category not found'
        });
    }

    const errors = validationResult(req);

    if(!errors.isEmpty()){
        return res.status(400).render('categoryEditForm', {
            category: category,
            errors: errors.array(),
            formData: req.body
        });
    }

    const { name } = matchedData(req);

    const updatedCategory = await updateCategory(categoryId, name);

    if(!updatedCategory){
        return res.status(404).render('404', {
            message: 'Category not found'
        });
    }

    res.redirect(`/categories/${updatedCategory.id}`);
}
