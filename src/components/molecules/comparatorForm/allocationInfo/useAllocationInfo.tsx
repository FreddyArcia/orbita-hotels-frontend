import { useContext, useEffect, useState } from "react"
import GridAtom from "../../../atoms/grid"
import TitleAtom from "../../../atoms/title"
import AddSubtractControlAtom from "../../../atoms/addSubtractControl"
import InputTextAtom from "../../../atoms/inputText"
import { AllocationInfoModuleType } from "."
import { defaultDistributionData } from "../defaultData"
import { MainContext } from "../../../organisms/comparatorForm"

const AllocationInfoModule = ({
    onChangeCallback,
    cleanValue,
    fieldsData,
    repeatComparator
}:AllocationInfoModuleType) => {
    const propsContext = useContext(MainContext);

    const [guestDistribution, setGuestDistribution] = useState({distribution: defaultDistributionData})
    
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
                        guests: [{ guestid: 1, type: 'adult', age: 30 }],
                        childCount: 0,
                    });
                }
            }
    
            return { ...prevDistribution, distribution: newDistribution };
        });
    }

    const handleAllocationPerRoom = (data:any) => {
        const {quantity, position, isAdding, value} = data;
    
        setGuestDistribution(prevAllocation => {
            let newGuestList = [...prevAllocation.distribution[position].guests];
            let newChildCount = prevAllocation.distribution[position].childCount;
            
            if (value === 'child') {
                newChildCount = quantity;
            }

            const currentCount = newGuestList.filter(guest => guest.type === value).length;
            let remaining = quantity;

            if (isAdding) {
                for (let i = currentCount; i < quantity; i++) {
                    newGuestList.push({ guestid: newGuestList.length + 1, type: value, age: 0 });
                }
            } else {
                newGuestList = newGuestList.filter(guest => {
                    if (guest.type === value && remaining > 0) {
                        remaining--;
                        return true;
                    }
                    return guest.type !== value;
                });
            }
        
            prevAllocation.distribution[position].guests = newGuestList;
            prevAllocation.distribution[position].childCount = newChildCount;
            return {...prevAllocation};
        });
    };

    const handleChildAgeChange = (age:string | number, roomIndex:number, childIndex:number) => {
        setGuestDistribution(prevDistribution => {
            let newDistribution = [...prevDistribution.distribution];
            let newGuestlist = [...newDistribution[roomIndex].guests];
            let childCounter = 0;
    
            for (const guest of newGuestlist) {
                if (guest.type === 'child') {
                    if (childCounter === childIndex) {
                        guest.age = parseInt(`${age}`);
                        break;
                    }
                    childCounter++;
                }
            }
    
            newDistribution[roomIndex].guests = newGuestlist;
            return { ...prevDistribution, distribution: newDistribution };
        });
    };

    const addChildsAge = (roomIndex:number) => {
        let roomPerChildList = [];
        // Asegúrate de que solo estás obteniendo los huéspedes que son niños
        const children = fieldsData?.distribution[roomIndex].guests.filter((guest:any) => guest.type === 'child');
    
        for (let i = 0; i < children.length; i++) {
            const childAge = children[i].age; // Ya sabemos que todos son niños
            roomPerChildList.push(
                <GridAtom lg={3.6} md={3.6} sm={3.6} key={i}>
                    <InputTextAtom 
                        onChangeCallback={(value) => handleChildAgeChange(value, roomIndex, i)}
                        type="number" 
                        defaultValue={childAge ?? 0}
                        placeholder="00"
                    />
                </GridAtom>
            );
        }
        return (
            <>  
                {roomPerChildList.length > 0 && <TitleAtom type="h4">Idade das Crianças</TitleAtom>}
                {roomPerChildList}
            </>
        );
    }

    const roomsCard = () => {
        let rooms = [];
        for (let i = 0; i < roomQuantity; i++) {
            const currentRoom = guestDistribution.distribution[i];
            const adultCount = currentRoom.guests.filter(guest => guest.type === 'adult').length;
            const childCount = currentRoom.guests.filter(guest => guest.type === 'child').length;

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
                    <TitleAtom type="h3"> Quarto {i + 1} </TitleAtom>
                    <GridAtom gap={3}>
                        <AddSubtractControlAtom position={i} label="Adultos" value='adult' setFunction={handleAllocationPerRoom} max={8} min={0} defaultStart={0} resetValue={adultCount}/>
                        <AddSubtractControlAtom position={i} label="Crianças" value='child' setFunction={handleAllocationPerRoom} max={3} min={0} defaultStart={0} resetValue={childCount}/>
                        <GridAtom lg={12} direction="row" gap={1}>
                            {addChildsAge(i)}
                        </GridAtom>
                    </GridAtom>
                </GridAtom>
            );
        }
        return rooms;
    }

    useEffect(() => {
        console.log('useEffect', fieldsData)
        if (fieldsData.distribution && repeatComparator) {
            setGuestDistribution({ distribution: fieldsData.distribution})
            setRoomQuantity(fieldsData.distribution.length)
            propsContext?.setRepeatComparator(false)
            
        }

    }, [repeatComparator])
    
    useEffect(()=>{
        onChangeCallback(guestDistribution.distribution)
    }, [guestDistribution])

    useEffect(()=>{
        if(cleanValue) {
            setGuestDistribution({
                distribution: defaultDistributionData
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
