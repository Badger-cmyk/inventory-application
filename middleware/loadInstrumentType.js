import { getInstrumentTypeById } from '../db/queries.js';

export async function loadInstrumentType(req, res, next) {
    const { typeId } = req.params;
    const category = res.locals.category;

    if (!/^\d+$/.test(typeId)) {
        return res.status(404).render('404', { message: 'Instrument type not found' });
    }

    const instrumentType = await getInstrumentTypeById(typeId);

    if (!instrumentType || String(instrumentType.category_id) !== String(category.id)) {
        return res.status(404).render('404', { message: 'Instrument type not found' });
    }

    res.locals.instrumentType = instrumentType;
    next();
}
