import {useContext, useState } from "react";
import InputAtom from "../../atoms/input";
import ButtonAtom from "../../atoms/button";
import SelectAtom  from "../../atoms/select";
import { Box, Grid } from "@mui/material";
import LabelAtom from "../../atoms/label";
import TitleAtom from "../../atoms/title";
import GridAtom from "../../atoms/grid";
import DateInputs from "../../Inputs/DateInputs";
import { DayValue } from "../../modern-calendar-datepicker";
import { MainContext } from "../../organisms/comparator";

export type FormDataProps = {
    hotel: string;
    country: string;
    region: string;
    checkInDate: string;
    checkOutDate: string;
    roomType: string;
    pensionType: string;
}

const ComparatorFormMolecule = () => {

    const propsContext = useContext(MainContext);

    const [checkInDate, setCheckInDate] = useState<DayValue>(null);
    const [checkOutDate, setCheckOutDate] = useState<DayValue>(null);

    const [checkInDateStr, setCheckInDateStr] = useState("");
    const [checkOutDateStr, setCheckOutDateStr] = useState("");

    const [error, setError] = useState(false)
    const [formData, setFormData] = useState<FormDataProps>({
        hotel: '',
        country: '',
        region: '',
        checkInDate: checkInDateStr,
        checkOutDate: checkOutDateStr,
        roomType: '',
        pensionType: '',
    });
    const handlePesquisarClick = () => {
        setFormData({
            hotel: formData.hotel,
            country: formData.country,
            region: formData.region,
            checkInDate: checkInDateStr,
            checkOutDate: checkOutDateStr,
            roomType: formData.roomType,
            pensionType: formData.pensionType,
        })

        if (!formData.roomType || !formData.country || !formData.region){
            setError(true)
            console.warn('Preencher os campos importantes.')
            return;
        }

        setError(false)
        
        // setPropsContext(formData)
        console.log('Datos capturados:', formData);

    };
    const pension_type_select = [
        {option: 'Pequeno-almoço', value: 'DE'},
        {option: 'Meia pensão', value: 'MP'},
        {option: 'Só alojamento', value: 'SA'},
        {option: 'Pensão completa', value: 'PC'},
        {option: 'Tudo incluído', value: 'TI'}
    ]
    const refreshPage = () => {
        console.log('refreshPage')
    }
    return (
        <Box
            component="form"
            id="main_comparator_form"
            sx={{
                '& .MuiTextField-root': { m: 0, width: '100%' },
            }}
            noValidate = {false}
            autoComplete="on"
            onKeyDown={(e) => {
                if (e.key === 'Enter') {
                    e.preventDefault(); // Evitar que se envíe el formulario si está dentro de un formulario
                    handlePesquisarClick();
                }
            }}
        >
            <GridAtom>
                <GridAtom xs={12} p={1}>
                    <TitleAtom type="h2">
                        Detalhes da Acomomodaçāo
                    </TitleAtom>
                </GridAtom>
                <GridAtom direction="row">
                    <GridAtom lg={3} md={3} sm={3} p={1}>
                        <LabelAtom htmlFor='hotel_input'>Hotel</LabelAtom>
                        <InputAtom
                            id='hotel_input'
                            placeholder='e.g. Riviera Hotel'
                            onChangeCallback={(data:string) => setFormData({ ...formData, hotel: data })}
                        />
                    </GridAtom>

                    <GridAtom lg={3} md={3} sm={3} p={1}>
                        <LabelAtom htmlFor="country_input" important={true}>País</LabelAtom>
                        <InputAtom
                            important={true}
                            erroForm={error}
                            id='country_input'
                            placeholder='e.g. Riviera Hotel'
                            onChangeCallback={(data:string) => setFormData({ ...formData, country: data })}
                        />
                    </GridAtom>

                    <GridAtom lg={3} md={3} sm={3} p={1}>
                        <LabelAtom htmlFor="region_input" important={true}>Regiāo</LabelAtom>
                        <InputAtom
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
                            setCheckOutDate={setCheckOutDate}
                            setCheckInDateStr={setCheckInDateStr}
                            setCheckOutDateStr={setCheckOutDateStr}
                        />
                    </GridAtom>
                    <GridAtom lg={6} md={6} sm={6} p={1}>
                        <LabelAtom htmlFor="room_type_input" important={true}>Tipo de Alojamento</LabelAtom>
                        <InputAtom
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
                            id='pension_type_select'
                            placeholder='Nenhum'
                            options={pension_type_select} 
                            onChangeCallback={(data:string) => setFormData({ ...formData, pensionType: data })}
                        />
                    </GridAtom>
                    <GridAtom direction="row" justifyContent="flex-end">
                        <Grid item p={1}>
                            <ButtonAtom onClick={()=>{refreshPage()}} variant="outlined">Limpar Formulário</ButtonAtom>
                        </Grid>
                        <Grid item p={1}>
                            <ButtonAtom onClick={()=>{handlePesquisarClick()}}>Persquisar</ButtonAtom>
                        </Grid>
                    </GridAtom>
                </GridAtom>
            </GridAtom>
        </Box>
    );
};
export default ComparatorFormMolecule;
