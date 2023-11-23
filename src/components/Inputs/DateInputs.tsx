import { FC } from "react";
import styled from 'styled-components';
import DatePicker from "../modern-calendar-datepicker";
// import 'react-modern-calendar-datepicker/lib/DatePicker.css'; // Import the CSS for the DatePicker


// const StyledDiv = styled.div`
//   display: flex;
//     justify-content: center;
//     gap: 2.5%;
// `;


type DayValue = { year: number; month: number; day: number }; // Define the DayValue type expected by DatePicker

type DateInputsProps = {
    checkInDate: DayValue;
    setCheckInDate: (date: DayValue) => void;
    checkOutDate: DayValue;
    setCheckOutDate: (date: DayValue) => void;
    checkInDateStr: string;
    setCheckInDateStr: (country: string) => void;
    checkOutDateStr: string;
    setCheckOutDateStr: (country: string) => void;
};


// Styled wrapper for the DatePicker component (optional)
const DatePickerWrapper = styled.div`
  /* Add your styles here if needed */
`;



const DateInputs: FC<DateInputsProps> = ({ checkInDate, setCheckInDate, checkOutDate, setCheckOutDate /*, checkInDateStr*/, setCheckInDateStr, /*checkOutDateStr, */setCheckOutDateStr }) => {
    
    // const [warningMessage, setWarningMessage] = useState('');

    // const formatDateToString = (date: DayValue | null): string => {
    //     return date ? `${date.year}-${date.month.toString().padStart(2, '0')}-${date.day.toString().padStart(2, '0')}` : '';
    // };
    // useEffect(() => {
    //     // This function will be called whenever checkInDate or checkOutDate changes.
    //     const isValid = validate_date();
    //     // You can perform additional actions based on the validation result here if needed.
    // }, [checkInDate, checkOutDate]);

    // const isFutureDate = (date: DayValue) => {
    //     const today = new Date();
    //     const comparisonDate = new Date(date.year, date.month - 1, date.day); // months are 0-indexed
    //     return comparisonDate > today;
    // };
    
    const validate_date = () => {
        // console.log(checkInDate['day']);
        // console.log(checkOutDate);
        // console.log(checkInDateStr);
        // console.log(checkOutDateStr);
        // if (!isFutureDate(checkInDate) || !isFutureDate(checkOutDate)) {
        //     // setWarningMessage('Both dates must be in the future.');
        //     return false;
        // }

        // if ((checkInDate && checkOutDate) && (isFutureDate(checkInDate) && isFutureDate(checkOutDate))){
        //     const inDate = new Date(checkInDate.year, checkInDate.month - 1, checkInDate.day);
        //     const outDate = new Date(checkOutDate.year, checkOutDate.month - 1, checkOutDate.day);

        //     if (inDate >= outDate) {
        //         setWarningMessage('Check-in date must be before check-out date.');
        //         return false;
        //     }
        // }

        // setWarningMessage('');

        return true;
    };
    
    const handleDateChange = (value: DayValue, setDate: any, setDateStr: any) => {
        const dateString = `${value.year}-${String(value.month).padStart(2, '0')}-${String(value.day).padStart(2, '0')}`;
        setDate(value);
        setDateStr(dateString);
        validate_date(); // Validate dates whenever they change
    };
    
    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '2.5%'}}>
                <DatePickerWrapper>
                    <DatePicker
                        value={checkInDate}
                        onChange={(value) => handleDateChange(value!, setCheckInDate, setCheckInDateStr)}
                        inputPlaceholder="Select a Check-In Date"
                        shouldHighlightWeekends
                    />
                </DatePickerWrapper>
                <DatePickerWrapper>
                    <DatePicker
                        value={checkOutDate}
                        onChange={(value) => handleDateChange(value!, setCheckOutDate, setCheckOutDateStr)}
                        inputPlaceholder="Select a Check-out Date"
                        shouldHighlightWeekends
                    />
                </DatePickerWrapper>
            </div>
            {/* <div>
                {warningMessage && <div>{warningMessage}</div>}
            </div> */}
        </div>
    );
};

export default DateInputs;