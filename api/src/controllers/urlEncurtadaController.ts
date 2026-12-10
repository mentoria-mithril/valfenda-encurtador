import type { Request, Response } from "express";
import { buscarUrlOriginal, listarHistorico, criarUrlEncurtada } from "../services/urlEncurtadaService.js";
import { urlEncurtadaParamsSchema, criarUrlEncurtadaEsquema } from "../schemas/urlEncurtadaSchemas.js";


export async function criarUrl(req: Request, res: Response) {
  const dados = criarUrlEncurtadaEsquema.parse(req.body);
  const urlCriada = await criarUrlEncurtada(dados, req.userId!);

  res.status(201).json({
    codigo: urlCriada.codigo,
    url_original: urlCriada.urlOriginal,
    usuario_id: urlCriada.usuarioId,
    dt_criacao: urlCriada.dtCriacao,
    qtd_acessos: urlCriada.qtdAcessos,
    url_encurtada: urlCriada.urlEncurtada,
    qrcode: urlCriada.qrcode
  });
}

export async function redirecionar(req: Request<{ codigo: string }>, res: Response): Promise<void> {
  const { codigo } = urlEncurtadaParamsSchema.parse(req.params);
  const urlOriginal = await buscarUrlOriginal(codigo);
  res.redirect(302, urlOriginal);
}

export async function obterHistorico(req: Request, res: Response) {
  const historico = await listarHistorico(req.userId);
  res.json(historico);
}
