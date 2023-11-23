import React, { useState } from "react";
import { executeWorkspaceScript } from '../../utils';
import { DayValue } from "../../components/modern-calendar-datepicker"
import "../..//components/modern-calendar-datepicker/DatePicker.css"
import HotelInput from "../../components/Inputs/HotelInput";
import DateInputs from "../../components/Inputs/DateInputs";
import DistribuitionRegister from "../../components/Inputs/DistribuitionRegister";
import MealPlanDropdown from "../../components/Inputs/MealPlanDropdown";
import RegionInput from "../../components/Inputs/RegionInput";
import CountryInput from "../../components/Inputs/CountryInput";
import { GridExample } from "../GridExample";
import { ColDef } from 'ag-grid-community';
import { Button } from "@mui/material";
import { distributionAtom, rateKey1Atom, rateKey2Atom, rateKey3Atom } from "../../store/distribution"
import { useAtom } from "jotai";
import ComparatorOrganism from "../../components/organisms/comparator";

interface Item {
    room_internal_id: number;
    room_name: string;
    board_name: string;
    cancellation_date: string;
    rate_price: number;
    payment_type: string;
}

export const Home: React.FC = () => {
    const [, setDistribution] = useAtom(distributionAtom);
    const [, setRateKey1] = useAtom(rateKey1Atom)
    const [, setRateKey2] = useAtom(rateKey2Atom)
    const [, setRateKey3] = useAtom(rateKey3Atom)

    const [roomCount, setRoomCount] = useState(1);
    const [countAdults1, setCountAdults1] = useState(0);
    const [countChildren1, setCountChildren1] = useState(0);
    const [countAdults2, setCountAdults2] = useState(0);
    const [countChildren2, setCountChildren2] = useState(0);
    const [countAdults3, setCountAdults3] = useState(0);
    const [countChildren3, setCountChildren3] = useState(0);

    const [ageChildren1_1, setAgeChildren1_1] = useState(0);
    const [ageChildren1_2, setAgeChildren1_2] = useState(0);
    const [ageChildren1_3, setAgeChildren1_3] = useState(0);
    const [ageChildren1_4, setAgeChildren1_4] = useState(0);

    const [ageChildren2_1, setAgeChildren2_1] = useState(0);
    const [ageChildren2_2, setAgeChildren2_2] = useState(0);
    const [ageChildren2_3, setAgeChildren2_3] = useState(0);
    const [ageChildren2_4, setAgeChildren2_4] = useState(0);

    const [ageChildren3_1, setAgeChildren3_1] = useState(0);
    const [ageChildren3_2, setAgeChildren3_2] = useState(0);
    const [ageChildren3_3, setAgeChildren3_3] = useState(0);
    const [ageChildren3_4, setAgeChildren3_4] = useState(0);
    
    const [mealPlan, setMealPlan] = useState<string>("RO")

    const [, setResult] = useState<boolean>(true);

    const [genInfo, setGenInfo] = useState<any[]>();
    const [roomOne, setRoomOne] = useState<any[]>();
    const [roomTwo, setRoomTwo] = useState<Item[] | null>(null);
    const [roomThree, setRoomThree] = useState<Item[] | null>(null);

    const [, setLoading] = useState(false);

    const [country, setCountry] = useState<string>("");
    const [region, setRegion] = useState<string>("");
    const [Seach_Term, setSearch_Term] = useState<string>("");

    const [checkInDate, setCheckInDate] = useState<DayValue>(null);
    const [checkOutDate, setCheckOutDate] = useState<DayValue>(null);

    const [checkInDateStr, setCheckInDateStr] = useState("");
    const [checkOutDateStr, setCheckOutDateStr] = useState("");

    const [columnsRooms,] = useState<ColDef[]>([
        { field: 'room_name' },
        { field: 'board_name' },
        { field: 'rate_price' },
        { field: 'payment_type' },
      ]);

    const refreshPage = () => {

        setSearch_Term("");
        setRegion("");
        setCountry("");
        setCheckInDate(null);
        setCheckOutDate(null);
        setMealPlan("RO");
        setRoomCount(0);
        setCountAdults1(0);
        setCountAdults2(0);
        setCountAdults3(0);

        // Refresh page
        // window.location.reload();
    };

    async function executeTest() {
        setLoading(true);

        const response_result = await executeWorkspaceScript("f/hotelbeds/HotelBedsRequest", {
            Search_Term:Seach_Term,
            region: region,
            country: country,
            mealPlan: mealPlan,
            checkInDate:checkInDateStr,
            checkOutDate:checkOutDateStr,
            roomCount: roomCount,
            countAdults1: countAdults1,
            countChildren1: countChildren1,
            countAdults2:countAdults2,
            countChildren2:countChildren2,
            countAdults3: countAdults3,
            countChildren3: countChildren3,
            ageChildren1_1:ageChildren1_1,
            ageChildren1_2:ageChildren1_2,
            ageChildren1_3:ageChildren1_3,
            ageChildren1_4:ageChildren1_4,
            ageChildren2_1:ageChildren2_1,
            ageChildren2_2:ageChildren2_2,
            ageChildren2_3:ageChildren2_3,
            ageChildren2_4:ageChildren2_4,
            ageChildren3_1:ageChildren3_1,
            ageChildren3_2:ageChildren3_2,
            ageChildren3_3:ageChildren3_3,
            ageChildren3_4:ageChildren3_4,
      });

      setResult(response_result[0]);
      setGenInfo(response_result[1]);
      setRoomOne(response_result[2]);
      setRoomTwo(response_result[3]);
      setRoomThree(response_result[4]);

      console.log("result", response_result[0]);
      console.log("Genral Info", response_result[1]);
      console.log("Room One", response_result[2]);
      console.log("Room Two", response_result[3]);
      console.log("Room Three", response_result[4]);

      setDistribution(
        {
            "AdultsRoom1": countAdults1,
            "ChildrenRoom1": countChildren1,
            "AdultsRoom2": countAdults2,
            "ChildrenRoom2": countChildren2,
            "AdultsRoom3": countAdults3,
            "ChildrenRoom3": countChildren3,
        }
      );
      setLoading(false);
    }

    return (
        <>
            <HotelInput 
                hotel={Seach_Term}
                setHotel={setSearch_Term}
            />

            <RegionInput 
                region={region}
                setRegion={setRegion}
            />

            <CountryInput 
                country={country}
                setCountry={setCountry}
            />

            <DateInputs 
                checkInDate={checkInDate!}
                setCheckInDate={setCheckInDate}
                checkOutDate={checkOutDate!}
                setCheckOutDate={setCheckOutDate}
                checkInDateStr={checkInDateStr}
                setCheckInDateStr={setCheckInDateStr}
                checkOutDateStr={checkOutDateStr}
                setCheckOutDateStr={setCheckOutDateStr}
            />

            <MealPlanDropdown 
                mealPlan={mealPlan}
                setMealPlan={setMealPlan}
            />

            <DistribuitionRegister 
                roomCount={roomCount}
                setRoomCount={setRoomCount}
                countAdults1={countAdults1}
                setCountAdults1={setCountAdults1}
                countChildren1={countChildren1}
                setCountChildren1={setCountChildren1}
                countAdults2={countAdults2}
                setCountAdults2={setCountAdults2}
                countChildren2={countChildren2}
                setCountChildren2={setCountChildren2}
                countAdults3={countAdults3}
                setCountAdults3={setCountAdults3} 
                countChildren3={countChildren3}
                setCountChildren3={setCountChildren3}
                ageChildren1_1={ageChildren1_1}
                setAgeChildren1_1={setAgeChildren1_1}
                ageChildren1_2={ageChildren1_2}
                setAgeChildren1_2={setAgeChildren1_2}
                ageChildren1_3={ageChildren1_3}
                setAgeChildren1_3={setAgeChildren1_3}
                ageChildren1_4={ageChildren1_4}
                setAgeChildren1_4={setAgeChildren1_4}
                ageChildren2_1={ageChildren2_1}
                setAgeChildren2_1={setAgeChildren2_1}
                ageChildren2_2={ageChildren2_2}
                setAgeChildren2_2={setAgeChildren2_2}
                ageChildren2_3={ageChildren2_3}
                setAgeChildren2_3={setAgeChildren2_3}
                ageChildren2_4={ageChildren2_4}
                setAgeChildren2_4={setAgeChildren2_4}
                ageChildren3_1={ageChildren3_1}
                setAgeChildren3_1={setAgeChildren3_1}
                ageChildren3_2={ageChildren3_2}
                setAgeChildren3_2={setAgeChildren3_2}
                ageChildren3_3={ageChildren3_3}
                setAgeChildren3_3={setAgeChildren3_3}
                ageChildren3_4={ageChildren3_4}
                setAgeChildren3_4={setAgeChildren3_4}
            />

            <div>
                <Button onClick={executeTest}>

                    Search

                </Button>

                <Button onClick={refreshPage}>

                    Clear All

                </Button>
            </div>
            <div>
                {genInfo && Object.entries(genInfo).map(([key, value]) => (
                    <div key={key}>{`${key} = ${JSON.stringify(value)}`}</div>
                ))}
            </div>

            {(roomOne) && (
                <>
                    <GridExample 
                        data={roomOne!}
                        columns={columnsRooms}
                        setRateKey={setRateKey1}
                    />
                </>
            )}

            {(roomTwo) && (roomCount >= 2) && (
                <>
                    <GridExample 
                        data={roomTwo!}
                        columns={columnsRooms}
                        setRateKey={setRateKey2}
                    />

                </>
            )}
            {(roomThree) && (roomCount >= 3) && (
                <>
                    <GridExample 
                        data={roomThree!}
                        columns={columnsRooms}
                        setRateKey={setRateKey3}
                    />
                </>
            )}
            <ComparatorOrganism />
        </>

    );
}