import ButtonAtom from "../../../atoms/button";
import GridAtom from "../../../atoms/grid";
import { StepperAtomType } from "../../../atoms/stepper";
import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";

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
    const newActiveStep =
      isLastStep() && !allStepsCompleted()
        ? stepper.stepsLabel?.findIndex((_step, i) => !(i in completed))
        : activeStep + 1;
    setActiveStep(newActiveStep ?? 0);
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
