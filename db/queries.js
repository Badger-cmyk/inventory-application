import pool from './pool.js';

async function getAllInstruments(){
    const query = `
        SELECT
            instruments.*,
            instrument_types.name AS instrument_type,
            categories.name AS category
        FROM instruments
        JOIN instrument_types
            ON instruments.instrument_type_id = instrument_types.id
        JOIN categories
            ON instrument_types.category_id = categories.id;
    `
    const { rows } = await pool.query(query);
    return rows;
}

async function getAllCategories(){
    const query = `
        SELECT * FROM categories;
    `
    const { rows } = await pool.query(query);
    return rows;
}

async function getCategoryById(categoryId){
    const query = `
        SELECT * FROM categories
        WHERE id = $1;
    `

    const { rows } = await pool.query(query, [categoryId]);
    return rows[0];
}

async function getInstrumentsByCategory(categoryId){
    const query = `
        SELECT
            instruments.*,
            instrument_types.name AS instrument_type,
            categories.name AS category
        FROM instruments
        JOIN instrument_types
            ON instruments.instrument_type_id = instrument_types.id
        JOIN categories
            ON instrument_types.category_id = categories.id
        WHERE categories.id = $1;
    `
    const { rows } = await pool.query(query, [categoryId]);
    return rows;
}

export {
    getAllInstruments,
    getAllCategories,
    getCategoryById,
    getInstrumentsByCategory    
};