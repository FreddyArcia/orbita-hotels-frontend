import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";
import TitleAtom from "../title";
import ButtonAtom from "../button";
import "./style.css";
import { navigateTo } from "../../../utils";

type DialogAtomType = {
  isDialogOpen: boolean;
  setIsDialogOpen: any;
};

export const DialogAtom = ({
  isDialogOpen,
  setIsDialogOpen,
}: DialogAtomType) => {
  const handleCloseDialog = () => {
    setIsDialogOpen(false);
  };
  const handleGoBack = () => {
    handleCloseDialog()
    navigateTo("/");
  };
  const handleGoToResult = () => {
    handleCloseDialog()
    navigateTo("booking/result");
  }
  return (
    <Dialog
      open={isDialogOpen}
      //   onClose={handleCloseDialog}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
      className="dialogAtom"
    >
      <DialogTitle id="alert-dialog-title">
        <TitleAtom type="h1">Atenção!</TitleAtom>
      </DialogTitle>
      <DialogContent>
        <DialogContentText id="alert-dialog-description">
          <TitleAtom type="h2" style={{ fontWeight: 400 }}>
            O preço aumentou 60€ de 4139.61 € para{" "}
            <span style={{ color: "#5EBBE3" }}> 4200.89 € </span>
          </TitleAtom>
          <TitleAtom type="h3" style={{ fontWeight: 400 }}>
            Pretende finalizar a reserva?
          </TitleAtom>
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <ButtonAtom
          variant="outlined"
          onClick={handleGoBack}
          className="linkStyle"
        >
          Voltar para Resultados
        </ButtonAtom>
        <ButtonAtom onClick={handleGoToResult}>Finalizar Reserva</ButtonAtom>
      </DialogActions>
    </Dialog>
  );
};

export default DialogAtom;
