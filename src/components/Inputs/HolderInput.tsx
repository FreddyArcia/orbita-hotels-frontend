import { FC, ChangeEvent } from "react";
import './HolderInput.css'

type HolderInputProps = {
    holderName: string;
    setHolderName: (holderName: string) => void;
    holderSurname: string;
    setHolderSurname: (holderSurname: string) => void;
};

const HolderInput: FC<HolderInputProps> = ({ holderName, setHolderName, holderSurname, setHolderSurname }) => {


    // Handle the input change event
    const handleNameChange = (event: ChangeEvent<HTMLInputElement>) => {

        const newHolder = event.target.value
        setHolderName(newHolder);
    };

    const handleSurnameChange = (event: ChangeEvent<HTMLInputElement>) => {

        const newHolder = event.target.value
        setHolderSurname(newHolder);
    };

    return (
        <div className="inputStyle">
            <p className="title">Holder Name</p>
            <input
                type="text"
                value={holderName}
                onChange={handleNameChange}
            />
            <p className="title">Holder Surname</p>
            <input
                type="text"
                value={holderSurname}
                onChange={handleSurnameChange}
            />
            
        </div>       
    );
};

export default HolderInput;