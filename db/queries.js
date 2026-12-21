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
        SELECT * FROM categories
        ORDER BY name;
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
        WHERE categories.id = $1
        ORDER BY instruments.brand, instruments.model;
    `
    const { rows } = await pool.query(query, [categoryId]);
    return rows;
}

async function getInstrumentById(instrumentId){
    const query = `
        SELECT
            instruments.*,
            instrument_types.name AS instrument_type,
            categories.name AS category,
            categories.id AS category_id
        FROM instruments
        JOIN instrument_types
            ON instruments.instrument_type_id = instrument_types.id
        JOIN categories
            ON instrument_types.category_id = categories.id
            WHERE instruments.id = $1;
    `
    const { rows } = await pool.query(query, [instrumentId]);
    return rows[0];
}

async function getAllInstrumentTypes(){
    const query = `
        SELECT 
            instrument_types.*,
            categories.name AS category
        FROM instrument_types
        JOIN categories
            ON instrument_types.category_id = categories.id
        ORDER BY categories.name, instrument_types.name;
    `
    const { rows } = await pool.query(query);
    return rows;
}   

async function insertInstrument(instrumentData){
    const query = `
        INSERT INTO instruments (
            brand, 
            model, 
            instrument_type_id, 
            description, 
            price, 
            stock_quantity
        )
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING id;
    ` 

    const { rows } = await pool.query(query, [
        instrumentData.brand,
        instrumentData.model,
        instrumentData.instrument_type_id,
        instrumentData.description,
        instrumentData.price,
        instrumentData.stock_quantity
    ]);
    
    return rows[0];
}

async function updateInstrument(instrumentId, instrumentData){
    const query = `
        UPDATE instruments
        SET
            brand = $1,
            model = $2,
            instrument_type_id = $3,
            description = $4,
            price = $5,
            stock_quantity = $6
        WHERE id = $7
        RETURNING id;
    `;

    const { rows } = await pool.query(query, [
        instrumentData.brand,
        instrumentData.model,
        instrumentData.instrument_type_id,
        instrumentData.description,
        instrumentData.price,
        instrumentData.stock_quantity,
        instrumentId
    ]);

    return rows[0];
}

async function deleteInstrument(instrumentId){
    const query = `
        DELETE FROM instruments
        WHERE id = $1
        RETURNING id;    
    `;
    
    const { rows } = await pool.query(query, [instrumentId]);
    return rows[0];
}

async function getInstrumentTypeById(instrumentTypeId){
    const query = `
        SELECT * FROM instrument_types
        WHERE id = $1;
    `;

    const { rows } = await pool.query(query, [instrumentTypeId]);
    
    return rows[0];
}

async function getCategoryByName(name){
    const query =  `
        SELECT * FROM categories
        WHERE LOWER(name) = LOWER($1);
    `;

    const { rows } = await pool.query(query, [name]);
    return rows[0];
}

async function insertCategory(name){
    const query =  `
        INSERT INTO categories (name)
        VALUES ($1)
        RETURNING id;
    `;

    const { rows } = await pool.query(query, [name]);
    return rows[0];
}

async function getInstrumentTypeByNameInCategory(categoryId, name){
    const query = `
        SELECT * FROM instrument_types
        WHERE category_id = $1 AND LOWER(name) = LOWER($2);
    `;

    const { rows } = await pool.query(query, [categoryId, name]);
    return rows[0];
}

async function insertInstrumentType(categoryId,name){
    const query = `
        INSERT INTO instrument_types (name, category_id)
        VALUES ($1, $2)
        RETURNING id;
    `;

    const { rows } = await pool.query(query, [name, categoryId]);
    return rows[0];
}

async function updateInstrumentType(typeId, name){
    const query = `
        UPDATE instrument_types
        SET name = $2
        WHERE id = $1
        RETURNING id;
    `;

    const { rows } = await pool.query(query, [typeId, name]);
    return rows[0];
}

async function getInstrumentTypesByCategory(categoryId){
    const query = `
        SELECT * FROM instrument_types
        WHERE category_id = $1
        ORDER BY name;
    `;

    const { rows } = await pool.query(query, [categoryId]);
    return rows;
}

async function updateCategory(categoryId,name){
    const query = `
        UPDATE categories
        SET name = $1
        WHERE id = $2
        RETURNING id;
    `;

    const { rows } = await pool.query(query, [name, categoryId]);
    return rows[0];
}

async function countInstrumentTypesInCategory(categoryId){
    const query = `
        SELECT COUNT(*)::int AS count
        FROM instrument_types
        WHERE category_id = $1;
    `;

    const { rows } = await pool.query(query, [categoryId]);
    return rows[0].count
}

async function countInstrumentsByType(instrumentTypeId){
    const query = `
        SELECT COUNT(*)::int AS count
        FROM instruments
        WHERE instrument_type_id = $1;
    `;

    const { rows } = await pool.query(query, [instrumentTypeId]);
    return rows[0].count;
}

async function deleteInstrumentType(instrumentTypeId){
    const query = `
        DELETE FROM instrument_types
        WHERE id = $1
        RETURNING id;
    `;

    const { rows } = await pool.query(query, [instrumentTypeId]);
    return rows[0];
}

async function deleteCategory(categoryId){
    const query = `
        DELETE FROM categories
        WHERE id = $1
        RETURNING id;
    `;

    const { rows } = await pool.query(query, [categoryId]);
    return rows[0];
}

export {
    getAllInstruments,
    getAllCategories,
    getCategoryById,
    getInstrumentsByCategory,
    getInstrumentById,
    getAllInstrumentTypes,
    insertInstrument,
    updateInstrument,
    deleteInstrument,
    getInstrumentTypeById,
    getCategoryByName,
    insertCategory,
    getInstrumentTypeByNameInCategory,
    insertInstrumentType,
    updateInstrumentType,
    getInstrumentTypesByCategory,
    updateCategory,
    countInstrumentTypesInCategory,
    deleteCategory,
    countInstrumentsByType,
    deleteInstrumentType
};