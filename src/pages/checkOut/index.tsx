import CheckoutOrganism, { CheckoutOrganismType } from "../../components/organisms/checkOut"

export const CheckOut = ({
    setLayoutType, 
    setStepper,
    stepper
}:CheckoutOrganismType ) => {
    return (
        <CheckoutOrganism
            setLayoutType={setLayoutType} 
            stepper={stepper}
            setStepper={setStepper}
            />
        )
}