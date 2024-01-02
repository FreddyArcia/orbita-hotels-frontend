import GridAtom from "../../../atoms/grid"
import TitleAtom from "../../../atoms/title"
import AddSubtractControlAtom from "../../../atoms/addSubtractControl"
import useAllocationInfo from "./useAllocationInfo"

export type AllocationInfoModuleType = {
    onChangeCallback: (distribution: Array<any>) => void | undefined;
    cleanValue: boolean;
    
}

const AllocationInfoModule = ({
    onChangeCallback,
    cleanValue,
}:AllocationInfoModuleType) => {
    const {
        roomsCard,
        handleRoom,
      } = useAllocationInfo({onChangeCallback, cleanValue});
    
    return (
        <GridAtom gap={3}>
            <GridAtom xs={12} style={{margin: '0 0 10px'}}>
                <TitleAtom type="h2">
                    Informação do Hóspede
                </TitleAtom>
            </GridAtom>
            <GridAtom direction="row" gap={3}>
                <AddSubtractControlAtom position={1} label="Quartos" value="rooms" setFunction={handleRoom} max={3} min={1} defaultStart={1}  />
                <GridAtom direction="row" lg={12} gap={2}>
                    {roomsCard()}
                </GridAtom>
            </GridAtom>
        </GridAtom>
    )
}

export default AllocationInfoModule;
