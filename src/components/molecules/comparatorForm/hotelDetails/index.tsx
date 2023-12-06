import GridAtom from "../../../atoms/grid"
import InputTextAtom from "../../../atoms/inputText"
import LabelAtom from "../../../atoms/label"
import SelectAtom from "../../../atoms/select"
import { ComparatorFormData } from "../../../organisms/comparatorForm"
import TitleAtom from "../../../atoms/title"
import DateInputsAtom, { DayValue } from "../../../atoms/inputDate"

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
            <GridAtom lg={3} md={4} sm={4} p={1}>
                <LabelAtom htmlFor='hotel_input' important={true}>Hotel</LabelAtom>
                <InputTextAtom
                    cleanValue={cleanValue}
                    important={true}
                    erroForm={error}
                    id='hotel_input'
                    placeholder='e.g. Riviera Hotel'
                    onChangeCallback={(value:string | number) => setFormData({ ...formData, hotel: value })}
                />
            </GridAtom>

            <GridAtom lg={3} md={4} sm={4} p={1}>
                <LabelAtom htmlFor="country_input" important={true}>País</LabelAtom>
                <InputTextAtom
                    cleanValue={cleanValue}
                    important={true}
                    erroForm={error}
                    id='country_input'
                    placeholder='e.g. Riviera Hotel'
                    onChangeCallback={(value:string | number) => setFormData({ ...formData, country: value })}
                />
            </GridAtom>

            <GridAtom lg={3} md={4} sm={4} p={1}>
                <LabelAtom htmlFor="region_input" important={true}>Regiāo</LabelAtom>
                <InputTextAtom
                    cleanValue={cleanValue}
                    important={true}
                    erroForm={error}
                    id='region_input'
                    placeholder='e.g. Portugal'
                    onChangeCallback={(value:string | number) => setFormData({ ...formData, region: value })}
                />
            </GridAtom>
            <GridAtom direction="row" style={{maxWidth: 310}} lg={3} md={4} sm={6} xs={12}>
                <DateInputsAtom
                    checkInDate={checkInDate}
                    setCheckInDate={setCheckInDate}
                    checkOutDate={checkOutDate}
                    setCheckOutDate={setCheckOutDate!}
                    setCheckInDateStr={(data:string) => setFormData({ ...formData, checkInDate: data })}
                    setCheckOutDateStr={(data:string) => setFormData({ ...formData, checkOutDate: data })}
                />
            </GridAtom>
            <GridAtom lg={6} md={4} sm={6} p={1}>
                <LabelAtom htmlFor="room_type_input">Tipo de Alojamento</LabelAtom>
                <InputTextAtom
                    cleanValue={cleanValue}
                    id='room_type_input'
                    placeholder='e.g. Portugal'
                    onChangeCallback={(value:string | number) => setFormData({ ...formData, roomType: value })}
                />
            </GridAtom>
            <GridAtom lg={3} md={4} sm={6} p={1}>
                <LabelAtom htmlFor="pension_type_select">Regime Pensāo</LabelAtom>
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