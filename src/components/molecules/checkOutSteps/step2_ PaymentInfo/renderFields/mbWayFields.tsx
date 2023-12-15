import GridAtom from "../../../../atoms/grid";
import InputText from "../../../../atoms/inputText";
import LabelAtom from "../../../../atoms/label";

export const MbWayFields = () => {
  return (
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
  );
};
