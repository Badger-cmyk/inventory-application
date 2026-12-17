import { getAllCategories, getCategoryById, getInstrumentsByCategory } from '../db/queries.js';

export async function homepageGet(req,res) {
    const categories = await getAllCategories();

    res.render('index', { categories: categories });
}

export async function categoryGet(req,res){
    const category = await getCategoryById(req.params.categoryId)

    if(!category){
        return res.status(404).send('Category not found');
    }

    const categoryInstruments = await getInstrumentsByCategory(req.params.categoryId);
    let message = null;

    if(categoryInstruments.length === 0){
        message = 'No instruments found in this category.';
    }

    res.render('category', {
        categoryInstruments: categoryInstruments,
        categoryName: category.name,
        message: message
    })
}

