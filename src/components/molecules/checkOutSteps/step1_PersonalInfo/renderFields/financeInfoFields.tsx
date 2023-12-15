import { ComparatorFormContextType } from "../..";
import GridAtom from "../../../../atoms/grid";
import InputText from "../../../../atoms/inputText";
import LabelAtom from "../../../../atoms/label";


export const FinanceInfoFields = ({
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
            defaultValue={formData?.financeInfo?.name}
            onChangeCallback={(e) => {
              upDateFormData({
                ...formData,
                financeInfo: {
                  ...formData?.financeInfo,
                  name: e as string,
                },
              });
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
            defaultValue={formData?.financeInfo?.lastName}
            onChangeCallback={(e) => {
              upDateFormData({
                ...formData,
                financeInfo: {
                  ...formData?.financeInfo,
                  lastName: e as string,
                },
              });
            }}
          />
        </GridAtom>

        <GridAtom md={4}>
          <LabelAtom htmlFor="ip_company" important={true}>
            País
          </LabelAtom>
          <InputText
            id="ip_company"
            type="text"
            placeholder="e.g. Orbita Viagens"
            defaultValue={formData?.financeInfo?.country}
            onChangeCallback={(e) => {
              upDateFormData({
                ...formData,
                financeInfo: {
                  ...formData?.financeInfo,
                  country: e as string,
                },
              });
            }}
          />
        </GridAtom>
        <GridAtom md={4}>
          <LabelAtom htmlFor="ip_address" important={true}>
            Morada
          </LabelAtom>
          <InputText
            important={true}
            erroForm={false}
            id="ip_address"
            type="mail"
            placeholder="e.g. modara da rua, nome da companhia"
            defaultValue={formData?.financeInfo?.address}
            onChangeCallback={(e) => {
              upDateFormData({
                ...formData,
                financeInfo: {
                  ...formData?.financeInfo,
                  address: e as string,
                },
              });
            }}
          />
        </GridAtom>
        <GridAtom md={2.5}>
          <LabelAtom htmlFor="ip_city" important={true}>
            Cidade
          </LabelAtom>
          <InputText
            important={true}
            erroForm={false}
            id="ip_city"
            type="text"
            placeholder="e.g. Porto"
            defaultValue={formData?.financeInfo?.city}
            onChangeCallback={(e) => {
              upDateFormData({
                ...formData,
                financeInfo: {
                  ...formData?.financeInfo,
                  city: e as string,
                },
              });
            }}
          />
        </GridAtom>
        <GridAtom md={2.5}>
          <LabelAtom htmlFor="ip_zipCode" important={true}>
            Código-Postal
          </LabelAtom>
          <InputText
            important={true}
            erroForm={false}
            id="ip_zipCode"
            type="text"
            placeholder="e.g. 1600-239"
            defaultValue={formData?.financeInfo?.zipCode}
            onChangeCallback={(e) => {
              upDateFormData({
                ...formData,
                financeInfo: {
                  ...formData?.financeInfo,
                  zipCode: e as string,
                },
              });
            }}
          />
        </GridAtom>
      </GridAtom>
    );
  };
