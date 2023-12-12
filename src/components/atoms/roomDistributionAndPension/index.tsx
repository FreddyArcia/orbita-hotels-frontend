import GridAtom from "../grid"
import coffeeCupIcon from '../../../assets/icons/coffeeCupIcon.svg'
import bedIcon from '../../../assets/icons/bedIcon.svg'
import PersonIcon from '@mui/icons-material/Person';
import IconTextAtom from "../iconText"
import './style.css'
import TitleAtom from "../title";

type RoomDistribution = {
    data?: Array<any>
    showResume?: boolean,
}

const RoomDistributionAndPensionAtom = ({
    data,
    showResume, 
}:RoomDistribution) => {
    const renderRoomDistribution = () => {
        if(data) {

            return <TitleAtom type="h1">Tengo data</TitleAtom>
        } else {
            return (
                <GridAtom direction="row" gap={2}>
                <GridAtom nameClass="columnRoomDistribution">
                    <IconTextAtom icon={bedIcon} label='Doble Room' bold={true}/>
                    <GridAtom style={{padding:'4px 0 0 26px'}} gap={0.3}>
                        <span>2 Adultos</span>
                        <span>2 Crianças</span>
                    </GridAtom>
                </GridAtom>
                <GridAtom nameClass="columnRoomDistribution">
                    <IconTextAtom icon={bedIcon} label='Premiun com vista' bold={true}/>
                    <GridAtom style={{padding:'4px 0 0 26px'}}>
                        <span>1 Adultos</span>
                    </GridAtom>
                </GridAtom>

                <GridAtom nameClass="columnRoomDistribution">
                    <IconTextAtom icon={bedIcon} label='Twin Room' bold={true}/>
                    <GridAtom style={{padding:'4px 0 0 26px'}}>
                        <span>1 Adultos</span>
                    </GridAtom>
                </GridAtom>
            </GridAtom>
            )
        }
        
    }
    return (
        <GridAtom gap={2}>
            <IconTextAtom icon={coffeeCupIcon} label='Pequeno-almoço'/>
            {showResume && <IconTextAtom icon={PersonIcon} label='3 quartos, 4  adultos, 2 crianças'/>}
            {renderRoomDistribution()}
        </GridAtom>
    )
}

export default RoomDistributionAndPensionAtom