import { FC } from "react";
import "./DistribuitionRegister.css";

type DistribuitionRegisterProps = {
    roomCount: number;
    setRoomCount: (count: number) => void;
    countAdults1: number;
    setCountAdults1: (count: number) => void;
    countChildren1: number;
    setCountChildren1: (count: number) => void;
    countAdults2: number;
    setCountAdults2: (count: number) => void;
    countChildren2: number;
    setCountChildren2: (count: number) => void;
    countAdults3: number;
    setCountAdults3: (count: number) => void; 
    countChildren3: number;
    setCountChildren3: (count: number) => void;
    ageChildren1_1: number;
    setAgeChildren1_1: (count: number) => void;
    ageChildren1_2: number;
    setAgeChildren1_2: (count: number) => void;
    ageChildren1_3: number;
    setAgeChildren1_3: (count: number) => void;
    ageChildren1_4: number;
    setAgeChildren1_4: (count: number) => void;
    ageChildren2_1: number;
    setAgeChildren2_1: (count: number) => void;
    ageChildren2_2: number;
    setAgeChildren2_2: (count: number) => void;
    ageChildren2_3: number;
    setAgeChildren2_3: (count: number) => void;
    ageChildren2_4: number;
    setAgeChildren2_4: (count: number) => void;
    ageChildren3_1: number;
    setAgeChildren3_1: (count: number) => void;
    ageChildren3_2: number;
    setAgeChildren3_2: (count: number) => void;
    ageChildren3_3: number;
    setAgeChildren3_3: (count: number) => void;
    ageChildren3_4: number;
    setAgeChildren3_4: (count: number) => void;

};

