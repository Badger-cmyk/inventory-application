import { getAllCategories, getInstrumentsByCategory } from '../db/queries.js';

export async function homepageGet(req,res) {
    const categories = await getAllCategories();

    res.render('index', { categories: categories });
}

export async function categoryGet(req,res){
    const categoryId = req.params.categoryId;
    const categoryInstruments = await getInstrumentsByCategory(categoryId);
    const categoryName = categoryInstruments[0].category;

    res.render('category', { categoryInstruments: categoryInstruments, categoryName: categoryName });
}

