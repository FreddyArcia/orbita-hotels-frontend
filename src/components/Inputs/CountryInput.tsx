import { FC, ChangeEvent, useState } from "react";
import "./CountryInputs.css"

const countryNameRegex = /^[a-zA-Z]+(?:[\s-][a-zA-Z]+)*$/;

type CountryInputProps = {
    country: string;
    setCountry: (country: string) => void;
};

const CountryInput: FC<CountryInputProps> = ({ country, setCountry }) => {
    const[isInvalid, setIsInvalid] = useState(false)

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        
        const newCountry = event.target.value
        
        if (!countryNameRegex.test(newCountry) && newCountry) {
            console.log("WARNING: Invalid country name.");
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

    return (
        <div className="inputStyle">
            <p className="title">Country</p>
            <input
                type="text"
                value={country}
                onChange={handleChange}
                style={inputStyle}
            />
        </div>
    );
};

export default CountryInput;