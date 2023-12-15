import { useContext } from "react";
import GridAtom from "../../../atoms/grid";
import TitleAtom from "../../../atoms/title";
import { MainContext } from "..";
import AccordionAtom from "../../../atoms/accordion";
import {
  FinanceInfoFields,
  GuestsInfoFields,
  PersonalInfoFields,
} from "./renderFields";
import CheckBoxAtom from "../../../atoms/checkbox";
import { Box } from "@mui/material";

const PersonalInfoMolecule = () => {
  const propsContext = useContext(MainContext);
  const handlePesquisarClick = () => {
    console.log("handlePesquisarClick", propsContext?.formData);
  };
  return (
    <GridAtom gap={3}>
      <GridAtom>
        <TitleAtom type="h1">Informações Pessoais</TitleAtom>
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
          <GridAtom gap={4}>
            <PersonalInfoFields
              formData={propsContext?.formData}
              upDateFormData={propsContext?.upDateFormData!}
            />

            <CheckBoxAtom
              checked={propsContext?.formData?.haveFinanceInfo}
              onChangeCallback={(e) => {
                propsContext?.upDateFormData({
                  ...propsContext?.formData,
                  haveFinanceInfo: e,
                });
              }}
              label="Inserir Informações Fiscais"
            />

            {propsContext?.formData?.haveFinanceInfo && (
              <FinanceInfoFields
                formData={propsContext?.formData}
                upDateFormData={propsContext?.upDateFormData}
              />
            )}

            <AccordionAtom
              data={[
                {
                  id: "Informações de Hóspedes",
                  header: (
                    <TitleAtom type="h2">
                      Informações de Hóspedes{" "}
                      <span style={{ fontWeight: 400, color: "#939498" }}>
                        (opcional)
                      </span>{" "}
                    </TitleAtom>
                  ),
                  content: (
                    <GuestsInfoFields
                      formData={propsContext?.formData}
                      upDateFormData={propsContext?.upDateFormData!}
                    />
                  ),
                },
              ]}
            />
          </GridAtom>
        </Box>
      </GridAtom>
    </GridAtom>
  );
};

export default PersonalInfoMolecule;
