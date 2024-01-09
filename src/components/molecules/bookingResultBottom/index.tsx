import {
  GridAtom,
  HotelOperatorAndStarsAtom,
  IconTextAtom,
  RoomDistributionAndPensionAtom,
  TitleAtom,
  DividingLineAtom,
} from "../../atoms";
import pingIcon from "../../../assets/icons/pingIcon.svg";
import calendarIconV2 from "../../../assets/icons/calendarIconV2.svg";
import "./style.css";

const ResultBottomMolecule = () => {
  return (
    <GridAtom direction="row" nameClass="resultBottomMolecule">
      <GridAtom nameClass="boxOne" gap={1}>
        <HotelOperatorAndStarsAtom useTag={true} starsCuantity={4} />
        <IconTextAtom
          icon={pingIcon}
          label="Calle Juanelo, 24, Centro, 28012 Madrid, Spain"
        />
      </GridAtom>

      <DividingLineAtom className="noMobile" />

      <GridAtom nameClass="boxTwo" gap={1}>
        <IconTextAtom
          icon={calendarIconV2}
          label="09/09/2023 - 13/09/2023  (4 Noites)"
        />
        <span className="cancelamentoDate">Cancelamento até 05/01/2023</span>
        <RoomDistributionAndPensionAtom
          nameClass="noDestributionHVLess"
          showResume={true}
        />
      </GridAtom>

      <DividingLineAtom className="noTablet" />

      <GridAtom nameClass="boxThree">
        <GridAtom direction="row" alignItems="flex-start">
          <GridAtom xs={6}>
            <TitleAtom type="h2">Total</TitleAtom>
            <TitleAtom type="span" style={{ color: "#78858C", fontSize: 12 }}>
              IVA incluido
            </TitleAtom>
          </GridAtom>
          <GridAtom
            xs={6}
            alignItems="flex-end"
            style={{
              textAlign: "right",
              marginTop: "3px",
              fontStyle: "italic",
            }}
          >
            <TitleAtom type="h3" style={{ color: "#171F23" }}>
              4139.61 €
            </TitleAtom>
          </GridAtom>
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};

export default ResultBottomMolecule;
