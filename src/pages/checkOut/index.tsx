
import { useEffect, useState } from "react"
import ContainerAtom from "../../components/atoms/container"
import ButtonAtom from "../../components/atoms/button"
import { StepperAtomType } from "../../components/atoms/stepper"
import GridAtom from "../../components/atoms/grid"
import TitleAtom from "../../components/atoms/title"

type CheckOutType = {
    setLayoutType: any
    stepper: StepperAtomType
    setStepper: any
}

export const CheckOut = ({
    setLayoutType, 
    setStepper,
    stepper
}:CheckOutType ) => {
    const setLayoutTypeFunc = () => {
        setLayoutType({
            type: 2, 
            sideBar: <h1>Hola soy un sidebar</h1>
        })
    }

    const [activeStep, setActiveStep] = useState(0);
    const [completed, setCompleted] = useState<{
        [k: number]: boolean;
    }>({});

    const totalSteps = () => {
        return stepper.stepsLabel?.length || 0;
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
        setActiveStep(newActiveStep || 0);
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
    useEffect(()=>{
        setLayoutTypeFunc()
    }, [1])

    useEffect(()=>{
        setStepper({
            stepsLabel: ['Informações Pessoais', 'Informações de Pagamento', 'Confirmação de Reserva'],
            activeStep: activeStep | 0,
            setActiveStep: setActiveStep,
            completed: completed,
        })
        console.log(activeStep)
    }, [activeStep, completed])

    return (
        <ContainerAtom> 
            <GridAtom p={2} gap={4}>
                <h1>Página de Check Out, paso: {activeStep ? activeStep + 1 : 1}</h1>
                {   
                    activeStep == 0 ?
                    <TitleAtom type='h2'>
                        Informações pessoais
                    </TitleAtom> : activeStep == 1 ? 
                    <TitleAtom type="h2">
                        Informações de Pagamento
                    </TitleAtom> : activeStep == 2 ?
                    <TitleAtom type="h2">
                        Confirmação de Reserva
                    </TitleAtom> : <TitleAtom type="h2">
                        Thank you for purchasing, We are now the owners of your money 👹 🔪
                    </TitleAtom>
                }
            </GridAtom>

            <GridAtom p={2} gap={1} direction="row" justifyContent="flex-end">
                <ButtonAtom
                    variant="outlined"
                    disabled={activeStep === 0}
                    onClick={handleBack}
                    >
                    Voltar para trás
                </ButtonAtom>
            {
                activeStep !== stepper.stepsLabel?.length && (completed[activeStep ? activeStep : 0] ? <ButtonAtom onClick={handleNext}>
                    Continuar
                </ButtonAtom> : (
                    <ButtonAtom onClick={handleComplete}>
                    {completedSteps() === totalSteps() - 1
                        ? 'Finish'
                        : 'Continuar'}
                    </ButtonAtom>
            ))}
            {   allStepsCompleted() ? (
                <ButtonAtom onClick={handleReset}>Reset</ButtonAtom>) :''}
            </GridAtom>
        </ContainerAtom>)
}