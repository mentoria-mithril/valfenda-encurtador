import { Router } from "express";
import { saudeRotas } from "./healthRoutes.js";
import { authRotas } from "./authRoutes.js";
import { usuarioRotas } from "./userRoutes.js";
import { urlEncurtadaRotas } from "./shortUrlRoutes.js";

export const rotas = Router();

rotas.use("/saude", saudeRotas);
rotas.use("/usuarios", usuarioRotas);
rotas.use("/auth", authRotas);
rotas.use("/urls-encurtadas", urlEncurtadaRotas);

// O redirecionamento (fatia C) é GET /:codigo e fica fora de /api — veja o app.ts.
