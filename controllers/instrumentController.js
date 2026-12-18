import { getInstrumentById, getAllInstrumentTypes, insertInstrument, updateInstrument, deleteInstrument } from '../db/queries.js';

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

export async function instrumentUpdateGet(req,res){
    const instrumentId = req.params.instrumentId;
    const instrument = await getInstrumentById(instrumentId);

    if (!instrument) {
        return res.status(404).send('Instrument not found');
    }

    const instrumentTypes = await getAllInstrumentTypes();

    res.render('instrumentEditForm', {
        instrument: instrument,
        instrumentTypes: instrumentTypes
    });
}

export async function instrumentUpdatePost(req,res){
    const instrumentId = req.params.instrumentId;
    const instrumentData = req.body;

    const updatedInstrument = await updateInstrument(instrumentId, instrumentData);

    if(!updatedInstrument){
        return res.status(404).send('Instrument not found');
    }

    res.redirect(`/instruments/${updatedInstrument.id}`);
}

export async function instrumentDeletePost(req,res){
    const instrumentId = req.params.instrumentId;

    const instrument = await getInstrumentById(instrumentId);

    if (!instrument) {
        return res.status(404).send('Instrument not found');
    }

    await deleteInstrument(instrumentId);

   res.redirect(`/categories/${instrument.category_id}`);
}