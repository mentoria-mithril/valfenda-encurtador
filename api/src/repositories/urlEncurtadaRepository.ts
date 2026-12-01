import { prisma } from "../prisma.js";


export async function incrementarAcessos(codigo: string): Promise<void> {
  await prisma.urlEncurtada.update({
    where: {
      codigo,
    },
    data: {
      qtdAcessos: {
        increment: 1,
      },
    },
  });
}


export function listarPorUsuario(usuarioId: string) {
  return prisma.urlEncurtada.findMany({
    where: { usuarioId },
    orderBy: [{ dtCriacao: "desc" }, { codigo: "asc" }],
  });
}


export function buscarUrlPorCodigo(codigo: string) {
  return prisma.urlEncurtada.findUnique({ where: { codigo } });
}


export function salvarUrlEncurtada(dados: {
  codigo: string;
  urlOriginal: string;
  usuarioId?: string | null;
}) {
  return prisma.urlEncurtada.create({
    data: {
      codigo: dados.codigo,
      urlOriginal: dados.urlOriginal,
      usuarioId: dados.usuarioId ?? null,
    },
  });
}