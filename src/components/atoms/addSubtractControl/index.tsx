import { useState } from "react"
import ButtonAtom from "../button"
import GridAtom from "../grid"
import LabelAtom from "../label"

type AddSubtractControlAtomType = {
    max?: number,
    min?: number,
    position: number,
    defaultStart?: number,
    setFunction: any,
    label: string,
    
}
const AddSubtractControlAtom = ({
    defaultStart,
    setFunction,
    position,
    label,
    max,
    min
}:AddSubtractControlAtomType ) => {

    let [quantity, setQuantity] = useState((defaultStart || min || 0))

    const handleCallback = (n: number) => {
        if (n === 1 && quantity < (max ?? 100)) {
            setQuantity(quantity += 1)
            setFunction({id: position, quantity: quantity, label: label});
        } else if (n === 0 && quantity > (min ?? 0)) {
            setQuantity(quantity -= 1)
            setFunction({id: position, quantity: quantity, label: label});
        }
    }

    return (
        <GridAtom direction="row" lg={12} p={1}>
            <LabelAtom>
                {label}
            </LabelAtom>
            <ButtonAtom onClick={()=> handleCallback(0)}>-</ButtonAtom>
            <LabelAtom>
                {quantity}
            </LabelAtom>
            <ButtonAtom onClick={()=> handleCallback(1)}>+</ButtonAtom>     
        </GridAtom>
    )
}

export default AddSubtractControlAtom