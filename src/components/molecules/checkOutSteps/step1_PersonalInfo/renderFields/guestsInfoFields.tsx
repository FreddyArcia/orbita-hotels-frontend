import { ComparatorFormContextType } from "../..";
import GridAtom from "../../../../atoms/grid";
import InputText from "../../../../atoms/inputText";
import LabelAtom from "../../../../atoms/label";
import TitleAtom from "../../../../atoms/title";


export const GuestsInfoFields = ({
    formData,
    upDateFormData,
  }: ComparatorFormContextType) => {
    return (
      <GridAtom gap={1}>
        <TitleAtom type="h5">Adulto 1</TitleAtom>
        <GridAtom direction="row" gap={4}>
          <GridAtom md={2.5}>
            <LabelAtom htmlFor="ip_nome">Nome</LabelAtom>
            <InputText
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
            <LabelAtom htmlFor="ip_lastNome">Apellido</LabelAtom>
            <InputText
              id="ip_lastNome"
              type="text"
              placeholder="e.g. Santos"
              defaultValue={formData?.lastName}
              onChangeCallback={(e) => {
                upDateFormData({ ...formData, lastName: e as string });
              }}
            />
          </GridAtom>

          <GridAtom md={2}>
            <LabelAtom htmlFor="ip_birthDate">Data de Nascimento</LabelAtom>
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
            <LabelAtom htmlFor="ip_email">E-mail</LabelAtom>
            <InputText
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
            <LabelAtom htmlFor="ip_phone">Telefone</LabelAtom>
            <InputText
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
            <LabelAtom htmlFor="ip_zipCode">Código-Postal</LabelAtom>
            <InputText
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
    );
  };