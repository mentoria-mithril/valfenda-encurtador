import type { Request, Response } from "express";
import { listarHistorico, verificarDisponibilidadeAliasService } from "../services/shortUrlService.js";
import { verificarAliasEsquema } from "../schemas/urlSchemas.js";

export async function obterHistorico(req: Request, res: Response) {
  const historico = await listarHistorico(req.userId);
  res.json(historico);
}

export async function verificarDisponibilidadeAlias(req: Request, res: Response) {
  const validacao = verificarAliasEsquema.safeParse(req.params);

  if (!validacao.success) {
    return res.status(422).json({
      erro: validacao.error.issues[0]?.message
    });
  }

  const { alias } = validacao.data;

  const disponivel = await verificarDisponibilidadeAliasService(alias);

  return res.json({ disponivel });
}
