import GridAtom from "../grid"
import TagAtom from "../tag"
import TitleAtom from "../title"
import StarRoundedIcon from '@mui/icons-material/StarRounded';

const HotelOperatorAndStarsAtom = () => {
    return (
        <GridAtom gap={1}>
            <TagAtom> 
                Operadora
            </TagAtom>
            <GridAtom direction="row" alignItems="center" gap={1}>
                <GridAtom style={{flex: 'none', width: 'auto'}}>
                    <TitleAtom type="h3">Nome do Hotel</TitleAtom>
                </GridAtom>
                <GridAtom direction="row" lg={6} md={6} sm={6} xs={6} justifyContent="flex-start">
                    <StarRoundedIcon style={{color: '#E8C467'}}/>
                    <StarRoundedIcon style={{color: '#E8C467'}}/>
                    <StarRoundedIcon style={{color: '#E8C467'}}/>
                    <StarRoundedIcon style={{color: '#E8C467'}}/>
                    <StarRoundedIcon style={{color: '#cbd5db'}}/>
                </GridAtom>
            </GridAtom>
        </GridAtom>
    )
}
export default HotelOperatorAndStarsAtom