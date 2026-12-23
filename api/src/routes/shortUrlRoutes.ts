import { Router } from "express";
import { obterHistorico, verificarDisponibilidadeAlias } from "../controllers/shortUrlController.js";
import { criarUrl } from "../controllers/urlController.js"; 
import { autenticar } from "../middlewares/authenticate.js";

export const urlEncurtadaRotas = Router();

// Fatia D — histórico de quem está logado.
urlEncurtadaRotas.get("/", autenticar, obterHistorico);

// Fatia B — encurtar. Público: não usa `autenticar`.
urlEncurtadaRotas.post("/", criarUrl);

urlEncurtadaRotas.post("/", autenticar, criarUrl);

urlEncurtadaRotas.get("/alias/:alias", verificarDisponibilidadeAlias);
