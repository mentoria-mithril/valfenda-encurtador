import { Alert, Stack, Typography, } from "@mui/material";
import { useEffect, useState } from "react";
import { ShortUrlItem } from "../components/ShortUrlItem.js";
import { ModalExcluirUrl } from "../components/ModalExcluirUrl.js";
import { listarHistorico, removerUrl, type ItemDoHistorico } from "../services/shortUrlHistory.js";

// Fatia D — histórico das URLs de quem está logado.
export function HistoryPage() {
  const [urls, setUrls] = useState<ItemDoHistorico[] | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [urlParaExcluir, setUrlParaExcluir] = useState<ItemDoHistorico | null>(null);

  useEffect(() => {
    listarHistorico()
      .then(setUrls)
      .catch((e: Error) => setErro(e.message));
  }, []);

  async function aoRemover(codigo: string){
    try{
      setErro(null);
      await removerUrl(codigo)
      setUrls((urlAnteriores) => urlAnteriores ? urlAnteriores.filter((item) => item.codigo !== codigo) : null)
    } catch (e){
      setErro((e as Error).message)
    }
  }

  return (
    <Stack spacing={2}>
      <Typography variant="h5" fontWeight={600}>
        URLs encurtadas
      </Typography>

      {erro && <Alert severity="error">Não foi possível carregar o histórico: {erro}</Alert>}
      {!erro && !urls && <Alert severity="info">carregando o histórico…</Alert>}
      {urls?.length === 0 && (
        <Alert severity="info">Você ainda não encurtou nenhuma URL.</Alert>
      )}

      {urls?.map((url) => <ShortUrlItem key={url.codigo} url={url} aoRemover={() => setUrlParaExcluir(url)} />)}
      <ModalExcluirUrl 
        aberto={urlParaExcluir !== null}
        url={urlParaExcluir?.url_encurtada}
        aoCancelar={() => setUrlParaExcluir(null)}
        aoConfirmar={ () => {
          if (urlParaExcluir){
            aoRemover(urlParaExcluir.codigo);   
            setUrlParaExcluir(null);
          }
        }
      }
      />
    </Stack>
  );
}
