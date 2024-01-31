import { lowPrice, upPrice } from ".";
import { TitleAtom } from "../../../../atoms";

export const dialogContent = (newPrice: number, actualPrice: number, isError: boolean, errorMessage: string) => {
    if (isError) {
      return (
        <TitleAtom type="span" style={{ fontWeight: 400 }}>
          {errorMessage}
        </TitleAtom>
      );
    }

    return (
      <>
        {newPrice > actualPrice
          ? upPrice(newPrice, actualPrice)
          : lowPrice(newPrice, actualPrice)}
        <TitleAtom type="span" style={{ fontWeight: 400, display: "block" }}>
          Pretende finalizar a reserva?
        </TitleAtom>
      </>
    );
  };