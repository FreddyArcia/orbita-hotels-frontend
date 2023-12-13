import TitleAtom from "../../atoms/title";
import HotelOperatorAndStarsAtom from "../../atoms/hotelOperatorAndStars";
import DividingLineAtom from "../../atoms/dividingLine";
import IconTextAtom from "../../atoms/iconText";
import GridAtom from "../../atoms/grid";
import pingIcon from "../../../assets/icons/pingIcon.svg";
import calendarIconV2 from "../../../assets/icons/calendarIconV2.svg";
import "./style.css";
import RoomDistributionAndPensionAtom from "../../atoms/roomDistributionAndPension";

const CheckOutSideBarMolecule = () => {
  return (
    <GridAtom nameClass="checkOutSideBarMolecule">
      <GridAtom gap={4}>
        <TitleAtom type={"h2"}>Informações de Alojamente</TitleAtom>
        <GridAtom gap={2}>
          {/* <img src={testLogo} alt="Test Img" className="imgSideBarMolecule"/> */}
          <HotelOperatorAndStarsAtom
            useTag={true}
            tagLabel="Nome do operador"
            starsCuantity={7}
            title="Nome do Hotel"
          />
          <IconTextAtom
            icon={pingIcon}
            label="Calle Juanelo, 24, Centro, 28012 Madrid, Spain"
          />
        </GridAtom>
        <DividingLineAtom orientation="h" />
        <GridAtom gap={2}>
          <TitleAtom type={"h2"}>Informações de Reserva</TitleAtom>
          <IconTextAtom
            icon={calendarIconV2}
            label="09/09/2023 - 13/09/2023  (4 Noites)"
          />
          <span className="cancelamentoDate">Cancelamento até 05/01/2023</span>
          <RoomDistributionAndPensionAtom nameClass='noDestributionHVLess' showResume={true} />
        </GridAtom>
        <DividingLineAtom orientation="h" />
        <GridAtom gap={2}>
          <TitleAtom type={"h2"}>Resumo de Preço</TitleAtom>
          <GridAtom direction="row" alignItems="center">
            <GridAtom xs={6}>
              <TitleAtom type="h1">Total</TitleAtom>
              <TitleAtom type="span" style={{ color: "#78858C", fontSize: 16 }}>
                IVA incluido
              </TitleAtom>
            </GridAtom>
            <GridAtom
              xs={6}
              alignItems="flex-end"
              style={{ textAlign: "right" }}
            >
              <TitleAtom type="h1">4139.61 €</TitleAtom>
            </GridAtom>
          </GridAtom>
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};

export default CheckOutSideBarMolecule;