const DistribuitionRegister: FC<DistribuitionRegisterProps> = (
    {
        roomCount,
        setRoomCount, 
        countAdults1, setCountAdults1, 
        countChildren1, setCountChildren1, 
        countAdults2, setCountAdults2, 
        countChildren2, setCountChildren2,
        countAdults3, setCountAdults3, 
        countChildren3, setCountChildren3,
        ageChildren1_1,
        setAgeChildren1_1,
        ageChildren1_2,
        setAgeChildren1_2,
        ageChildren1_3,
        setAgeChildren1_3,
        ageChildren1_4,
        setAgeChildren1_4,
        ageChildren2_1,
        setAgeChildren2_1,
        ageChildren2_2,
        setAgeChildren2_2,
        ageChildren2_3,
        setAgeChildren2_3,
        ageChildren2_4,
        setAgeChildren2_4,
        ageChildren3_1,
        setAgeChildren3_1,
        ageChildren3_2,
        setAgeChildren3_2,
        ageChildren3_3,
        setAgeChildren3_3,
        ageChildren3_4,
        setAgeChildren3_4,
    }) => {

    ageChildren2_4

    return (
        <div className="distribution-container">
            <h1 className="guest-information">Guest Infomation</h1>
            <div className="room-counter">
                <span className="counter-value"> Number of Rooms </span>
                <button 
                    className="counter-button" 
                    onClick={() =>{ 
                        setRoomCount(roomCount - 1);
                        if (roomCount==1) {
                            setCountAdults2(0);
                            setCountAdults3(0);
                        }
                        if (roomCount==2) {
                            setCountAdults3(0);
                        }

                    }} 
                    disabled={roomCount<=1}
                >
                    -
                </button>
                <span className="counter-value"> {roomCount} </span>
                <button 
                    className="counter-button" 
                    onClick={() => {
                        setRoomCount(roomCount + 1)
                        if (roomCount==1) {
                            setCountAdults2(0);
                            setCountAdults3(0);
                        }
                        if (roomCount==2) {
                            setCountAdults2(1);
                            setCountAdults3(0);
                        }
                        if (roomCount==3){
                            setCountAdults3(1);
                        }
                    }} 
                    disabled={roomCount>=3}
                >
                    +
                </button>
            </div>
            <div className="set-of-rooms">
                {(roomCount >= 1) && (
                    // add styles here to this div and all other similar ones 
                    <div className="counter-box"> 
                        <p className="counter-label">Room 1</p>
                        <div className="counter-group">
                            <span className="counter-value">Adults</span> 
                            <button className="counter-button" onClick={() => setCountAdults1(countAdults1 - 1)} disabled={countAdults1<=1}>-</button>
                            <span className="counter-value">{countAdults1}</span>
                            <button className="counter-button" onClick={() => setCountAdults1(countAdults1 + 1)} disabled={countAdults1>=8}>+</button>
                        </div>
                        
                        <div className="counter-group ">
                            <div className="counter-value">Children</div>
                            <button className="counter-button" onClick={() => setCountChildren1(countChildren1 - 1)} disabled={countChildren1<=0}>-</button>
                            <div className="counter-value">{countChildren1}</div>
                            <button className="counter-button" onClick={() => setCountChildren1(countChildren1 + 1)}disabled={countChildren1>=4} >+</button>
                        </div>

                        {(countChildren1>=1) && (
                        <div className="counter-group">
                            <div className="counter-value">Age:</div>
                            <button className="counter-button" onClick={() => setAgeChildren1_1(ageChildren1_1 - 1)} disabled={ageChildren1_1<=1}>-</button>
                            <span className="counter-value">{ageChildren1_1}</span>
                            <button className="counter-button" onClick={() => setAgeChildren1_1(ageChildren1_1 + 1)} disabled={ageChildren1_1>=18}>+</button>
                        </div>
                        )}
                        {(countChildren1>=2) && (
                        <div className="counter-group">
                            <div className="counter-value">Age:</div>
                            <button className="counter-button" onClick={() => setAgeChildren1_2(ageChildren1_2 - 1)} disabled={ageChildren1_2<=1}>-</button>
                            <span className="counter-value">{ageChildren1_2}</span>
                            <button className="counter-button" onClick={() => setAgeChildren1_2(ageChildren1_2 + 1)} disabled={ageChildren1_2>=18}>+</button>
                        </div>
                        )}
                        {(countChildren1>=3) && (
                        <div className="counter-group">
                            <div className="counter-value">Age:</div>
                            <button className="counter-button" onClick={() => setAgeChildren1_3(ageChildren1_3 - 1)} disabled={ageChildren1_3<=1}>-</button>
                            <span className="counter-value">{ageChildren1_3}</span>
                            <button className="counter-button" onClick={() => setAgeChildren1_3(ageChildren1_3 + 1)} disabled={ageChildren1_3>=18}>+</button>
                        </div>
                        )}
                        {(countChildren1>=4) && (
                        <div className="counter-group">
                            <div className="counter-value">Age:</div>
                            <button className="counter-button" onClick={() => setAgeChildren1_4(ageChildren1_4 - 1)} disabled={ageChildren1_4<=1}>-</button>
                            <span className="counter-value">{ageChildren1_4}</span>
                            <button className="counter-button" onClick={() => setAgeChildren1_4(ageChildren1_4 + 1)} disabled={ageChildren1_4>=18}>+</button>
                        </div>
                        )}
                    </div>
                )}
                {(roomCount >= 2) && (
                    <div className="counter-box">
                        <p className="counter-label">Room 2</p>
                        <div className="counter-group ">
                            <span className="counter-value">Adults</span>   
                            <button className="counter-button" onClick={() => setCountAdults2(countAdults2 - 1)} disabled={countAdults2<=1}>-</button>
                            <span className="counter-value">{countAdults2}</span>
                            <button className="counter-button" onClick={() => setCountAdults2(countAdults2 + 1)} disabled={countAdults2>=8}>+</button>
                        </div>

                        <div className="counter-group ">
                            <div className="counter-value">Children</div>
                            <button className="counter-button" onClick={() => setCountChildren2(countChildren2 - 1)} disabled={countChildren2<=0}>-</button>
                            <span className="counter-value">{countChildren2}</span>
                            <button className="counter-button" onClick={() => setCountChildren2(countChildren2 + 1)} disabled={countChildren2>=4}>+</button>
                        </div>
                        
                        
                        {(countChildren2>=1) && (
                        <div className="counter-group">
                            <div className="counter-value">Age:</div>
                            <button className="counter-button" onClick={() => setAgeChildren2_1(ageChildren2_1 - 1)} disabled={ageChildren2_1<=1}>-</button>
                            <span className="counter-value">{ageChildren2_1}</span>
                            <button className="counter-button" onClick={() => setAgeChildren2_1(ageChildren2_1 + 1)} disabled={ageChildren2_1>=18}>+</button>
                        </div>
                        )}
                        {(countChildren2>=2) && (
                        <div className="counter-group">
                            <div className="counter-value">Age:</div>
                            <button className="counter-button" onClick={() => setAgeChildren2_2(ageChildren2_2 - 1)} disabled={ageChildren2_2<=1}>-</button>
                            <span className="counter-value">{ageChildren2_2}</span>
                            <button className="counter-button" onClick={() => setAgeChildren2_2(ageChildren2_2 + 1)} disabled={ageChildren2_2>=18}>+</button>
                        </div>
                        )}
                        {(countChildren2>=3) && (
                        <div className="counter-group">
                            <div className="counter-value">Age:</div>
                            <button className="counter-button" onClick={() => setAgeChildren2_3(ageChildren2_3 - 1)} disabled={ageChildren2_3<=1}>-</button>
                            <span className="counter-value">{ageChildren2_3}</span>
                            <button className="counter-button" onClick={() => setAgeChildren2_3(ageChildren2_3 + 1)} disabled={ageChildren2_3>=18}>+</button>
                        </div>
                        )}
                        {(countChildren2>=4) && (
                        <div className="counter-group">
                            <div className="counter-value">Age:</div>
                            <button className="counter-button" onClick={() => setAgeChildren2_4(ageChildren2_4 - 1)} disabled={ageChildren2_4<=1}>-</button>
                            <span className="counter-value">{ageChildren2_4}</span>
                            <button className="counter-button" onClick={() => setAgeChildren2_4(ageChildren2_4 + 1)} disabled={ageChildren2_4>=18}>+</button>
                        </div>
                        )}
                    </div>
                )}
                {(roomCount >= 3) && (
                    <div className="counter-box">
                        <p className="counter-label">Room 3</p>
                        <div className="counter-group ">
                            <span className="counter-value">Adults</span> 
                            <button className="counter-button" onClick={() => setCountAdults3(countAdults3 - 1)} disabled={countAdults3<=1}>-</button>
                            <span className="counter-value">{countAdults3}</span>
                            <button className="counter-button" onClick={() => setCountAdults3(countAdults3 + 1)} disabled={countAdults3>=8}>+</button>
                        </div>

                        <div className="counter-group ">
                            <div className="counter-value">Children</div>
                            <button className="counter-button" onClick={() => setCountChildren3(countChildren3 - 1)} disabled={countChildren3<=0}>-</button>
                            <span className="counter-value">{countChildren3}</span>
                            <button className="counter-button" onClick={() => setCountChildren3(countChildren3 + 1)} disabled={countChildren3>=4}>+</button>
                        </div>

                        {(countChildren3>=1) && (
                        <div className="counter-group">
                            <div className="counter-value">Age:</div>
                            <button className="counter-button" onClick={() => setAgeChildren3_1(ageChildren3_1 - 1)} disabled={ageChildren3_1<=1}>-</button>
                            <span className="counter-value">{ageChildren3_1}</span>
                            <button className="counter-button" onClick={() => setAgeChildren3_1(ageChildren3_1 + 1)} disabled={ageChildren3_1>=18}>+</button>
                        </div>
                        )}
                        {(countChildren3>=2) && (
                        <div className="counter-group">
                            <div className="counter-value">Age:</div>
                            <button className="counter-button" onClick={() => setAgeChildren3_2(ageChildren3_2 - 1)} disabled={ageChildren3_2<=1}>-</button>
                            <span className="counter-value">{ageChildren3_2}</span>
                            <button className="counter-button" onClick={() => setAgeChildren3_2(ageChildren3_2 + 1)} disabled={ageChildren3_2>=18}>+</button>
                        </div>
                        )}
                        {(countChildren3>=3) && ( 
                        <div className="counter-group">
                            <div className="counter-value">Age:</div>
                            <button className="counter-button" onClick={() => setAgeChildren3_3(ageChildren3_3 - 1)} disabled={ageChildren3_3<=1}>-</button>
                            <span className="counter-value">{ageChildren3_3}</span>
                            <button className="counter-button" onClick={() => setAgeChildren3_3(ageChildren3_3 + 1)} disabled={ageChildren3_3>=18}>+</button>
                        </div>
                        )}
                        {(countChildren3>=4) && (
                        <div className="counter-group">
                            <div className="counter-value">Age:</div>
                            <button className="counter-button" onClick={() => setAgeChildren3_4(ageChildren3_4 - 1)} disabled={ageChildren3_4<=1}>-</button>
                            <span className="counter-value">{ageChildren3_4}</span>
                            <button className="counter-button" onClick={() => setAgeChildren3_4(ageChildren3_4 + 1)} disabled={ageChildren3_4>=18}>+</button>
                        </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

// type RoomData = {
//     adults: number;
//     children: number[];
// };

// type Rooms = {
//     [key: string]: RoomData;
// };

// type RoomConfig = {
//     maxRooms: number;
//     maxAdults: number;
//     maxChildren: number;
//     maxAge: number;
// };

// type UpdateRoomDataFunction = (roomKey: string, adultCount?: number, childIndex?: number, childAge?: number) => void;

// type DistribuitionRegisterProps = {
//     rooms: Rooms;
//     updateRoomData: UpdateRoomDataFunction;
//     roomConfig: RoomConfig;
// };

// const DistribuitionRegister = ({ rooms, updateRoomData, roomConfig }) => {

//     const renderCounter = (label, count, setCount, min, max) => (
//       <div className="counter-group">
//         <span className="counter-value">{label}</span>
//         <button className="counter-button" onClick={() => setCount(Math.max(min, count - 1))} disabled={count <= min}>-</button>
//         <span className="counter-value">{count}</span>
//         <button className="counter-button" onClick={() => setCount(Math.min(max, count + 1))} disabled={count >= max}>+</button>
//       </div>
//     );
  
//     const renderRoom = (roomKey) => {
//       const room = rooms[roomKey];
  
//       return (
//         <div className="counter-box">
//           <p className="counter-label">{roomKey}</p>
//           {renderCounter("Adults", room.adults, (count) => updateRoomData(roomKey, count), 1, roomConfig.maxAdults)}
//           {room.children.map((age, index) => (
//             <React.Fragment key={index}>
//               {renderCounter(`Child ${index + 1} Age`, age, (age) => updateRoomData(roomKey, null, index, age), 0, roomConfig.maxAge)}
//             </React.Fragment>
//           ))}
//         </div>
//       );
//     };
  
//     return (
//       <div className="distribution-container">
//         {Object.keys(rooms).slice(0, roomConfig.maxRooms).map(roomKey => renderRoom(roomKey))}
//       </div>
//     );
//   };

export default DistribuitionRegister;