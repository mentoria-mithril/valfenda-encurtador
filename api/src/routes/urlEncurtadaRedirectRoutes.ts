import { Router } from "express";
import { redirecionar } from "../controllers/urlEncurtadaController.js";

export const redirecionamentoRotas = Router()

redirecionamentoRotas.get('/:codigo', redirecionar);

