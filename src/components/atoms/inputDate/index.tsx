import { FC } from "react";
import GridAtom from "../grid";
import LabelAtom from "../label";
import DatePicker from "../../modern-calendar-datepicker";
import './style.css'

export type DayValue = { 
    year: number; 
    month: number; 
    day: number 
};

export type DateInputsProps = {
    checkInDate: DayValue;
    setCheckInDate: (date: DayValue | null) => void | null;
    checkOutDate: DayValue;
    setCheckOutDate: (date: DayValue | null) => void;
    setCheckInDateStr: (country: string) => void;
    setCheckOutDateStr: (country: string) => void;
};

const DateInputsAtom: FC<DateInputsProps> = ({ 
    checkInDate, 
    setCheckInDate, 
    checkOutDate, 
    setCheckOutDate, 
    setCheckInDateStr, 
    setCheckOutDateStr,
}) => {
    const validate_date = () => {
    return true;
    };
    
    const handleDateChange = (value: DayValue, setDate: any, setDateStr: any) => {
        const dateString = `${value.year}-${String(value.month).padStart(2, '0')}-${String(value.day).padStart(2, '0')}`;
        setDate(value);
        setDateStr(dateString);
        validate_date();
    };
    
    return (
        <>
            <GridAtom lg={6} md={6} sm={6} xs={6} p={1}>
                <LabelAtom htmlFor="ckeck_out_input" important={true}>Ckeck-in</LabelAtom>
                <DatePicker
                    value={checkInDate}
                    onChange={(value) => handleDateChange(value!, setCheckInDate, setCheckInDateStr)}
                    inputPlaceholder="DD/MM/AA"
                    shouldHighlightWeekends
                />
            </GridAtom>
            <GridAtom lg={6} md={6} sm={6} xs={6} p={1}>
                <LabelAtom htmlFor="ckeck_out_input" important={true}>Ckeck-out</LabelAtom>
                <DatePicker
                    value={checkOutDate}
                    onChange={(value) => handleDateChange(value!, setCheckOutDate, setCheckOutDateStr)}
                    inputPlaceholder="DD/MM/AA"
                    shouldHighlightWeekends
                />
            </GridAtom>
        </>
    );
};

export default DateInputsAtom;