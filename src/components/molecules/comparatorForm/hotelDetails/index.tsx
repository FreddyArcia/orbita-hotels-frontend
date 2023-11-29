import DateInputs, { DayValue } from "../../../Inputs/DateInputs"
import GridAtom from "../../../atoms/grid"
import InputTextAtom from "../../../atoms/inputText"
import LabelAtom from "../../../atoms/label"
import SelectAtom from "../../../atoms/select"
import { ComparatorFormData } from "../../../organisms/comparator"
import TitleAtom from "../../../atoms/title"

type HousingInfoMoleculeType = ({
    cleanValue?: boolean,
    error?: boolean
    setFormData?: any,
    formData?: ComparatorFormData,
    checkInDate: DayValue
    setCheckInDate: (date: DayValue | null) => void | null;
    checkOutDate: DayValue
    setCheckOutDate?: (date: DayValue | null) => void;
})

const HotelInfoMolecule = ({
    cleanValue,
    error,
    setFormData,
    formData,
    checkInDate,
    setCheckInDate,
    checkOutDate,
    setCheckOutDate,
}: HousingInfoMoleculeType) => {    
    const pension_type_options = [
        {option: 'Pequeno-almoço', value: 'DE'},
        {option: 'Meia pensão', value: 'MP'},
        {option: 'Só alojamento', value: 'SA'},
        {option: 'Pensão completa', value: 'PC'},
        {option: 'Tudo incluído', value: 'TI'}
    ]

    return (
        <GridAtom direction="row">
            <GridAtom xs={12} p={1}>
                    <TitleAtom type="h2">
                        Detalhes da Acomomodaçāo
                    </TitleAtom>
                </GridAtom>
            <GridAtom lg={3} md={3} sm={3} p={1}>
                <LabelAtom htmlFor='hotel_input' important={true}>Hotel</LabelAtom>
                <InputTextAtom
                    cleanValue={cleanValue}
                    important={true}
                    erroForm={error}
                    id='hotel_input'
                    placeholder='e.g. Riviera Hotel'
                    onChangeCallback={(data:string) => setFormData({ ...formData, hotel: data })}
                />
            </GridAtom>

            <GridAtom lg={3} md={3} sm={3} p={1}>
                <LabelAtom htmlFor="country_input" important={true}>País</LabelAtom>
                <InputTextAtom
                    cleanValue={cleanValue}
                    important={true}
                    erroForm={error}
                    id='country_input'
                    placeholder='e.g. Riviera Hotel'
                    onChangeCallback={(data:string) => setFormData({ ...formData, country: data })}
                />
            </GridAtom>

            <GridAtom lg={3} md={3} sm={3} p={1}>
                <LabelAtom htmlFor="region_input" important={true}>Regiāo</LabelAtom>
                <InputTextAtom
                    cleanValue={cleanValue}
                    important={true}
                    erroForm={error}
                    id='region_input'
                    placeholder='e.g. Portugal'
                    onChangeCallback={(data:string) => setFormData({ ...formData, region: data })}
                />
            </GridAtom>
            <GridAtom direction="row" lg={3} md={3} sm={3}>
                <DateInputs
                    checkInDate={checkInDate!}
                    setCheckInDate={setCheckInDate}
                    checkOutDate={checkOutDate!}
                    setCheckOutDate={setCheckOutDate!}
                    setCheckInDateStr={(data:string) => setFormData({ ...formData, checkInDate: data })}
                    setCheckOutDateStr={(data:string) => setFormData({ ...formData, checkOutDate: data })}
                />
            </GridAtom>
            <GridAtom lg={6} md={6} sm={6} p={1}>
                <LabelAtom htmlFor="room_type_input" important={true}>Tipo de Alojamento</LabelAtom>
                <InputTextAtom
                    cleanValue={cleanValue}
                    important={true}
                    erroForm={error}
                    id='room_type_input'
                    placeholder='e.g. Portugal'
                    onChangeCallback={(data:string) => setFormData({ ...formData, roomType: data })}
                />
            </GridAtom>
            <GridAtom lg={3} md={3} sm={3} p={1}>
                <LabelAtom htmlFor="pension_type_select">Regime Pemsāo</LabelAtom>
                <SelectAtom
                    cleanValue={cleanValue}
                    id='pension_type_select'
                    placeholder='Nenhum'
                    options={pension_type_options} 
                    onChangeCallback={(data:string) => setFormData({ ...formData, pensionType: data })}
                />
            </GridAtom>
        </GridAtom>
    )
}

export default HotelInfoMolecule