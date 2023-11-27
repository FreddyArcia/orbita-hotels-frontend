import { useState } from "react"
import GridAtom from "../../../atoms/grid"
import TitleAtom from "../../../atoms/title"
import AddSubtractControlAtom from "../../../atoms/addSubtractControl"

const AllocationInfoModule = () => {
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
            // Crear una nueva distribución con la cantidad correcta de cuartos
            const newDistribution = prevDistribution.distribution.slice(0, newRoomCount);
            // Asegurar que cada cuarto tenga al menos un adulto (como en tu estructura actual)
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
            // Crear una copia de la distribución actual
            const newDistribution = [...prevDistribution.distribution];
            const guestType = label === 'Adultos' ? 'adult' : 'child';
    
            // Asegurar que el cuarto existe en la distribución
            if (!newDistribution[id - 1]) {
                newDistribution[id - 1] = { room: id, guestlist: [] };
            }
    
            // Actualizar la lista de huéspedes en el cuarto específico
            const guestlist = newDistribution[id - 1].guestlist.filter(g => g.type !== guestType);
            for (let i = 0; i < quantity; i++) {
                guestlist.push({ guestid: i + 1, type: guestType, age: 0 }); // Asume edad 0 por defecto
            }
    
            newDistribution[id - 1].guestlist = guestlist;
            return { ...prevDistribution, distribution: newDistribution };
        });
        console.log('handleAllocationPerRoom', distribution)
    }

    const roomsCard = () => {
        let rooms = [];
        for (let i = 0; i < room; i++) {
            rooms.push(
                <GridAtom key={i} lg={3} style={
                    {
                        background: '#fff',
                        borderRadius: '12px',
                        border: '1px solid #A3ABB0',
                        padding: 24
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
            <GridAtom xs={12} p={1}>
                <TitleAtom type="h2">
                    Informação do Hóspede
                </TitleAtom>
            </GridAtom>
            <GridAtom direction="row">
                <AddSubtractControlAtom position={1} label="Quartos" setFunction={handleRoom} max={3} min={1} defaultStart={1} />
                <GridAtom direction="row" p={1} lg={12}>
                    {roomsCard()}
                </GridAtom>
            </GridAtom>
        </GridAtom>
    )
}

export default AllocationInfoModule;
