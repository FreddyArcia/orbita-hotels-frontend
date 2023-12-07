import { Box, Step, StepButton, Stepper } from "@mui/material";

export type StepperAtomType = {
    stepsLabel?: Array<string>
    activeStep?: number
    setActiveStep?: any
    completed?: any
}

const StepperAtom = ({
    stepsLabel,
    activeStep,
    setActiveStep,
    completed,
}:StepperAtomType) => {

    const handleStep = (step: number) => () => {
        setActiveStep(step);
    };

    return (
    <Stepper nonLinear activeStep={activeStep}>
        {stepsLabel?.map((label, index) => (
            <Step key={label} completed={completed[index]}>
                <StepButton color="inherit" onClick={handleStep(index)}>
                    {label}
                </StepButton>
            </Step>
        ))}
    </Stepper>
    );
}

export default StepperAtom