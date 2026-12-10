import { incrementarAcessos, listarPorUsuario, buscarUrlPorCodigo, salvarUrlEncurtada } from "../repositories/urlEncurtadaRepository.js";
import { ErroDeDominio, NaoEncontrado } from "../errors/DomainError.js"
import { ambiente } from "../env.js";
import { randomBytes } from "crypto";
import { CriarUrlEncurtada } from "../schemas/urlEncurtadaSchemas.js";
import QRCode from "qrcode";



export type ItemDoHistorico = {
  codigo: string;
  url_original: string;
  url_encurtada: string;
  qtd_acessos: number;
  dt_criacao: string;
};

function linkUrlEncurtada(codigo: string){
  return `${ambiente.urlBase}/${codigo}`
}

export async function buscarUrlOriginal(codigo: string): Promise<string> {
  const registro = await buscarUrlPorCodigo(codigo);

  if (registro === null) {
    throw new NaoEncontrado("URL não encontrada");
  }

  await incrementarAcessos(codigo);
  return registro.urlOriginal;
}


export async function listarHistorico(usuarioId?: string): Promise<ItemDoHistorico[]> {
  if(!usuarioId) throw new ErroDeDominio("Id do usuário inválido", 401);
  const urls = await listarPorUsuario(usuarioId);

  return urls.map((url: { codigo: string; urlOriginal: string; qtdAcessos: number; dtCriacao: { toISOString: () => string; }; }) => ({
    codigo: url.codigo,
    url_original: url.urlOriginal,
    url_encurtada: linkUrlEncurtada(url.codigo),
    qtd_acessos: url.qtdAcessos,
    dt_criacao: url.dtCriacao.toISOString(),
  }));
}

function gerarCodigoAleatorio(tamanho = 10): string {
  return randomBytes(tamanho).toString("base64url").slice(0, tamanho);
}

export async function criarUrlEncurtada(dados: CriarUrlEncurtada, usuarioId: string) {
  let codigo: string;

  if (dados.alias) {
    const existente = await buscarUrlPorCodigo(dados.alias);
    if (existente) {
      throw new ErroDeDominio("Alias já em uso", 409);
    }
    codigo = dados.alias;
  } else {
    do {
      codigo = gerarCodigoAleatorio(10);
    } while (await buscarUrlPorCodigo(codigo));
  }


  const urlEncurtada = linkUrlEncurtada(codigo);

  const qrcode = await QRCode.toDataURL(urlEncurtada); 

  const urlCriada = await salvarUrlEncurtada({ 
    codigo,
    urlOriginal: dados.url_original,
    usuarioId,
  });

  return { ...urlCriada, qrcode, urlEncurtada }; 
}
