import { useContext } from "react";
import GridAtom from "../../../atoms/grid";
import { MainContext } from "..";

const PaymentInfoMolecule = () => {
  const propsContext = useContext(MainContext);

  return (
    <GridAtom>
      <GridAtom>Nome: {propsContext?.formData?.name}</GridAtom>
      <GridAtom>Apellido: {propsContext?.formData?.lastName}</GridAtom>
    </GridAtom>
  );
};

export default PaymentInfoMolecule;
