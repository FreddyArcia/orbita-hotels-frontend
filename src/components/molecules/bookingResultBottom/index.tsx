import GridAtom from "../../atoms/grid"
import HotelOperatorAndStarsAtom from "../../atoms/hotelOperatorAndStars"
import IconTextAtom from "../../atoms/iconText"
import pingIcon from "../../../assets/icons/pingIcon.svg";
import './style.css'

const ResultBottomMolecule = () => {
    return (
        <GridAtom nameClass="resultBottomMolecule">
            <GridAtom gap={1}>
                <HotelOperatorAndStarsAtom useTag={true} starsCuantity={4}/>
                <IconTextAtom
                    icon={pingIcon}
                    label="Calle Juanelo, 24, Centro, 28012 Madrid, Spain"
                />
            </GridAtom>
            <GridAtom>
                
            </GridAtom>
            <GridAtom>
                
            </GridAtom>
        </GridAtom>
    )
}

export default ResultBottomMolecule