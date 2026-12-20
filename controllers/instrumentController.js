import { getInstrumentById, getAllInstrumentTypes, insertInstrument, updateInstrument, deleteInstrument } from '../db/queries.js';
import { validationResult, matchedData } from 'express-validator';

export async function instrumentsGet(req, res) {
    const instrumentId = req.params.instrumentId;
    const instrument = await getInstrumentById(instrumentId);

    if (!instrument) {
        return res.status(404).render('404', {
            message: 'Instrument not found'
        });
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
    const errors = validationResult(req);

    if(!errors.isEmpty()){
        const instrumentTypes = await getAllInstrumentTypes();

        return res.status(400).render('instrumentForm', {
            instrumentTypes: instrumentTypes,
            errors: errors.array(),
            formData: req.body
        });
    }

    const instrumentData = matchedData(req);

    const instrument = await insertInstrument(instrumentData);

    res.redirect(`/instruments/${instrument.id}`);
}

export async function instrumentUpdateGet(req,res){
    const instrumentId = req.params.instrumentId;
    const instrument = await getInstrumentById(instrumentId);

    if (!instrument) {
        return res.status(404).render('404', {
            message: 'Instrument not found'
        });
    }

    const instrumentTypes = await getAllInstrumentTypes();

    res.render('instrumentEditForm', {
        instrument: instrument,
        instrumentTypes: instrumentTypes
    });
}

export async function instrumentUpdatePost(req,res){
    const instrumentId = req.params.instrumentId;
    const instrument = await getInstrumentById(instrumentId);

    if (!instrument) {
        return res.status(404).render('404', {
            message: 'Instrument not found'
        });
    }

    const errors = validationResult(req);

    if(!errors.isEmpty()){
        const instrumentTypes = await getAllInstrumentTypes();

        return res.status(400).render('instrumentEditForm', {
            instrument: instrument,
            instrumentTypes: instrumentTypes,
            errors: errors.array(),
            formData: req.body
        });
    }

    const instrumentData = matchedData(req);

    const updatedInstrument = await updateInstrument(instrumentId, instrumentData);

    if(!updatedInstrument){
        return res.status(404).render('404', {
            message: 'Instrument not found'
        });
    }

    res.redirect(`/instruments/${updatedInstrument.id}`);
}

export async function instrumentDeletePost(req,res){
    const instrumentId = req.params.instrumentId;

    const instrument = await getInstrumentById(instrumentId);

    if (!instrument) {
        return res.status(404).render('404', {
            message: 'Instrument not found'
        });
    }

    await deleteInstrument(instrumentId);

   res.redirect(`/categories/${instrument.category_id}`);
}