import { Router } from "express";
import eventsRouter from "./events.routes.js";
import sessionsRouter from "./sessions.routes.js";

const router = Router();

// Health Check
router.get("/health", (req, res) => {
    res.json({
        status: "OK",
        message: "Servidor activo"
    });
});

// Rutas
router.use("/events", eventsRouter);
router.use("/sessions", sessionsRouter);

export default router;