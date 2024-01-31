import { TitleAtom } from "../../../../atoms"

export const lowPrice = (newPrice: number, oldPrice: number) => {
    return (
      <TitleAtom type="span" style={{ fontWeight: 400, display: 'block'}}>
        O preço diminuiu {oldPrice - newPrice}€ de {oldPrice} € para{" "}
        <span style={{ color: "#5EBBE3" }}>
          {newPrice}€ 
        </span>
      </TitleAtom>
    )
  }