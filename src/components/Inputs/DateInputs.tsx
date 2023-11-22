import React, { FC } from "react";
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
    checkInDate: DayValue | null;
    setCheckInDate: (date: DayValue | null) => void;
    checkOutDate: DayValue | null;
    setCheckOutDate: (date: DayValue | null) => void;
    checkin: boolean;
    checkout: boolean;
};


// Styled wrapper for the DatePicker component (optional)
const DatePickerWrapper = styled.div`
  /* Add your styles here if needed */
`;

const DateInputs: FC<DateInputsProps> = ({ checkInDate, setCheckInDate, checkOutDate, setCheckOutDate, checkin, checkout }) => {
    return (
        <div style={{ display: 'flex', justifyContent: 'center', gap: '2.5%'}}>
            {checkin && (
                <DatePickerWrapper>
                    <DatePicker
                        value={checkInDate}
                        onChange={(value: DayValue) => setCheckInDate(value)} // Directly pass the setDate function
                        inputPlaceholder="Select a Check-In Date"
                        shouldHighlightWeekends
                    />
                </DatePickerWrapper>
                )
            }
            {checkout && (
                <DatePickerWrapper>
                    <DatePicker
                        value={checkOutDate}
                        onChange={(value: DayValue) => setCheckOutDate(value)} // Directly pass the setDate function
                        inputPlaceholder="Select a Check-out Date"
                        shouldHighlightWeekends
                    />
                </DatePickerWrapper>
                )
            }
        </div>
    );
};

export default DateInputs;