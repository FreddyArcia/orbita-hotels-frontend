import { useContext } from "react";
import {GridAtom, ButtonAtom} from "../../../atoms";
import { StepperAtomType } from "../../../atoms/stepper";
import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import { CheckoutMainContext } from "../../../organisms/checkOut";

type ActionButtonsMoleculeType = {
  activeStep: number;
  setActiveStep: any;
  completed: {
    [k: number]: boolean;
  };
  setCompleted: any;
  stepper: StepperAtomType;
};

const ActionButtonsMolecule = ({
  activeStep,
  setActiveStep,
  completed,
  setCompleted,
  stepper,
}: ActionButtonsMoleculeType) => {
  const propsContext = useContext(CheckoutMainContext);

  const totalSteps = () => {
    return stepper.stepsLabel?.length ?? 0;
  };

  const completedSteps = () => {
    return Object.keys(completed).length;
  };

  const isLastStep = () => {
    return activeStep === totalSteps() - 1;
  };

  const allStepsCompleted = () => {
    return completedSteps() === totalSteps();
  };

  const handleNext = () => {
    console.log(activeStep)
    if(activeStep === 0) {
      console.log('[Validemos el form]', propsContext?.formData)
    }
    // [aja] const newActiveStep =
    //   isLastStep() && !allStepsCompleted()
    //     ? stepper.stepsLabel?.findIndex((_step, i) => !(i in completed))
    //     : activeStep + 1;
    // setActiveStep(newActiveStep ?? 0);
  };
  
  const handleBack = () => {
    setActiveStep((prevActiveStep: number) => prevActiveStep - 1);
  };

  const handleComplete = () => {
    const newCompleted = completed;
    newCompleted[activeStep || 0] = true;
    setCompleted(newCompleted);
    handleNext();
  };

  const handleReset = () => {
    setActiveStep(0);
    setCompleted({});
  };

  return (
    <GridAtom p={2} gap={1} direction="row" justifyContent="flex-end">
      <ButtonAtom
        variant="outlined"
        disabled={activeStep === 0}
        onClick={handleBack}
        startIcon={
          <ArrowBackIosNewRoundedIcon
            style={{ width: 12, top: -1, position: "relative" }}
          />
        }
        className="linkStyle"
      >
        Voltar para trás
      </ButtonAtom>
      {activeStep !== stepper.stepsLabel?.length &&
        (completed[activeStep] ? (
          <ButtonAtom onClick={handleNext}>Continuar</ButtonAtom>
        ) : (
          <ButtonAtom onClick={handleComplete}>
            {completedSteps() === totalSteps() - 1 ? "Finalizar" : "Continuar"}
          </ButtonAtom>
        ))}
      {allStepsCompleted() && (
        <ButtonAtom onClick={handleReset}>Reset</ButtonAtom>
      )}
    </GridAtom>
  );
};

export default ActionButtonsMolecule;
