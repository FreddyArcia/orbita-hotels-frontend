import GridAtom from "../grid";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import WatchLaterRoundedIcon from '@mui/icons-material/WatchLaterRounded';
import mbMultibancoLogo from '../../../assets/icons/mbMultibancoLogo.svg'
import mcWayLogo from '../../../assets/icons/mbWayLogo.svg'
import "./style.css";

type PaymentMethodsTagsAtomType = {
    radioSelected: string,
    setSadioSelected: any
}

export const PaymentMethodsTagsAtom = ({
    radioSelected,
    setSadioSelected
}:PaymentMethodsTagsAtomType) => {

  const handleChande = (e: any) => {
    setSadioSelected(e.target.value  as string);
  };
  return (
    <GridAtom
      nameClass="paymentMethodsTagsAtom"
      direction="row"
      justifyContent="space-between"
    >
      <GridAtom nameClass="itemPayment" style={{ flex: "none", width: "auto" }}>
        <input
          className="inputRadio"
          onChange={(e) => {
            handleChande(e);
          }}
          id="creditCard"
          type="radio"
          value={'creditCard'}
          name="PaymentMethodField"
          checked={radioSelected == 'creditCard'}
        />
        <label className="labelPayment" htmlFor="creditCard">
          <CreditCardIcon className="iconPayment"/>
          <span>Cartão</span>
        </label>
      </GridAtom>
      <GridAtom nameClass="itemPayment" style={{ flex: "none", width: "auto" }}>
        <input
          className="inputRadio"
          onChange={(e) => {
            handleChande(e);
          }}
          id="multiBanco"
          type="radio"
          value={'multiBanco'}
          name="PaymentMethodField"
        />
        <label className="labelPayment" htmlFor="multiBanco">
          <img src={mbMultibancoLogo} alt="MB Multibanco Logo" />
        </label>
      </GridAtom>
      <GridAtom nameClass="itemPayment" style={{ flex: "none", width: "auto" }}>
        <input
          className="inputRadio"
          onChange={(e) => {
            handleChande(e);
          }}
          id="bankTransfer"
          type="radio"
          value={'bankTransfer'}
          name="PaymentMethodField"
        />
        <label className="labelPayment" htmlFor="bankTransfer">
          <AccountBalanceIcon className="iconPayment"/>
          <span>Transferência Bancária</span>
        </label>
      </GridAtom>
      <GridAtom nameClass="itemPayment" style={{ flex: "none", width: "auto" }}>
        <input
          className="inputRadio"
          onChange={(e) => {
            handleChande(e);
          }}
          id="mbWay"
          type="radio"
          value={'mbWay'}
          name="PaymentMethodField"
        />
        <label className="labelPayment" htmlFor="mbWay">
          <img src={mcWayLogo} alt="MB Multibanco Logo" />
        </label>
      </GridAtom>
      <GridAtom nameClass="itemPayment" style={{ flex: "none", width: "auto" }}>
        <input
          className="inputRadio"
          onChange={(e) => {
            handleChande(e);
          }}
          id="payLater"
          type="radio"
          value={'payLater'}
          name="PaymentMethodField"
        />
        <label className="labelPayment" htmlFor="payLater">
          <WatchLaterRoundedIcon className="iconPayment"/>
          <span>Pagar Mais Tarde</span>
        </label>
      </GridAtom>
    </GridAtom>
  );
};
