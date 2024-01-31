import { GridAtom, TitleAtom, DialogAtom } from "../../../atoms";
import "./style.css";
import { useContext, useEffect, useState } from "react";
import { CheckoutMainContext } from "../../../organisms/checkOut";
import { apiReserveCheckOut } from "../../../../api/apiQuery";
import { useAtom } from "jotai";
import {
  HotelSelectedType,
  hotelSelectedDataAtom,
} from "../../../../store/hotelSelectedAtom";
import { navigateTo } from "../../../../utils";
import { newReserveDataCollectedAtom } from "../../../../store/reserveDataCollected";
import { LoadingAnimation } from "./render/loagingAnimation";
import { dialogContent } from "./hooks";

const FinalStep = () => {
  const [, setReserveDataCollected] = useAtom(newReserveDataCollectedAtom);

  const [hotelSelectedData] = useAtom<HotelSelectedType>(hotelSelectedDataAtom);
  const actualPrice = hotelSelectedData.hotel.price;

  const propsContext = useContext(CheckoutMainContext);

  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const [isErrorResearch, setIsErrorResearch] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [newPrice, setNewPrice] = useState(0);

  const handleResearch = async () => {
    console.info("\n[FinalStep handleResearch]", propsContext?.formData!, "\n");

    const newData = propsContext?.formData!;

    setReserveDataCollected(newData);
    localStorage.setItem("reserveDataCollected", JSON.stringify(newData));

    return apiReserveCheckOut(newData);
  };

  useEffect(() => {
    if (!isDialogOpen) {
      if (import.meta.env.MODE !== "development") {
        handleResearch()
          .then((result) => {
            if (
              result.message.status_code == 400 ||
              result.status_code != 200
            ) {
              setErrorMessage(
                `Name: ${result.error.name} \n` +
                  `\n | \n Message: ${result.message.detail}`
              );
              setIsErrorResearch(true);
              setIsDialogOpen(true);
              console.error(
                "[FinalStep -> then -> 400]",
                result
              );
            } else if (result.message.status_code == 409) {
              setNewPrice(result.message.detail.new_price);
              setIsDialogOpen(true);
              console.log(
                "[FinalStep -> then -> 409]",
                result
              );
            } else {
              setIsErrorResearch(false);
              console.info(
                "[FinalStep -> then -> result]",
                result
              );
              navigateTo("booking/result");
            }
          })
          .catch((err) => {
            setErrorMessage(`message:${err.error.message}`);
            setIsErrorResearch(true);
            setIsDialogOpen(true);
            console.error("[FinalStep -> apiReserveCheckOut -> error]", err);
          });
      } else {
        const newData = propsContext?.formData!;
        setReserveDataCollected(newData);
        localStorage.setItem("reserveDataCollected", JSON.stringify(newData));

        setTimeout(() => {
          navigateTo("booking/result");
        }, 1000);
      }
    }
  }, [isDialogOpen]);

  return (
    <GridAtom nameClass="finalStep" gap={12}>
      <LoadingAnimation />
      <TitleAtom type="h1" style={{ color: "#5EBBE3" }}>
        Planeando a próxima aventura...
      </TitleAtom>
      <DialogAtom
        title={isErrorResearch ? "Erro de pesquisa" : "Atenção!"}
        description={dialogContent(newPrice, actualPrice, isErrorResearch, errorMessage)}
        isErrosDialog={isErrorResearch}
        isDialogOpen={isDialogOpen}
        setIsDialogOpen={setIsDialogOpen}
      />
    </GridAtom>
  );
};

export default FinalStep;