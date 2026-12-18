import { getInstrumentById, getAllInstrumentTypes } from '../db/queries.js';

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
