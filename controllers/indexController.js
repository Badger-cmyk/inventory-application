import { getAllInstruments } from '../db/queries.js';

export async function homepageGet(req,res) {
    const instruments = await getAllInstruments();

    res.render('index', { instruments: instruments });
}

