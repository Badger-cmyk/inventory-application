import { getInstrumentById, getAllInstrumentTypes, insertInstrument } from '../db/queries.js';

export async function instrumentsGet(req, res) {
    const instrumentId = req.params.instrumentId;
    const instrument = await getInstrumentById(instrumentId);

    if (!instrument) {
        return res.status(404).send('Instrument not found');
    }

    res.render('instrument', {
        instrument: instrument
    });
}

export async function instrumentNewGet(req,res){
    const instrumentTypes = await getAllInstrumentTypes();

    res.render('instrumentForm', {instrumentTypes: instrumentTypes});
}

export async function instrumentNewPost(req,res){
    const instrumentData = req.body;

    const instrument = await insertInstrument(instrumentData);

    res.redirect(`/instruments/${instrument.id}`);
}
