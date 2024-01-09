import { GridAtom, TitleAtom, DialogAtom } from "../../../atoms";
import AirPlaneIconAnimation from "../../../../assets/icons/airplaneIconAnimation.svg";
import PlanetIconAnimation from "../../../../assets/icons/planetIconAnimation.svg";
import "./style.css";
import { useEffect, useState } from "react";

const FinalStep = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  useEffect(() => {
    !isDialogOpen &&
      setTimeout(() => {
        setIsDialogOpen(true);
      }, 3000);
  }, [isDialogOpen]);

  return (
    <GridAtom nameClass="finalStep" gap={12}>
      <GridAtom nameClass="animatedIconContainer">
        <span className="airPlaneIconAnimation">
          <img
            src={AirPlaneIconAnimation}
            alt="icono de avión para animación"
          />
        </span>
        <span className="planetIconAnimation">
          <img
            src={PlanetIconAnimation}
            alt="icono de planeta para animación"
          />
        </span>
      </GridAtom>
      <TitleAtom type="h1" style={{ color: "#5EBBE3" }}>
        Planeando a próxima aventura...
      </TitleAtom>
      <DialogAtom
        isDialogOpen={isDialogOpen}
        setIsDialogOpen={setIsDialogOpen}
      />
    </GridAtom>
  );
};

export default FinalStep;
