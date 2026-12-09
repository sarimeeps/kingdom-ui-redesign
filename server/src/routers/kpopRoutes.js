import { Router } from "express";
import { getKpopItems } from "../controllers/kpopController.js";

const kpopRouter = Router()

kpopRouter.get('/', getKpopItems)

export default kpopRouter