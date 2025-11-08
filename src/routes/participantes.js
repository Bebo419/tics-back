import express from "express";
const router = express.Router();
import controllerParticipante from "../controllers/controllerParticipante.js";

router.get("/listado", controllerParticipante.getByQuery,)
router.post("/registro", controllerParticipante.crearParticipante)
router.get("/participante/:id", controllerParticipante.getParticipanteById)


export { router };