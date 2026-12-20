CREATE TABLE categories (
	id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
	name VARCHAR(255) NOT NULL
);

CREATE TABLE instrument_types (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category_id INTEGER NOT NULL REFERENCES categories(id)
);

CREATE UNIQUE INDEX instrument_types_category_name_unique
    ON instrument_types (category_id, LOWER(name));  

CREATE TABLE instruments (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    brand VARCHAR(100) NOT NULL,
    model VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    price NUMERIC(10, 2) NOT NULL CHECK (price > 0),
    stock_quantity INTEGER NOT NULL CHECK (stock_quantity >= 0),
    instrument_type_id INTEGER NOT NULL REFERENCES instrument_types(id)
);

CREATE UNIQUE INDEX categories_name_unique ON categories (LOWER(name));
