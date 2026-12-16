import { Router } from "express";
import { homepageGet } from "../controllers/indexController.js";   

const indexRouter = Router();

indexRouter.get('/', homepageGet);

export default indexRouter;