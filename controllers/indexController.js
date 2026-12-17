import { getAllInstruments, getAllCategories } from '../db/queries.js';

export async function homepageGet(req,res) {
    const categories = await getAllCategories();

    res.render('index', { categories: categories });
}

