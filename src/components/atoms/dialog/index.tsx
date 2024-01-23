import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";
import TitleAtom from "../title";
import ButtonAtom from "../button";
import { navigateTo } from "../../../utils";
import "./style.css";
import { GridAtom } from "..";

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
      <GridAtom gap={1}>
        <DialogTitle id="alert-dialog-title">
          <TitleAtom type="span" className={`${isErrosDialog && "error"}`} style={{fontSize: 24, fontWeight: 700}}>
            {title}
          </TitleAtom>
        </DialogTitle>
        <GridAtom gap={5}>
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
            <DialogActions style={{width: '100%'}}>
              <GridAtom gap={1} direction="row" justifyContent="flex-end">
                <ButtonAtom
                  variant="outlined"
                  onClick={handleGoHome}
                  className="linkStyle"
                >
                  Voltar para Resultados
                </ButtonAtom>
                <ButtonAtom onClick={handleGoToResult}>
                  Finalizar Reserva
                </ButtonAtom>
              </GridAtom>
            </DialogActions>
          )}
        </GridAtom>
      </GridAtom>
    </Dialog>
  );
};

export default DialogAtom;
