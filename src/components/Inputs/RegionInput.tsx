import { FC, ChangeEvent, useState } from "react";

const regionNameRegex = /^[a-zA-Z]+(?:[\s-][a-zA-Z]+)*$/;

type RegionInputProps = {
    region: string;
    setRegion: (region: string) => void;
};

const RegionInput: FC<RegionInputProps> = ({ region, setRegion }) => {

    
    const[isInvalid, setIsInvalid] = useState(false)

    // Handle the input change event
    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {

        const newRegion = event.target.value
        
        if (!regionNameRegex.test(newRegion) && newRegion) {
            console.log("WARNING: The region name should only contain letters.");
            setIsInvalid(true);
        }
        else {
            setIsInvalid(false);
        }
    
        setRegion(newRegion);
    };

    const inputStyle = {
        // width: "20%",         // Input occupies 20% of the horizontal space
        borderColor: isInvalid ? "red" : "initial",  // Border color turns red when invalid
    };

    return (
        <div>
            <p>Region</p>
            <input
                type="text"
                value={region}
                onChange={handleChange}
                style={inputStyle}
            />
            {/* {isInvalid && (
                <div>
                    The Region name should only contain letters.
                </div>
            )} */}
        </div>       
    );
};

export default RegionInput;