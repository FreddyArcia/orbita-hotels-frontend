import { useState } from "react"
import ButtonAtom from "../button"
import GridAtom from "../grid"
import LabelAtom from "../label"

type AddSubtractControlAtomType = {
    max?: number,
    min?: number,
    position?: number,
    defaultStart?: number,
    setFunction: any,
    label: string,
    
}
const AddSubtractControlAtom = ({
    defaultStart,
    setFunction,
    label,
    max,
    min,
    position
}:AddSubtractControlAtomType ) => {

    let [quantity, setQuantity] = useState((defaultStart ?? min ?? 0))
    const handleCallback = (n: number) => {
        if (n === 1 && quantity < (max ?? 100)) {
            setQuantity(quantity += 1)
            setFunction({position:position, quantity: quantity, label: label, isAdding: true});
        } else if (n === 0 && quantity > (min ?? 0)) {
            setQuantity(quantity -= 1)
            setFunction({position:position, quantity: quantity, label: label, isAdding: false});
        }
    }

    let btnSize = 20
    const btnStyle = {
        width: btnSize,
        minWidth: btnSize,
        height: btnSize,
        borderRadius: btnSize,
        padding: 0,
        margin: '0px 5px',
    }

    const btnActive = {
        background: '#ededed'
    }

    return (
        <GridAtom direction="row" lg={12} p={0} alignItems="celter">
            <LabelAtom>
                {label}
            </LabelAtom>
            <ButtonAtom style={{...btnStyle, btnActive}} onClick={()=> handleCallback(0)}>-</ButtonAtom>
            <LabelAtom>
                {quantity}
            </LabelAtom>
            <ButtonAtom style={{...btnStyle}} onClick={()=> handleCallback(1)}>+</ButtonAtom>     
        </GridAtom>
    )
}

export default AddSubtractControlAtom