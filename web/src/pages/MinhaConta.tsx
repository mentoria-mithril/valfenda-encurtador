import { Alert, Container, Paper, Stack, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { getUsuarioSessao, type RetornoLogin } from "../services/auth";

type UsuarioDaConta = RetornoLogin & { dtCriacao?: string };

const formatoDeData = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "short",
  timeStyle: "short",
});

function formataData(valor?: string) {
  const data = valor ? new Date(valor) : null;
  return data && !Number.isNaN(data.getTime()) ? formatoDeData.format(data) : "-";
}


export function MinhaConta() {
  const [usuario, setUsuario] = useState<UsuarioDaConta | null>(null);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    getUsuarioSessao()
      .then(setUsuario)
      .catch((e: Error) => setErro(e.message));
  }, []);

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Paper elevation={3} sx={{ p: { xs: 2, sm: 4 }, mx: "auto", mt: 4, borderRadius: 2 }}>
        <Stack spacing={3}>
          <Typography variant="h5" fontWeight={600}>
            Minha conta
          </Typography>

          {erro && <Alert severity="error">Não foi possível carregar a conta: {erro}</Alert>}
          {!erro && !usuario && <Alert severity="info">carregando a conta…</Alert>}

          {usuario && (
            <Stack spacing={2.5}>
              <Campo rotulo="Nome" valor={usuario.nome} />
              <Campo rotulo="E-mail" valor={usuario.email} />
              <Campo rotulo="Conta criada em" valor={formataData(usuario.dtCriacao)} />
            </Stack>
          )}
        </Stack>
      </Paper>
    </Container>
  );
}

function Campo({ rotulo, valor }: { rotulo: string; valor: string }) {
  return (
    <Stack spacing={0.5}>
      <Typography variant="caption" color="text.secondary" sx={{ textTransform: "uppercase", letterSpacing: 0.8 }}>
        {rotulo}
      </Typography>
      <Typography variant="h6" fontWeight={500}>
        {valor}
      </Typography>
    </Stack>
  );
}
