import { Router } from "express";
import { homepageGet, categoryGet } from "../controllers/indexController.js";   

const indexRouter = Router();

indexRouter.get('/', homepageGet);

indexRouter.get('/categories/:categoryId', categoryGet);

export default indexRouter;