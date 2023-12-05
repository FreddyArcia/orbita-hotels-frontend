import {useContext, useState } from "react";
import ButtonAtom from "../../atoms/button";
import { Box, Grid } from "@mui/material";
import GridAtom from "../../atoms/grid";
import { DayValue } from "../modern-calendar-datepicker";
import { ComparatorFormData, MainContext } from "../../organisms/comparatorForm";
import BookingInfoMolecule from "./bookingInfo";
import HotelInfoMolecule from "./hotelDetails";
import AllocationInfoModule from "./allocationInfo";

const ComparatorFormMolecule = () => {
    const propsContext = useContext(MainContext);

    const [checkInDate, setCheckInDate] = useState<DayValue>(null);
    const [checkOutDate, setCheckOutDate] = useState<DayValue>(null);
    const [cleanValue, setCleanValue] = useState(false)

    const defaultDataForm = {
        hotel: '',
        country: '',
        region: '',
        pensionType: 'NA',  
        level: 'economico',
        distribution: [{
            room: 1,
            guestlist: [{
                guestid: 1, 
                type: 'adult', 
                age: 0
            }]
        }]
    }
    const [formData, setFormData] = useState<ComparatorFormData>(defaultDataForm);
    const [error, setError] = useState(false)

    const handlePesquisarClick = () => {
        setFormData({
            level: formData.level ?? '',
            hotel: formData.hotel ?? '',
            country: formData.country ?? '',
            region: formData.region ?? '',
            checkInDate: formData.checkInDate ?? '',
            checkOutDate: formData.checkOutDate ?? '',
            roomType: formData.roomType ?? '',
            pensionType: formData.pensionType,
            distribution: formData.distribution,
        })

        if (!formData.hotel || !formData.country || !formData.region || !formData.checkInDate || !formData.checkOutDate){
            setError(true)
            console.warn('Preencher os campos importantes.')
            return;
        }
        setError(false)
        
        propsContext?.upDateFormData(formData)

    };
   
    const refreshPage = () => {
        setCheckInDate(null)
        setCheckOutDate(null)

        setCleanValue(true)
        setFormData(defaultDataForm)
        setInterval(()=>{setCleanValue(false)},1000)
        propsContext?.upDateFormData(formData)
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
        >   <GridAtom gap={4}>
                <GridAtom>
                    <BookingInfoMolecule
                        cleanValue={cleanValue}
                        name="reservation_type" 
                        defaultValue={0}//0 is the first element
                        onChangeCallback={(data:string) => setFormData({ ...formData, level: data })}
                        /> 
                </GridAtom>
                <GridAtom>
                    <HotelInfoMolecule 
                        cleanValue={cleanValue}
                        error={error}
                        setFormData={setFormData}
                        formData={formData}
                        checkInDate={checkInDate!}
                        setCheckInDate={setCheckInDate}
                        checkOutDate={checkOutDate!}
                        setCheckOutDate={setCheckOutDate}
                    />
                </GridAtom>
                <GridAtom>
                    <AllocationInfoModule 
                        cleanValue={cleanValue}
                        onChangeCallback={(data:Array<any>) => setFormData({ ...formData, distribution: data })} 
                    />
                </GridAtom>
                <GridAtom>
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
