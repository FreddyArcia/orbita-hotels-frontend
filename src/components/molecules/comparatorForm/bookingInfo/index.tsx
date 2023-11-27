import GridAtom from "../../../atoms/grid"
import InputRadioAtom, { InputRadioAtomType } from "../../../atoms/inputRadio"
import LabelAtom from "../../../atoms/label"
import TitleAtom from "../../../atoms/title"

const BookingInfoMolecule = ({
        cleanValue,
        defaultValue,
        onChangeCallback,
    }:InputRadioAtomType ) => {

    const reservation_type_options = [
        {option: 'Económico', value: 'economico'},
        {option: 'Premium', value: 'premium'},
    ]

    const handleCallback = (data: string) => {
        onChangeCallback(data)
    }
    return (
        <GridAtom>
            <GridAtom xs={12} p={1} >
                <TitleAtom type="h2">
                    Informações de Reserva
                </TitleAtom>
            </GridAtom>
            <GridAtom direction="row">
                <GridAtom lg={12} p={1}>
                    <LabelAtom important={true}>
                        Tipo de Reserva
                    </LabelAtom>
                    <InputRadioAtom 
                        cleanValue={cleanValue}
                        options={reservation_type_options} 
                        name="reservation_type" 
                        defaultValue={defaultValue ?? 0}//0 is the first element
                        onChangeCallback={(data)=>{handleCallback(data)}}
                        /> 
                </GridAtom>
            </GridAtom>
        </GridAtom>
    )
}

export default BookingInfoMolecule