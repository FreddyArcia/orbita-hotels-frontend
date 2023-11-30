import { useEffect, useState } from "react"
import GridAtom from "../../../atoms/grid"
import TitleAtom from "../../../atoms/title"
import AddSubtractControlAtom from "../../../atoms/addSubtractControl"

type AllocationInfoModuleType = {
    onChangeCallback: (distribution: Array<any>) => void | undefined;
}

const AllocationInfoModule = ({
    onChangeCallback
}:AllocationInfoModuleType) => {

    const [guestDistribution, setGuestDistribution] = useState(
        {
            distribution: [{
                room: 1,
                guestlist: [{
                    guestid: 1, 
                    type: 'Adultos', 
                    age: 0
                }]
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
                        guestlist: [{ guestid: 1, type: 'Adultos', age: 0 }]
                    });
                }
            }
    
            return { ...prevDistribution, distribution: newDistribution };
        });
    }
    
    const handleAllocationPerRoom = (data:any) => {
        const {label, quantity, position, isAdding} = data
    
        setGuestDistribution(prevAllocation => {
            let newGuestList = [...prevAllocation.distribution[position].guestlist];
    
            if (isAdding) {
                newGuestList.push({ guestid: quantity, type: label, age: 0 });
            } else {
                const guestIndex = newGuestList.map(guest => guest.type).lastIndexOf(label);
                if (guestIndex > -1) {
                    newGuestList.splice(guestIndex, 1);
                }
            }
    
            prevAllocation.distribution[position].guestlist = newGuestList;
            return {...prevAllocation};
        });
    };
    
    const roomsCard = () => {
        let rooms = [];
        for (let i = 0; i < roomQuantity; i++) {
            rooms.push(
                <GridAtom gap={4} p={3} key={i} md={3} sm={4} style={
                    {
                        background: '#fff',
                        borderRadius: '12px',
                        border: '1px solid #A3ABB0',
                        minWidth: 248,
                        maxWidth: 248
                    }
                }>
                    <TitleAtom type="h3">
                            Quarto {i + 1}
                    </TitleAtom>
                    <GridAtom gap={3}>
                        <AddSubtractControlAtom position={i} label="Adultos" setFunction={handleAllocationPerRoom} max={8} min={0} defaultStart={1} />
                        <AddSubtractControlAtom position={i} label="Crianças" setFunction={handleAllocationPerRoom} max={3} min={0} defaultStart={0} />
                    </GridAtom>
                </GridAtom>
            );
        }
        return rooms;
    }

    useEffect(()=>{
        onChangeCallback(guestDistribution.distribution)
    }, [guestDistribution])

    return (
        <GridAtom>
            <GridAtom xs={12} p={1} style={{margin: '0 0 10px'}}>
                <TitleAtom type="h2">
                    Informação do Hóspede
                </TitleAtom>
            </GridAtom>
            <GridAtom direction="row" p={1} gap={3}>
                <AddSubtractControlAtom position={1} label="Quartos" setFunction={handleRoom} max={3} min={1} defaultStart={1}  />
                <GridAtom direction="row" lg={12} gap={2}>
                    {roomsCard()}
                </GridAtom>
            </GridAtom>
        </GridAtom>
    )
}

export default AllocationInfoModule;
