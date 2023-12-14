import { useContext, useState } from "react";
import GridAtom from "../../../atoms/grid";
import { MainContext } from "..";
import TitleAtom from "../../../atoms/title";
import { Box } from "@mui/material";
import DividingLineAtom from "../../../atoms/dividingLine";
import LabelAtom from "../../../atoms/label";
import InputText from "../../../atoms/inputText";
import CheckBoxAtom from "../../../atoms/checkbox";
import { PaymentMethodsTagsAtom } from "../../../atoms/paymentMethods";

const PaymentInfoMolecule = () => {
  const [radioSelected, setRadioSelected] = useState("creditCard");

  const propsContext = useContext(MainContext);
  const handlePesquisarClick = () => {
    console.log("handlePesquisarClick", propsContext?.formData);
  };

  return (
    <GridAtom gap={3}>
      <GridAtom>
        <TitleAtom type="h2">Informações pessoais</TitleAtom>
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
            {radioSelected == "creditCard" && (
              <GridAtom direction="row" gap={4} style={{ maxWidth: 416 }}>
                <GridAtom md={12}>
                  <LabelAtom htmlFor="ip_nome" important={true}>
                    Nome do Titular
                  </LabelAtom>
                  <InputText
                    id="ip_nome"
                    type="text"
                    placeholder="e.g. João Santos"
                    defaultValue={``}
                    onChangeCallback={(e) => {
                      console.log("Nome do Titular", e);
                    }}
                  />
                </GridAtom>

                <GridAtom md={12}>
                  <LabelAtom htmlFor="ip_lastNome" important={true}>
                    Número do Cartão
                  </LabelAtom>
                  <InputText
                    id="ip_lastNome"
                    type="number"
                    placeholder="e.g. 0000 1111 2222 3333"
                    defaultValue={""}
                    onChangeCallback={(e) => {
                      propsContext?.upDateFormData({
                        ...propsContext?.formData,
                        lastName: e as string,
                      });
                    }}
                  />
                </GridAtom>

                <GridAtom md={5.5}>
                  <LabelAtom htmlFor="ip_birthDate">Data de validade</LabelAtom>
                  <InputText
                    id="ip_birthDate"
                    type="date"
                    placeholder="DD/MM/AAAA"
                    defaultValue={propsContext?.formData?.birthDate}
                    onChangeCallback={(e) => {
                      propsContext?.upDateFormData({
                        ...propsContext?.formData,
                        birthDate: e as string,
                      });
                    }}
                  />
                </GridAtom>

                <GridAtom md={5.5}>
                  <LabelAtom htmlFor="ip_email">CVC</LabelAtom>
                  <InputText
                    id="ip_email"
                    type="number"
                    placeholder="e.g. 000"
                    defaultValue={propsContext?.formData?.email}
                    onChangeCallback={(e) => {
                      propsContext?.upDateFormData({
                        ...propsContext?.formData,
                        email: e as string,
                      });
                    }}
                  />
                </GridAtom>
              </GridAtom>
            )}
            {radioSelected == "mbWay" && (
              <GridAtom direction="row" gap={4} style={{ maxWidth: 416 }}>
                <GridAtom md={12}>
                  <LabelAtom htmlFor="ip_mbWay_phone" important={true}>
                    Número de Telefone
                  </LabelAtom>
                  <InputText
                    id="ip_mbWay_phone"
                    type="number"
                    placeholder="e.g. 000 000 000"
                    defaultValue={``}
                    onChangeCallback={(e) => {
                      console.log("Nome do Titular", e);
                    }}
                  />
                </GridAtom>
              </GridAtom>
            )}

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
