import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

import indexRouter from './routes/indexRouter.js';
import categoryRouter from './routes/categoryRouter.js';

const app = express();
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const assetsPath = path.join(__dirname, 'public');
const viewsPath = path.join(__dirname, 'views');

app.set('view engine', 'ejs');
app.set('views', viewsPath);

app.use(express.static(assetsPath));
app.use(express.urlencoded({ extended: true }));

app.use('/', indexRouter);
app.use('/categories', categoryRouter);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});