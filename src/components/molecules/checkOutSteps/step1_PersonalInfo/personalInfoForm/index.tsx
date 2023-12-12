import { Box } from "@mui/material";
import GridAtom from "../../../../atoms/grid";
import { ComparatorFormContextType } from "../..";
import { useEffect } from "react";
import InputText from "../../../../atoms/inputText";
import LabelAtom from "../../../../atoms/label";
import CheckBoxAtom from "../../../../atoms/checkbox";

const PersonalInfoFormModule = ({
  formData,
  upDateFormData,
}: ComparatorFormContextType) => {
  const handlePesquisarClick = () => {
    upDateFormData({ ...formData, name: "Palomino" });
  };

  useEffect(() => {
    console.log("handlePesquisarClick", formData);
  }, [formData]);

  return (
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
        <GridAtom direction="row" gap={4}>
          <GridAtom md={2.5}>
            <LabelAtom htmlFor="ip_nome" important={true}>
              Nome
            </LabelAtom>
            <InputText
              important={true}
              erroForm={false}
              id="ip_nome"
              type="text"
              placeholder="e.g. João"
              defaultValue={formData?.name}
              onChangeCallback={(e) => {
                upDateFormData({ ...formData, name: e as string });
              }}
            />
          </GridAtom>

          <GridAtom md={2.5}>
            <LabelAtom htmlFor="ip_lastNome" important={true}>
              Apellido
            </LabelAtom>
            <InputText
              important={true}
              erroForm={false}
              id="ip_lastNome"
              type="text"
              placeholder="e.g. Santos"
              defaultValue={formData?.lastName}
              onChangeCallback={(e) => {
                upDateFormData({ ...formData, lastName: e as string });
              }}
            />
          </GridAtom>

          <GridAtom md={2.5}>
            <LabelAtom htmlFor="ip_company">Empresa</LabelAtom>
            <InputText
              id="ip_company"
              type="text"
              placeholder="e.g. Orbita Viagens"
              defaultValue={formData?.company}
              onChangeCallback={(e) => {
                upDateFormData({ ...formData, company: e as string });
              }}
            />
          </GridAtom>
          <GridAtom md={2}>
            <LabelAtom htmlFor="ip_birthDate" important={true}>
              Data de Nascimento
            </LabelAtom>
            <InputText
              id="ip_birthDate"
              type="date"
              placeholder="DD/MM/AAAA"
              defaultValue={formData?.birthDate}
              onChangeCallback={(e) => {
                upDateFormData({ ...formData, birthDate: e as string });
              }}
            />
          </GridAtom>
          <GridAtom md={2.5}>
            <LabelAtom htmlFor="ip_email" important={true}>
              E-mail
            </LabelAtom>
            <InputText
              important={true}
              erroForm={false}
              id="ip_email"
              type="mail"
              placeholder="e.g. orbita@orbitaviagens.com"
              defaultValue={formData?.email}
              onChangeCallback={(e) => {
                upDateFormData({ ...formData, email: e as string });
              }}
            />
          </GridAtom>
          <GridAtom md={2.5}>
            <LabelAtom htmlFor="ip_phone" important={true}>
              Telefone
            </LabelAtom>
            <InputText
              important={true}
              erroForm={false}
              id="ip_phone"
              type="text"
              placeholder="e.g. +351 253 924 243"
              defaultValue={formData?.phone}
              onChangeCallback={(e) => {
                upDateFormData({ ...formData, phone: e as string });
              }}
            />
          </GridAtom>
          <GridAtom md={2}>
            <LabelAtom htmlFor="ip_zipCode" important={true}>
              Código-Postal
            </LabelAtom>
            <InputText
              important={true}
              erroForm={false}
              id="ip_zipCode"
              type="text"
              placeholder="e.g. 1600-239"
              defaultValue={formData?.zipCode}
              onChangeCallback={(e) => {
                upDateFormData({ ...formData, zipCode: e as string });
              }}
            />
          </GridAtom>
        </GridAtom>
        <CheckBoxAtom label="Inserir Informações Fiscais" />
        <GridAtom direction="row" gap={4}>
          <GridAtom md={2.5}>
            <LabelAtom htmlFor="ip_nome" important={true}>
              Nome
            </LabelAtom>
            <InputText
              important={true}
              erroForm={false}
              id="ip_nome"
              type="text"
              placeholder="e.g. João"
              defaultValue={formData?.name}
              onChangeCallback={(e) => {
                upDateFormData({ ...formData, name: e as string });
              }}
            />
          </GridAtom>

          <GridAtom md={2.5}>
            <LabelAtom htmlFor="ip_lastNome" important={true}>
              Apellido
            </LabelAtom>
            <InputText
              important={true}
              erroForm={false}
              id="ip_lastNome"
              type="text"
              placeholder="e.g. Santos"
              defaultValue={formData?.lastName}
              onChangeCallback={(e) => {
                upDateFormData({ ...formData, lastName: e as string });
              }}
            />
          </GridAtom>

          <GridAtom md={2.5}>
            <LabelAtom htmlFor="ip_company" important={true}>
              País
            </LabelAtom>
            <InputText
              id="ip_company"
              type="text"
              placeholder="e.g. Orbita Viagens"
              defaultValue={formData?.company}
              onChangeCallback={(e) => {
                upDateFormData({ ...formData, company: e as string });
              }}
            />
          </GridAtom>
          <GridAtom md={2.5}>
            <LabelAtom htmlFor="ip_email" important={true}>
              E-mail
            </LabelAtom>
            <InputText
              important={true}
              erroForm={false}
              id="ip_email"
              type="mail"
              placeholder="e.g. orbita@orbitaviagens.com"
              defaultValue={formData?.email}
              onChangeCallback={(e) => {
                upDateFormData({ ...formData, email: e as string });
              }}
            />
          </GridAtom>
          <GridAtom md={2.5}>
            <LabelAtom htmlFor="ip_phone" important={true}>
              Telefone
            </LabelAtom>
            <InputText
              important={true}
              erroForm={false}
              id="ip_phone"
              type="text"
              placeholder="e.g. +351 253 924 243"
              defaultValue={formData?.phone}
              onChangeCallback={(e) => {
                upDateFormData({ ...formData, phone: e as string });
              }}
            />
          </GridAtom>
          <GridAtom md={2}>
            <LabelAtom htmlFor="ip_zipCode" important={true}>
              Código-Postal
            </LabelAtom>
            <InputText
              important={true}
              erroForm={false}
              id="ip_zipCode"
              type="text"
              placeholder="e.g. 1600-239"
              defaultValue={formData?.zipCode}
              onChangeCallback={(e) => {
                upDateFormData({ ...formData, zipCode: e as string });
              }}
            />
          </GridAtom>
        </GridAtom>
      </GridAtom>
    </Box>
  );
};
export default PersonalInfoFormModule;
