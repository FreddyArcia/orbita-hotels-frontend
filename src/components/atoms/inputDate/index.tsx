import { FC } from "react";
import GridAtom from "../grid";
import LabelAtom from "../label";
import DatePicker from "../../molecules/modern-calendar-datepicker";
import './style.css'
import calendarIcon from "../../../assets/icons/calendarIcon.svg";

export type DayValue = { 
    day: number;
    month: number; 
    year: number; 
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
        const dateString = `${String(value.day).padStart(2, '0')}-${String(value.month).padStart(2, '0')}-${value.year}`;
        setDate(value);
        setDateStr(dateString);
        validate_date();
    };
    
    return (
        <>
            <GridAtom lg={6} md={6} sm={6} xs={6} p={1} style={{position: 'relative'}}>
                <LabelAtom htmlFor="ckeck_out_input" important={true}>Ckeck-in</LabelAtom>
                <DatePicker
                    value={checkInDate}
                    onChange={(value) => handleDateChange(value!, setCheckInDate, setCheckInDateStr)}
                    inputPlaceholder="DD/MM/AA"
                    shouldHighlightWeekends
                />
                <img src={calendarIcon} className="icon" alt="calendar icon" />
            </GridAtom>
            <GridAtom lg={6} md={6} sm={6} xs={6} p={1}>
                <LabelAtom htmlFor="ckeck_out_input" important={true}>Ckeck-out</LabelAtom>
                <DatePicker
                    value={checkOutDate}
                    onChange={(value) => handleDateChange(value!, setCheckOutDate, setCheckOutDateStr)}
                    inputPlaceholder="DD/MM/AA"
                    shouldHighlightWeekends
                />
                <img src={calendarIcon} className="icon" alt="calendar icon" />
            </GridAtom>
        </>
    );
};

export default DateInputsAtom;