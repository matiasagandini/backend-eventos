import { Router } from "express";
import { testSession } from "../controllers/sessions.controller.js";

const router = Router();

router.get("/", testSession);

export default router;