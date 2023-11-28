import { useState } from "react"
import GridAtom from "../../../atoms/grid"
import TitleAtom from "../../../atoms/title"
import AddSubtractControlAtom from "../../../atoms/addSubtractControl"

type AllocationInfoModuleType = {
    onChangeCallback: (distribution: Array<any>) => void | undefined;
}

const AllocationInfoModule = ({
    onChangeCallback
}:AllocationInfoModuleType) => {
    const [guestIdCounter, setGuestIdCounter] = useState(1);
    const [distribution, setDistribution] = useState(
        {
            distribution: [{
                room: 1,
                guestlist: [{
                    guestid: 1, 
                    type: 'adult', 
                    age: 0
                }]
            }]
        }
    )
    const [room, setRoom] = useState(1);

    const handleRoom = (data:any) => {

        const newRoomCount = data.quantity;

        setRoom(newRoomCount);
    
        setDistribution(prevDistribution => {

            const newDistribution = prevDistribution.distribution.slice(0, newRoomCount);

            while (newDistribution.length < newRoomCount) {
                newDistribution.push({
                    room: newDistribution.length + 1,
                    guestlist: [{ guestid: 1, type: 'adult', age: 0 }]
                });
            }

            return { ...prevDistribution, distribution: newDistribution };

        });

        console.log('handleRoom', distribution)

    }

    const handleAllocationPerRoom = (data:any) => {
        const { id, quantity, label } = data;
        setDistribution(prevDistribution => {

            const newDistribution = [...prevDistribution.distribution];
            const guestType = label === 'Adultos' ? 'adult' : 'child';

            if (!newDistribution[id - 1]) {
                newDistribution[id - 1] = { room: id, guestlist: [] };
            }

            const guestlist = newDistribution[id - 1].guestlist.filter(g => g.type !== guestType);

            for (let i = 0; i < quantity; i++) {
                guestlist.push({ guestid: guestIdCounter, type: guestType, age: 0 });
                setGuestIdCounter(guestIdCounter + 1);
            }

            newDistribution[id - 1].guestlist = guestlist;
            return { ...prevDistribution, distribution: newDistribution };

        });
        onChangeCallback(distribution.distribution)
        console.log('handleAllocationPerRoom', distribution)
    }

    const roomsCard = () => {
        let rooms = [];
        for (let i = 0; i < room; i++) {
            rooms.push(
                <GridAtom key={i} md={3} sm={4} style={
                    {
                        background: '#fff',
                        borderRadius: '12px',
                        border: '1px solid #A3ABB0',
                        padding: 24,
                        minWidth: 200,
                        maxWidth: 200
                    }
                }>
                    <TitleAtom type="h2">
                            Quarto {i + 1}
                    </TitleAtom>
                    <AddSubtractControlAtom position={i} label="Adultos" setFunction={handleAllocationPerRoom} max={8} min={0} defaultStart={1} />
                    <AddSubtractControlAtom position={i} label="Crianças" setFunction={handleAllocationPerRoom} max={3} min={0} defaultStart={0} />
                </GridAtom>
            );
        }
        return rooms;
    }

    return (
        <GridAtom>
            <GridAtom xs={12} p={1} style={{margin: '0 0 10px'}}>
                <TitleAtom type="h2">
                    Informação do Hóspede
                </TitleAtom>
            </GridAtom>
            <GridAtom direction="row" p={1}>
                <AddSubtractControlAtom position={1} label="Quartos" setFunction={handleRoom} max={3} min={1} defaultStart={1}  />
                <GridAtom direction="row" lg={12}>
                    {roomsCard()}
                </GridAtom>
            </GridAtom>
        </GridAtom>
    )
}

export default AllocationInfoModule;
