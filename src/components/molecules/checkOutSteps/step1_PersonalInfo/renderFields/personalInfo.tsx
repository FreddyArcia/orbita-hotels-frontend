import { ComparatorFormContextType } from "../..";
import GridAtom from "../../../../atoms/grid";
import InputText from "../../../../atoms/inputText";
import LabelAtom from "../../../../atoms/label";


export const PersonalInfoFields = ({
    formData,
    upDateFormData,
  }: ComparatorFormContextType) => {
    return (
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
    );
  };
