import React, { FC, ChangeEvent, useState } from "react";
import styled, { css } from 'styled-components';

const nonLetterRegex = /[^a-zA-Z]/;

type CountryInputProps = {
    country: string;
    setCountry: (country: string) => void;
};

const CountryInput: FC<CountryInputProps> = ({ country, setCountry }) => {
    // Handle the input change event
    const[isInvalid, setIsInvalid] = useState(false)

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        
        const newCountry = event.target.value
        
        
        if (nonLetterRegex.test(newCountry)) {
            console.log("WARNING: The country name should only contain letters.");
            setIsInvalid(true);
        }
        else{
            setIsInvalid(false);
        }
    
        setCountry(newCountry);
    };

    const inputStyle = {
        // width: "20%",         // Input occupies 20% of the horizontal space
        borderColor: isInvalid ? "red" : "initial",  // Border color turns red when invalid
    };

    // const Input = styled.input<{ isInvalid: boolean }>`
    //     width: 20%;
    //     border: 2px solid ${props => props.isInvalid ? 'red' : '#ccc'};
    //     border-color: ${props => props.isInvalid ? 'red' : '#ccc'};
    // `;


    return (
        <div style={{ marginBottom: '1rem', width:"20%" }}>
            <input
                type="text"
                value={country}
                onChange={handleChange}
                style={inputStyle}
                // isInvalid={isInvalid}
            />
            {isInvalid && (
                <div style={{ whiteSpace: 'nowrap' }}>
                The country name should only contain letters.
                </div>
            )}
        </div>
    );
};

export default CountryInput;