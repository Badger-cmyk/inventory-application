# **Instrument Inventory**

## **Description**

An inventory management application for organising and managing musical instruments. Users can create, view, update and delete instruments, organise them into categories and instrument types, and manage stock quantities and pricing.

Built with Node.js and Express, using EJS for server-side rendering and PostgreSQL for storage. Users can create, view, update and delete categories, instrument types and instruments. Deleting is guarded: a category that still has types, or a type that still has instruments cannot be removed until it is empty.

Built as part of [The Odin Project's curriculum](https://www.theodinproject.com/lessons/node-path-nodejs-inventory-application).

## Live Demo

[Instrument Inventory](https://inventory-application-qlzm.onrender.com/)

## Built With

- Node.js
- Express.js
- PostgreSQL (`pg`)
- JavaScript
- EJS
- express-validator
- HTML
- CSS

## Data Model

```
categories  1 ──── * instrument_types  1 ──── * instruments
```

- A category has many instrument types, for example Strings has Violin and Cello.
- An instrument type has many instruments.
- Names are unique (case-insensitive) among categories, and among types within a category.

## Features

- Browse categories on the homepage and open each one to see its types and instruments
- Create, edit and delete categories, instrument types and instruments
- Instrument types grouped by category in the instrument forms
- Server-side validation with error messages that keep what was typed
- Delete protection for categories with types and types with instruments
- Stock quantity and unit price for every instrument, with out-of-stock shown as text
- Custom 404 and error pages
- Semantic HTML, labelled form fields and announced validation errors

## Run Locally

1. Clone the repository:

```bash
git clone https://github.com/Badger-cmyk/inventory-application.git
cd inventory-application
```

2. Install dependencies:

```bash
npm install
```

3. Create a PostgreSQL database and a `.env` file in the project root:

```
DATABASE_URL=postgres://user:password@localhost:5432/your_database
PORT=8000
```

4. Create the tables and add the sample data (run these once, on an empty database):

```bash
psql "$DATABASE_URL" -f db/tables.sql
psql "$DATABASE_URL" -f db/populatedb.sql
```

5. Start the development server:

```bash
npm run dev
```

6. Open `http://localhost:8000` in your browser.

## What I Learned

- How to design a relational database schema using PostgreSQL
- How to establish relationships between tables using primary keys and foreign keys
- How to use SQL constraints to maintain data integrity
- How to write SQL queries involving JOINs to retrieve related data from multiple tables
- How to connect an Express application to PostgreSQL using the `pg` package
- How to use connection pools to manage database connections
- How to write parameterized SQL queries to prevent SQL injection
- How to implement CRUD operations using Express routes and PostgreSQL queries
- How to organise an Express application using separate routes, controllers, middleware, views and database directories
- How to use Express Router to organise application routes
- How to use EJS to dynamically render database records
- How to handle HTML form submissions using Express middleware
- How to implement server-side form validation using express-validator
- How to use validation chains, custom validators and `matchedData()` to validate and extract submitted data
- How to preserve form data and display validation errors when submissions are invalid
- How to handle missing resources using custom 404 pages
- How to implement centralized error handling for unexpected server errors
- How to use environment variables to manage database connections and application configuration
- How to deploy an Express application using Render and connect it to a hosted PostgreSQL database using Neon