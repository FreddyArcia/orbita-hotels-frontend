import GridAtom from "../../../atoms/grid";
import TitleAtom from "../../../atoms/title";

const ConfirmationMolecule = () => {
  return (
    <GridAtom gap={3}>
      <GridAtom>
        <TitleAtom type="h1">Confirmação de Reserva</TitleAtom>
      </GridAtom>
      <GridAtom direction="row" xs={12}>
      </GridAtom>
    </GridAtom>
  );
};

export default ConfirmationMolecule;
