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
import { useContext, useEffect } from "react";
import { CheckoutMainContext } from "../../organisms/checkOut";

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
  const propsContext = useContext(CheckoutMainContext);

  const handleChangeValue = (newPaymentType: boolean) => {
    propsContext?.upDateFormData({
      ...propsContext?.formData,
      forced: newPaymentType,
    });
  };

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
    handleChangeValue(true);
  };

  useEffect(() => {
    console.log('[Antes del efecto]', propsContext?.formData?.forced)
    if (propsContext?.formData?.forced) {
      console.log('[Despues del efecto]', propsContext?.formData?.forced)
      handleCloseDialog();
      navigateTo("/check_out");
    }
  }, [propsContext?.formData?.forced]);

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
          <TitleAtom
            type="span"
            className={`${isErrosDialog && "error"}`}
            style={{ fontSize: 24, fontWeight: 700 }}
          >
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
            <DialogActions style={{ width: "100%" }}>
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
