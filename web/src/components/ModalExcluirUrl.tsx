import {Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle} from "@mui/material"

type Props = {
    aberto: boolean;
    url?: string;
    aoCancelar: () => void;
    aoConfirmar: () => void;
}

export function ModalExcluirUrl({aberto, url, aoCancelar, aoConfirmar}: Props){
    return(
        <Dialog open={aberto} onClose={aoCancelar}>
            <DialogTitle>Excluir URL?</DialogTitle>
            <DialogContent>
                <DialogContentText sx={{ overflowWrap: "anywhere" }}>
                    Tem certeza que deseja excluir a URL {" "}
                    {url ? <strong>{url}</strong> : "encurtada"}?
                </DialogContentText>
            </DialogContent>
            <DialogActions>
                <Button onClick={aoCancelar}>Não</Button>
                <Button color="error" onClick={aoConfirmar}>Sim</Button>
            </DialogActions>
        </Dialog>
    )
}