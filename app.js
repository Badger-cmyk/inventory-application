import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

import indexRouter from './routes/indexRouter.js';
import categoryRouter from './routes/categoryRouter.js';
import instrumentRouter from './routes/instrumentRouter.js';
import { errorHandler } from './middleware/errorHandler.js';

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
app.use('/instruments', instrumentRouter);
app.use((req,res) => {
  res.status(404).render('404')
});
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});