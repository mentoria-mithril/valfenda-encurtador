import { incrementarAcessos, findUrlOriginalByCodigo, excluirUrl } from "../repositories/urlEncurtadaRepository.js";
import { ErroDeDominio, NaoEncontrado } from "../errors/DomainError.js"
import { UrlEncurtada } from "@prisma/client";
import { buscarUrlPorCodigo } from "../repositories/urlRepository.js";
export async function urlEncurtadaService(codigo: string): Promise<string> {
    const urlOriginal: string | null = await findUrlOriginalByCodigo(codigo);

    if (urlOriginal === null){
        throw new NaoEncontrado("URL não encontrada");
    }

    await incrementarAcessos(codigo);
    return urlOriginal;
}

export async function excluirUrlService(usuarioId: string, codigoUrl: string): Promise<void> {
  const url: UrlEncurtada | null = await buscarUrlPorCodigo(codigoUrl);  
  if (url === null){
    throw new NaoEncontrado("URL não encontrada");
  }
  if (url.usuarioId !== usuarioId){
    throw new ErroDeDominio("Você não tem permissão para excluir esta URL", 403)
  }
  await excluirUrl(url.codigo);
}