import { FC } from "react";
import DatePicker from "../modern-calendar-datepicker";
import LabelAtom from "../atoms/label";
import GridAtom from "../atoms/grid";

export type DayValue = { 
    year: number; 
    month: number; 
    day: number 
}; // Define the DayValue type expected by DatePicker

export type DateInputsProps = {
    checkInDate: DayValue;
    setCheckInDate: (date: DayValue | null) => void | null;
    checkOutDate: DayValue;
    setCheckOutDate: (date: DayValue | null) => void;
    setCheckInDateStr: (country: string) => void;
    setCheckOutDateStr: (country: string) => void;
};


// Styled wrapper for the DatePicker component (optional)


const DateInputs: FC<DateInputsProps> = ({ 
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
        validate_date(); // Validate dates whenever they change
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

export default DateInputs;