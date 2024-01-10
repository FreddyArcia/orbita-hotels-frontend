import {
  GridAtom,
  InputTextAtom,
  LabelAtom,
} from "../../../../atoms";
import { ComparatorFormContextType } from "../../type";

export const GuestsInfoFields = ({
  formData,
  upDateFormData,
}: ComparatorFormContextType) => {
  return (
    <GridAtom gap={1}>
      <GridAtom direction="row" gap={4} style={{ maxWidth: 1000 }}>
        <GridAtom style={{ flex: "calc(25% - 24px)", maxWidth: 'calc(25% - 24px)' }}>
          <LabelAtom htmlFor="ip_nome">Nome</LabelAtom>
          <InputTextAtom
            id="ip_nome"
            type="text"
            placeholder="e.g. João"
            defaultValue={formData?.name}
            onChangeCallback={(e) => {
              upDateFormData({ ...formData, name: e as string });
            }}
          />
        </GridAtom>

        <GridAtom style={{ flex: "calc(25% - 24px)", maxWidth: 'calc(25% - 24px)' }}>
          <LabelAtom htmlFor="ip_lastNome">Apellido</LabelAtom>
          <InputTextAtom
            id="ip_lastNome"
            type="text"
            placeholder="e.g. Santos"
            defaultValue={formData?.lastName}
            onChangeCallback={(e) => {
              upDateFormData({ ...formData, lastName: e as string });
            }}
          />
        </GridAtom>

        <GridAtom style={{ flex: "calc(25% - 24px)", maxWidth: 'calc(25% - 24px)' }}>
          <LabelAtom htmlFor="ip_birthDate">Data de Nascimento</LabelAtom>
          <InputTextAtom
            id="ip_birthDate"
            type="date"
            placeholder="DD/MM/AAAA"
            defaultValue={formData?.birthDate}
            onChangeCallback={(e) => {
              upDateFormData({ ...formData, birthDate: e as string });
            }}
          />
        </GridAtom>

        <GridAtom style={{ flex: "calc(25% - 24px)", maxWidth: 'calc(25% - 24px)' }}>
          <LabelAtom htmlFor="ip_email">E-mail</LabelAtom>
          <InputTextAtom
            id="ip_email"
            type="mail"
            placeholder="e.g. orbita@orbitaviagens.com"
            defaultValue={formData?.email}
            onChangeCallback={(e) => {
              upDateFormData({ ...formData, email: e as string });
            }}
          />
        </GridAtom>

        <GridAtom style={{ flex: "calc(25% - 24px)", maxWidth: 'calc(25% - 24px)' }}>
          <LabelAtom htmlFor="ip_phone">Telefone</LabelAtom>
          <InputTextAtom
            id="ip_phone"
            type="text"
            placeholder="e.g. +351 253 924 243"
            defaultValue={formData?.phone}
            onChangeCallback={(e) => {
              upDateFormData({ ...formData, phone: e as string });
            }}
          />
        </GridAtom>

        <GridAtom style={{ flex: "calc(25% - 24px)", maxWidth: 'calc(25% - 24px)' }}>
          <LabelAtom htmlFor="ip_zipCode">Código-Postal</LabelAtom>
          <InputTextAtom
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
