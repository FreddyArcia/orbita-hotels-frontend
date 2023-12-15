import GridAtom from "../../../atoms/grid"
import AirPlaneIconAnimation from '../../../../assets/icons/airplaneIconAnimation.svg'
import PlanetIconAnimation from '../../../../assets/icons/planetIconAnimation.svg'

const FinalStep = () => {
    return (
        <GridAtom nameClass="finalStep">
            <GridAtom nameClass="cont">
                <span>
                    <span>
                        <img src={AirPlaneIconAnimation} alt="icono de avión para animación" />
                    </span>
                    <span>
                        <img src={PlanetIconAnimation} alt="icono de avión para animación" />
                    </span>
                </span>
            </GridAtom>
        </GridAtom>
    )
}

export default FinalStep