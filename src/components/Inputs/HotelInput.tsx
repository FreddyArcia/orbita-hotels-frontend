import { FC, ChangeEvent } from "react";
import './HotelInput.css'

type HotelInputProps = {
    hotel: string;
    setHotel: (hotel: string) => void;
};

const HotelInput: FC<HotelInputProps> = ({ hotel, setHotel }) => {


    // Handle the input change event
    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {

        const newHotel = event.target.value
        setHotel(newHotel);
    };

    return (
        <div className="inputStyle">
            <p className="title">Hotel Seacrh Term</p>
            <input
                type="text"
                value={hotel}
                onChange={handleChange}
            />
        </div>       
    );
};

export default HotelInput;