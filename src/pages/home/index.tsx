import React, { useState } from "react";
import { useAtom } from 'jotai';
import { demoAtom } from '../../store/demo';
import { email, executeWorkspaceScript, username } from '../../utils';

import DatePicker, { DayValue } from "../../components/modern-calendar-datepicker"
import "../..//components/modern-calendar-datepicker/DatePicker.css"
import styled from "styled-components";
import CountryInput from "../../components/Inputs/CountryInput";
import DateInputs from "../../components/Inputs/DateInputs";


// Define the styled div with a margin-top of 5%
const StyledDiv = styled.div`
  margin-top: 5%;
`;

export const Home: React.FC = () => {
    const [count, setCount] = useAtom(demoAtom);

    const [result, setResult] = useState("");
    const [arg, setArg] = useState("");
    const [loading, setLoading] = useState(false);

    const [country, setCountry] = useState<string>("");

    const [checkInDate, setCheckInDate] = useState<DayValue | null>(null);
    const [checkOutDate, setCheckOutDate] = useState<DayValue | null>(null);
    
    // const [selectedDay, setSelectedDay] = useState<DayValue | null>(null);

    const checkin = true;
    const checkout = true;

    async function executeTest() {
      setLoading(true);
    //   const result = await executeWorkspaceScript("f/hotelbeds/gethotelshotelbed", {
    //         // "database": "$res:u/test/orbita_db"
    //         arg1: {
    //             "stay": {
    //                 "checkIn": "2024-01-15",
    //                 "checkOut": "2024-01-16"
    //             },
    //             "occupancies": [
    //                 {
    //                 "rooms": 1,
    //                 "adults": 2,
    //                 "children": 0
    //                 }
    //             ],
    //             "hotels": {
    //                 "hotel": [
    //                 77,
    //                 168,
    //                 264,
    //                 265,
    //                 297,
    //                 311
    //                 ]
    //             }
    //         },
    //   });
      // setLoading(false);
      setResult(result);
      console.log("arg", arg);
      console.log("result", result);
    }
    
    return (
        <>
            <h2>Home asdas</h2>
            <div>
                <button onClick={() => setCount(count + 1)}>Increment</button>
            </div>
            <div>
                <h1>Current Count: {count}</h1>
            </div>
            <div>Username: {username}</div>
            <div>Email: {email}</div>

            <div className="mt-2">
                <input
                type="text"
                value={arg}
                onChange={(e) => setArg(e.target.value)}
                />
            </div>
            <div className="mt-2">
                <button onClick={() => executeTest()}>Execute</button>
            </div>
            {loading && <div>{arg}</div>}
            <h2 className="my-4">Result</h2>
            {/* <pre className="text-left">{result}</pre> */}
            <pre className="text-left">{JSON.stringify(result)}</pre>
            {/* <DatePicker
                value={selectedDay}
                onChange={(value: DayValue) => setSelectedDay(value)}
                inputPlaceholder="Select a day"
                shouldHighlightWeekends
                /> */}
            <CountryInput 
                country={country}
                setCountry={setCountry}
            />
            {country}

            <DateInputs 
                checkInDate={checkInDate}
                setCheckInDate={setCheckInDate}
                checkOutDate={checkOutDate}
                setCheckOutDate={setCheckOutDate}
                checkin={checkin}
                checkout={checkout}
            />
        </>

    );
}

