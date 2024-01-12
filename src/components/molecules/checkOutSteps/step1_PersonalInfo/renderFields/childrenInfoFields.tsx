import {
  GridAtom,
  InputTextAtom,
  LabelAtom,
} from "../../../../atoms";
import { ComparatorFormContextType } from "../../../../organisms/checkOut/type";

export const ChildrenInfoFields = ({
  formData,
  upDateFormData,
}: ComparatorFormContextType) => {
  return (
    <GridAtom gap={1}>
      <GridAtom direction="row" gap={4} style={{ maxWidth: 1000 }}>
        <GridAtom style={{ flex: "calc(25% - 24px)" }}>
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

        <GridAtom style={{ flex: "calc(25% - 24px)" }}>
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

        <GridAtom style={{ flex: "calc(25% - 24px)" }}>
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

      </GridAtom>
    </GridAtom>
  );
};
