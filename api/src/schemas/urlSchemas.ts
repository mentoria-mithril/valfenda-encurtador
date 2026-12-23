import { z } from "zod";


const protocolos = ["http:", "https:"] ;

const aliasEsquema = z
  .string()
  .trim()
  .min(3, "alias muito curto")
  .max(30, "alias muito longo")
  .regex(/^[a-z0-9-]+$/, "alias só pode ter letras minúsculas, números e hífen");


export const criarUrlEncurtadaEsquema = z.object({
  url_original: z
  .string()
  .trim()
  .max(2222, "url muito longa")
  .url("precisa ser uma URL válida")
  .refine((valor) => {
    try {
      return protocolos.includes(new URL(valor).protocol);
    } catch {
      return false;
    }
  }, "precisa ser uma URL com protocolo http ou https"),
  
  
  
  alias: aliasEsquema.optional()
});

export const verificarAliasEsquema = z.object({
  alias: aliasEsquema
});

export type CriarUrlEncurtada = z.infer<typeof criarUrlEncurtadaEsquema>;