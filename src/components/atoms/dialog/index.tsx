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
  isErrosDialog?: boolean;
  title: string;
  description: any;
};

export const DialogAtom = ({
  isDialogOpen,
  setIsDialogOpen,
  isErrosDialog,
  title,
  description,
}: DialogAtomType) => {
  const handleCloseDialog = () => {
    setIsDialogOpen(false);
  };
  const handleGoBack = () => {
    handleCloseDialog();
    navigateTo("/check_out");
  };
  const handleGoHome = () => {
    handleCloseDialog();
    navigateTo("/");
  };
  const handleGoToResult = () => {
    handleCloseDialog();
    navigateTo("booking/result");
  };
  return (
    <Dialog
      open={isDialogOpen}
      //   onClose={handleCloseDialog}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
      className="dialogAtom"
    >
      <DialogTitle id="alert-dialog-title">
        <TitleAtom type="h1">{title}</TitleAtom>
      </DialogTitle>
      <DialogContent>
        <DialogContentText id="alert-dialog-description">
          {description}
        </DialogContentText>
      </DialogContent>
      {isErrosDialog ? (
        <DialogActions>
          <ButtonAtom
            variant="outlined"
            onClick={handleGoBack}
            className="linkStyle"
          >
            Tentar novamente
          </ButtonAtom>
        </DialogActions>
      ) : (
        <DialogActions>
          <ButtonAtom
            variant="outlined"
            onClick={handleGoHome}
            className="linkStyle"
          >
            Voltar para Resultados
          </ButtonAtom>
          <ButtonAtom onClick={handleGoToResult}>Finalizar Reserva</ButtonAtom>
        </DialogActions>
      )}
    </Dialog>
  );
};

export default DialogAtom;
