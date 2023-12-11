import GridAtom from "../../atoms/grid";
import TitleAtom from "../../atoms/title";
import PersonalInfoMolecule from "./step1_PersonalInfo";
import PaymentInfoMolecule from "./step2_ PaymentInfo";
import ConfirmationMolecule from "./step3_Confirmation";

type CheckOutStepsMoleculeType = {
  activeStep: number;
};

const CheckOutStepsMolecule = ({ activeStep }: CheckOutStepsMoleculeType) => {
  return (
    <GridAtom>
      <h1>CheckoutStepsMolecule</h1>
      {activeStep == 0 ? (
        <PersonalInfoMolecule />
      ) : activeStep == 1 ? (
        <PaymentInfoMolecule />
      ) : activeStep == 2 ? (
        <ConfirmationMolecule />
      ) : (
        <TitleAtom type="h2">
          Thank you for purchasing, We are now the owners of your money 👹 🔪
        </TitleAtom>
      )}
    </GridAtom>
  );
};

export default CheckOutStepsMolecule;
