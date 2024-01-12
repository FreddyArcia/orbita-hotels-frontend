import { useContext, useState } from "react";
import {
  GridAtom,
  TitleAtom,
  DividingLineAtom,
  CheckBoxAtom,
  PaymentMethodsTagsAtom,
} from "../../../atoms";
import { Box } from "@mui/material";
import { CreditCardFields, MbWayFields } from "./renderFields";
import { CheckoutMainContext } from "../../../organisms/checkOut";

const PaymentInfoMolecule = () => {
  const [radioSelected, setRadioSelected] = useState("creditCard");
  const propsContext = useContext(CheckoutMainContext);
  const handlePesquisarClick = () => {
    console.log("handlePesquisarClick", propsContext?.formData);
  };

  return (
    <GridAtom gap={3}>
      <GridAtom>
        <TitleAtom type="h1">Informações de Pagamento</TitleAtom>
      </GridAtom>
      <GridAtom direction="row" xs={12}>
        <Box
          component="form"
          id="personal_info_form"
          sx={{
            "& .MuiTextField-root": { m: 0, width: "100%" },
            width: "100%",
          }}
          noValidate={false}
          autoComplete="on"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault(); // Evitar que se envíe el formulario si está dentro de un formulario
              handlePesquisarClick();
            }
          }}
        >
          <GridAtom direction="row" gap={4}>
            <PaymentMethodsTagsAtom
              setSadioSelected={setRadioSelected}
              radioSelected={radioSelected}
            />
            <DividingLineAtom orientation="h" />
            {radioSelected == "creditCard" && <CreditCardFields />}
            {radioSelected == "mbWay" && <MbWayFields />}
            <GridAtom>
              <CheckBoxAtom
                checked={propsContext?.formData?.haveFinanceInfo}
                onChangeCallback={(e) => {
                  propsContext?.upDateFormData({
                    ...propsContext?.formData,
                    haveFinanceInfo: e,
                  });
                }}
                label="Guardar informações"
              />
            </GridAtom>
          </GridAtom>
        </Box>
      </GridAtom>
    </GridAtom>
  );
};

export default PaymentInfoMolecule;
