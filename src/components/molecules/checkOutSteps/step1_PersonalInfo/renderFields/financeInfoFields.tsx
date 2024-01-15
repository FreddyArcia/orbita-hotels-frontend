import { GridAtom, LabelAtom, InputTextAtom } from "../../../../atoms";
import { FormContextType } from "../../../../organisms/checkOut/type";

export const FinanceInfoFields = ({
  formData,
  upDateFormData,
}: FormContextType) => {
  return (
    <GridAtom direction="row" gap={4} style={{ maxWidth: 1000 }}>
      <GridAtom style={{ flex: "calc(25% - 24px)" }}>
        <LabelAtom htmlFor="if_nome" important={true}>
          Nome
        </LabelAtom>
        <InputTextAtom
          important={true}
          erroForm={false}
          id="if_nome"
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

      <GridAtom style={{ flex: "calc(25% - 24px)" }}>
        <LabelAtom htmlFor="if_lastNome" important={true}>
          Apellido
        </LabelAtom>
        <InputTextAtom
          important={true}
          erroForm={false}
          id="if_lastNome"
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

      <GridAtom style={{ flex: "calc(25% - 24px)" }}>
        <LabelAtom htmlFor="if_company" important={true}>Empresa</LabelAtom>
        <InputTextAtom
          important={true}
          erroForm={false}
          id="if_company"
          type="text"
          placeholder="e.g. Orbita Viagens"
          defaultValue={formData?.financeInfo?.company}
          onChangeCallback={(e) => {
            upDateFormData({
              ...formData,
              financeInfo: { ...formData?.financeInfo, company: e as string },
            });
          }}
        />
      </GridAtom>

      <GridAtom style={{ flex: "calc(25% - 24px)" }}>
        <LabelAtom htmlFor="if_nif" important={true}>NIF</LabelAtom>
        <InputTextAtom
          important={true}
          erroForm={false}
          id="if_nif"
          type="text"
          placeholder="e.g. 000000"
          defaultValue={formData?.financeInfo?.nif}
          onChangeCallback={(e) => {
            upDateFormData({
              ...formData,
              financeInfo: { ...formData?.financeInfo, nif: e as string },
            });
          }}
        />
      </GridAtom>

      <GridAtom style={{ flex: "calc(25% - 24px)" }}>
        <LabelAtom htmlFor="if_country" important={true}>
          País
        </LabelAtom>
        <InputTextAtom
          id="if_country"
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
      <GridAtom style={{ flex: "calc(25% - 24px)" }}>
        <LabelAtom htmlFor="if_address" important={true}>
          Morada
        </LabelAtom>
        <InputTextAtom
          important={true}
          erroForm={false}
          id="if_address"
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
      <GridAtom style={{ flex: "calc(25% - 24px)" }}>
        <LabelAtom htmlFor="if_city" important={true}>
          Cidade
        </LabelAtom>
        <InputTextAtom
          important={true}
          erroForm={false}
          id="if_city"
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
      <GridAtom style={{ flex: "calc(25% - 24px)" }}>
        <LabelAtom htmlFor="if_zipCode" important={true}>
          Código-Postal
        </LabelAtom>
        <InputTextAtom
          important={true}
          erroForm={false}
          id="if_zipCode"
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
