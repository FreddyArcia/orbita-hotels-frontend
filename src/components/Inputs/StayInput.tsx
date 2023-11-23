import { FC, ChangeEvent } from "react";

type StayInputProps = {
    stay: string;
    setStay: (stay: string) => void;
};

const StayInput: FC<StayInputProps> = ({ stay, setStay }) => {


    // Handle the input change event
    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {

        const newStay = event.target.value
        setStay(newStay);
    };

    return (
        <div>
        <input
            type="text"
            value={stay}
            onChange={handleChange}
        />
        </div>       
    );
};

export default StayInput;