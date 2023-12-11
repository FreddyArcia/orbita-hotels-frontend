import GridAtom from "../grid"
import coffeeCupIcon from '../../../assets/icons/coffeeCupIcon.svg'
import bedIcon from '../../../assets/icons/bedIcon.svg'
import IconTextAtom from "../iconText"
import './style.css'

const RoomDistributionAndPensionAtom = () => {
    return (
        <GridAtom gap={2}>
            <IconTextAtom icon={coffeeCupIcon} label='Pequeno-almoço'/>
            <GridAtom direction="row" gap={2}>
                <GridAtom nameClass="columnRoomDistribution">
                    <IconTextAtom icon={bedIcon} label='Nome do Quarto' bold={true}/>
                    <GridAtom style={{padding:'4px 0 0 22px'}} gap={.5}>
                        <span>2 Adultos</span>
                        <span>2 Crianças</span>
                    </GridAtom>
                </GridAtom>
                <GridAtom nameClass="columnRoomDistribution">
                    <IconTextAtom icon={bedIcon} label='Nome do Quarto' bold={true}/>
                    <GridAtom style={{padding:'4px 0 0 22px'}}>
                        <span>1 Adultos</span>
                    </GridAtom>
                </GridAtom>

                <GridAtom nameClass="columnRoomDistribution">
                    <IconTextAtom icon={bedIcon} label='Nome do Quarto' bold={true}/>
                    <GridAtom style={{padding:'4px 0 0 22px'}}>
                        <span>1 Adultos</span>
                    </GridAtom>
                </GridAtom>
            </GridAtom>
        </GridAtom>
    )
}

export default RoomDistributionAndPensionAtom