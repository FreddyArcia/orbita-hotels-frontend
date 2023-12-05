import { useEffect, useState } from "react"
import GridAtom from "../../../atoms/grid"
import TitleAtom from "../../../atoms/title"
import AddSubtractControlAtom from "../../../atoms/addSubtractControl"
import InputTextAtom from "../../../atoms/inputText"
import { AllocationInfoModuleType } from "."

const AllocationInfoModule = ({
    onChangeCallback,
    cleanValue
}:AllocationInfoModuleType) => {
    const [guestDistribution, setGuestDistribution] = useState(
        {
            distribution: [{
                room: 1,
                guestlist: [{
                    guestid: 1, 
                    type: 'Adultos', 
                    age: 0
                }],
                childCount: 0
            }]
        }
    )
    
    const [roomQuantity, setRoomQuantity] = useState(1);

    const handleRoom = (data:any) => {
        const {quantity, isAdding} = data;
    
        setRoomQuantity(quantity);
    
        setGuestDistribution(prevDistribution => {
            let newDistribution;
    
            if (!isAdding) {
                newDistribution = prevDistribution.distribution.slice(0, quantity);
            } else {
                newDistribution = [...prevDistribution.distribution];
    
                while (newDistribution.length < quantity) {
                    newDistribution.push({
                        room: newDistribution.length + 1,
                        guestlist: [{ guestid: 1, type: 'Adultos', age: 0 }],
                        childCount: 0,
                    });
                }
            }
    
            return { ...prevDistribution, distribution: newDistribution };
        });
    }
    
    // const handleAllocationPerRoom = (data:any) => {
    //     const {label, quantity, position, isAdding} = data;
    
    //     setGuestDistribution(prevAllocation => {
    //         let newGuestList = [...prevAllocation.distribution[position].guestlist];
    //         let newChildCount = prevAllocation.distribution[position].childCount;
            
    //         if (label === 'Crianças') {
    //             newChildCount = quantity;
    //             const currentChildrenCount = newGuestList.filter(guest => guest.type === 'Crianças').length;
    //             let remainingChildren = quantity;
    
    //             if (isAdding) {
    //                 for (let i = currentChildrenCount; i < quantity; i++) {
    //                     newGuestList.push({ guestid: newGuestList.length + 1, type: label, age: 0 });
    //                 }
    //             } else {
    //                 newGuestList = newGuestList.filter(guest => {
    //                     if (guest.type === 'Crianças' && remainingChildren > 0) {
    //                         remainingChildren--;
    //                         return true;
    //                     }
    //                     return guest.type !== 'Crianças';
    //                 });
    //             }
    //         } else {
    //             const currentAdultCount = newGuestList.filter(guest => guest.type === 'Adultos').length;
    //             let remainingAdults = quantity;
        
    //             if (isAdding) {
    //                 for (let i = currentAdultCount; i < quantity; i++) {
    //                     newGuestList.push({ guestid: newGuestList.length + 1, type: label, age: 0 });
    //                 }
    //             } else {
    //                 newGuestList = newGuestList.filter(guest => {
    //                     if (guest.type === 'Adultos' && remainingAdults > 0) {
    //                         remainingAdults--;
    //                         return true;
    //                     }
    //                     return guest.type !== 'Adultos';
    //                 });
    //             }
    //         }
        
    //         prevAllocation.distribution[position].guestlist = newGuestList;
    //         prevAllocation.distribution[position].childCount = newChildCount;
    //         return {...prevAllocation};
    //     });
    // };

    const handleAllocationPerRoom = (data:any) => {
        const {label, quantity, position, isAdding} = data;
    
        setGuestDistribution(prevAllocation => {
            let newGuestList = [...prevAllocation.distribution[position].guestlist];
            let newChildCount = prevAllocation.distribution[position].childCount;
            
            if (label === 'Crianças') {
                newChildCount = quantity;
            }
                const currentCount = newGuestList.filter(guest => guest.type === label).length;
                let remaining = quantity;
    
                if (isAdding) {
                    for (let i = currentCount; i < quantity; i++) {
                        newGuestList.push({ guestid: newGuestList.length + 1, type: label, age: 0 });
                    }
                } else {
                    newGuestList = newGuestList.filter(guest => {
                        if (guest.type === label && remaining > 0) {
                            remaining--;
                            return true;
                        }
                        return guest.type !== label;
                    });
                }
        
            prevAllocation.distribution[position].guestlist = newGuestList;
            prevAllocation.distribution[position].childCount = newChildCount;
            return {...prevAllocation};
        });
    };

    const handleChildAgeChange = (age:string | number, roomIndex:number, childIndex:number) => {
        setGuestDistribution(prevDistribution => {
            let newDistribution = [...prevDistribution.distribution];
            let newGuestlist = [...newDistribution[roomIndex].guestlist];
            let childCounter = 0;
    
            for (const guest of newGuestlist) {
                if (guest.type === 'Crianças') {
                    if (childCounter === childIndex) {
                        guest.age = parseInt(`${age}`);
                        break;
                    }
                    childCounter++;
                }
            }
    
            newDistribution[roomIndex].guestlist = newGuestlist;
            return { ...prevDistribution, distribution: newDistribution };
        });
    };
    const addChildsAge = (roomIndex:number) => {
        let roomPerChildList = [];
        const childCount = guestDistribution.distribution[roomIndex].childCount;

        for (let i = 0; i < childCount; i++) {
            roomPerChildList.push(
                <GridAtom lg={3.6} md={3.6} sm={3.6} key={i}>
                    <InputTextAtom 
                    onChangeCallback={(value) => handleChildAgeChange(value, roomIndex, i)}
                    type="number" 
                    placeholder="00"
                    />
                </GridAtom>
            )
        }
        return roomPerChildList;
    }

    const roomsCard = () => {
        let rooms = [];
        for (let i = 0; i < roomQuantity; i++) {
            rooms.push(
                <GridAtom gap={4} p={3} key={i} md={3} sm={4} style={
                    {
                        background: '#fff',
                        borderRadius: '12px',
                        border: '1px solid #A3ABB0',
                        minWidth: 250,
                        maxWidth: 250
                    }
                }>
                    <TitleAtom type="h3">
                            Quarto {i + 1}
                    </TitleAtom>
                    <GridAtom gap={3}>
                        <AddSubtractControlAtom position={i} label="Adultos" setFunction={handleAllocationPerRoom} max={8} min={0} defaultStart={1} />
                        <AddSubtractControlAtom position={i} label="Crianças" setFunction={handleAllocationPerRoom} max={3} min={0} defaultStart={0} />
                        <GridAtom lg={12} direction="row" gap={1}>
                            {addChildsAge(i)}
                        </GridAtom>
                    </GridAtom>
                </GridAtom>
            );
        }
        return rooms;
    }

    useEffect(()=>{
        onChangeCallback(guestDistribution.distribution)
    }, [guestDistribution])

    useEffect(()=>{
        if(cleanValue) {
            setGuestDistribution({
                distribution: [{
                    room: 1,
                    guestlist: [{
                        guestid: 1, 
                        type: 'Adultos', 
                        age: 0
                    }],
                    childCount: 0
                }]
            })
            setRoomQuantity(1)
        }
    }, [cleanValue])
    return {
        roomsCard,
        handleRoom,
    }
}

export default AllocationInfoModule;
