import React, { useEffect, useState } from 'react';
import { executeWorkspaceScript } from '../../utils';
import { useParams } from 'react-router-dom';
//import HolderInput from '../../components/Inputs/HolderInput';
import { Button } from '@mui/material';
import { distributionAtom } from '../../store/distribution';
import { useAtom } from 'jotai';

export const BookingPage: React.FC = () => {
    const [distribution, ] = useAtom(distributionAtom);
    const { rate_key } = useParams();
    const [rateInfo, setRateInfo] = useState<any[]>();
    const [holderName, setHolderName] = useState("");
    const [holderSurname, setHolderSurname] = useState("");

    const [loading, setLoading] = useState(false);
    const [bookingLoading, setBookingLoading] = useState(false);

    const [result, setResult] = useState<any[]>();

    useEffect(() => {
        console.log("distribution", distribution);
        console.log("distribuition, but only the first room:", distribution.AdultsRoom1, distribution.ChildrenRoom1);
        async function executeTest() {
            setLoading(true);
            const response_result = await executeWorkspaceScript("f/hotelbeds/CheckRate", {
                rate_key: rate_key,
            });
            console.log("response_result: ", response_result);
            setRateInfo(response_result);

            setLoading(false)
        }

        executeTest();
    }, [rate_key]);

    async function BookingRequest() {
        setBookingLoading(true);

        console.log(rate_key);
        console.log(holderName);
        console.log(holderSurname);
        
        const response = await executeWorkspaceScript("f/hotelbeds/Booking", {
            rate_key: rate_key,
            HolderName: holderName, 
            HolderSurname: holderSurname,
        });

        setResult(response);

        setBookingLoading(false);

        console.log(result);
    }

    return (
        <>
            {(!loading) && (
                <div>
                    {rateInfo && Object.entries(rateInfo).map(([key, value]) => (
                        <div key={key}>{`${key} = ${JSON.stringify(value)}`}</div>
                    ))}
                </div>
            )}
            {(loading) && (
                <div>
                    Nuh Uh
                </div>
            )}

            <div>
                {/* <HolderInput 
                    holderName={holderName}
                    setHolderName={setHolderName} 
                    holderSurname={holderSurname} 
                    setHolderSurname={setHolderSurname}
                /> */}
            </div>

            <Button
                onClick={BookingRequest}            
            >
                Complete Booking
            </Button>
            {(bookingLoading) && (
                <div>
                    {result}
                </div>
            )}
        </>
    );

}