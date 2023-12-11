import { useEffect, useState } from "react";
import ContainerAtom from "../../atoms/container";
import GridAtom from "../../atoms/grid";
import { StepperAtomType } from "../../atoms/stepper";
import CheckOutStepsMolecule from "../../molecules/checkOutSteps";
import ActionButtonsMolecule from "../../molecules/checkOutSteps/actionButtons";
import CheckOutSideBarMolecule from "../../molecules/checkOutSideBar";

export type CheckoutOrganismType = {
  setLayoutType: any;
  stepper: StepperAtomType;
  setStepper: any;
};

const CheckoutOrganism = ({
  setLayoutType,
  setStepper,
  stepper,
}: CheckoutOrganismType) => {
  const setLayoutTypeFunc = () => {
    setLayoutType({
      type: 2,
      sideBar: <CheckOutSideBarMolecule />,
    });
  };

  const [activeStep, setActiveStep] = useState(0);
  const [completed, setCompleted] = useState<{
    [k: number]: boolean;
  }>({});

  useEffect(() => {
    setLayoutTypeFunc();
  }, [1]);

  useEffect(() => {
    setStepper({
      stepsLabel: [
        "Informações Pessoais",
        "Informações de Pagamento",
        "Confirmação de Reserva",
      ],
      activeStep: activeStep | 0,
      setActiveStep: setActiveStep,
      completed: completed,
    });
  }, [activeStep, completed]);

  return (
    <ContainerAtom>
      <GridAtom p={2} gap={4}>
        <h1>Página de Check Out, paso: {activeStep ? activeStep + 1 : 1}</h1>
        <CheckOutStepsMolecule activeStep={activeStep} />
      </GridAtom>
      <ActionButtonsMolecule
        activeStep={activeStep}
        setActiveStep={setActiveStep}
        completed={completed}
        setCompleted={setCompleted}
        stepper={stepper}
      />
    </ContainerAtom>
  );
};

export default CheckoutOrganism;
