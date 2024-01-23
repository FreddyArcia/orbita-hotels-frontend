import { GridAtom, TitleAtom, DialogAtom } from "../../../atoms";
import AirPlaneIconAnimation from "../../../../assets/icons/airplaneIconAnimation.svg";
import PlanetIconAnimation from "../../../../assets/icons/planetIconAnimation.svg";
import "./style.css";
import { useContext, useEffect, useState, useMemo } from "react";
import { CheckoutMainContext } from "../../../organisms/checkOut";
import { apiReserveCheckOut } from "../../../../api/apiQuery";
import { useAtom } from "jotai";
import {
  HotelSelectedType,
  hotelSelectedDataAtom,
} from "../../../../store/hotelSelectedAtom";
import { navigateTo } from "../../../../utils";
import { newReserveDataCollectedAtom } from "../../../../store/reserveDataCollected";

const FinalStep = () => {
  const [, setReserveDataCollected] = useAtom(newReserveDataCollectedAtom);

  const [hotelSelectedData] = useAtom<HotelSelectedType>(hotelSelectedDataAtom);
  const propsContext = useContext(CheckoutMainContext);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isErrorResearch, setIsErrorResearch] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const upPrice = useMemo(() => 60, []);

  const handleResearch = async () => {
    console.info("\n[FinalStep handleResearch]", propsContext?.formData!, "\n");

    const newData = propsContext?.formData!;

    setReserveDataCollected(newData);
    localStorage.setItem("reserveDataCollected", JSON.stringify(newData));

    return apiReserveCheckOut(newData);
  };

  const descriptionDialog = () => {
    if (isErrorResearch && errorMessage.length > 0) {
      return (
        <TitleAtom type="span" style={{ fontWeight: 400 }}>
          {errorMessage}
        </TitleAtom>
      );
    }
    return (
      <>
        <TitleAtom type="span" style={{ fontWeight: 400 }}>
          O preço aumentou {upPrice}€ de {hotelSelectedData.hotel.price} € para{" "}
          <span style={{ color: "#5EBBE3" }}>
            {" "}
            {upPrice + hotelSelectedData.hotel.price} €{" "}
          </span>
        </TitleAtom>
        <TitleAtom type="span" style={{ fontWeight: 400 }}>
          Pretende finalizar a reserva?
        </TitleAtom>
      </>
    );
  };

  useEffect(() => {
    if (!isDialogOpen) {
      if (import.meta.env.MODE !== "development") {
        handleResearch()
          .then((result) => {
            if (result.error || result.code == 409) {
              console.error(
                "[FinalStep -> apiReserveCheckOut -> error]",
                result
              );
              setErrorMessage(
                `Name: ${result.error.name} \n` +
                  `\nMessage: ${result.error.message}`
              );
              setIsErrorResearch(true);
            } else {
              console.info(
                "[FinalStep -> apiReserveCheckOut -> result]",
                result
              );

              setIsErrorResearch(false);
            }
            navigateTo("booking/result");
          })
          .catch((err) => {
            console.error("[FinalStep -> handleResearch -> error]", err);
            setErrorMessage(`message:${err.error.message}`);
            setIsDialogOpen(true);
            setIsErrorResearch(true);
          });
      } else {
        const newData = propsContext?.formData!;

        setReserveDataCollected(newData);
        localStorage.setItem("reserveDataCollected", JSON.stringify(newData));

        setTimeout(() => {
          setIsDialogOpen(true);
        }, 1000);
      }
    }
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
        title={isErrorResearch ? "Erro de pesquisa" : "Atenção!"}
        description={descriptionDialog()}
        isErrosDialog={isErrorResearch}
        isDialogOpen={isDialogOpen}
        setIsDialogOpen={setIsDialogOpen}
      />
    </GridAtom>
  );
};

export default FinalStep;
