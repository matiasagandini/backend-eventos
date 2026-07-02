import { getSessionStatus } from "../services/sessions.service.js";

export const testSession = (req, res) => {
    const session = getSessionStatus();

    res.status(200).json(session);
};