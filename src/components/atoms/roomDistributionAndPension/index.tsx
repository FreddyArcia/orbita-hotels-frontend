import GridAtom from "../grid";
import coffeeCupIcon from "../../../assets/icons/coffeeCupIcon.svg";
import bedIcon from "../../../assets/icons/bedIcon.svg";
import PersonIcon from "@mui/icons-material/Person";
import IconTextAtom from "../iconText";
import "./style.css";
import TitleAtom from "../title";
import DividingLine from "../dividingLine";

type RoomDistribution = {
  data?: Array<any>;
  showResume?: boolean;
  nameClass?: string;
  styleType?: number;
};

type StyleType = {
  nameClass?: string;
  data?: any;
}


const StyleOne = ({nameClass, data}:StyleType) => {
  console.log('[StyleOne]', data)
  return (
    <GridAtom direction="row" gap={2} nameClass={nameClass}>
          <GridAtom nameClass="columnRoomDistribution">
            <IconTextAtom icon={bedIcon} label="Doble Room" bold={true} />
            <GridAtom style={{ padding: "4px 0 0 26px" }} gap={0.3}>
              <span>2 Adultos</span>
              <span>2 Crianças</span>
            </GridAtom>
          </GridAtom>
          <GridAtom nameClass="columnRoomDistribution">
            <IconTextAtom
              icon={bedIcon}
              label="Premiun com vista"
              bold={true}
            />
            <GridAtom style={{ padding: "4px 0 0 26px" }}>
              <span>1 Adultos</span>
            </GridAtom>
          </GridAtom>

          <GridAtom nameClass="columnRoomDistribution">
            <IconTextAtom icon={bedIcon} label="Twin Room" bold={true} />
            <GridAtom style={{ padding: "4px 0 0 26px" }}>
              <span>1 Adultos</span>
            </GridAtom>
          </GridAtom>
        </GridAtom>
  )
}

const StyleTow = ({nameClass, data}:StyleType) => {
  console.log('[StyleTow]', data)
  return (
    <GridAtom direction="row" gap={2} nameClass={`styleTow ${nameClass}`}>
          <GridAtom nameClass="columnRoomDistribution" gap={1}>
            <TitleAtom type="h3">
              Nome do Quarto
            </TitleAtom>
            <GridAtom gap={0.3}>
              <span>2 Adultos</span>
              <span>2 Crianças</span>
            </GridAtom>
          </GridAtom>
          <DividingLine />
          <GridAtom nameClass="columnRoomDistribution" gap={1}>
            <TitleAtom type="h3">
              Nome do Quarto
            </TitleAtom>
            <GridAtom>
              <span>1 Adultos</span>
            </GridAtom>
          </GridAtom>
          <DividingLine />
          <GridAtom nameClass="columnRoomDistribution" gap={1}>
            <TitleAtom type="h3">
              Nome do Quarto
            </TitleAtom>
            <GridAtom>
              <span>1 Adultos</span>
            </GridAtom>
          </GridAtom>
        </GridAtom>
  )
}

const RoomDistributionAndPensionAtom = ({
  data,
  showResume,
  nameClass,
  styleType,
}: RoomDistribution) => {

  const renderRoomDistribution = (styleType:number) => {
    if (styleType && styleType === 2){
      return <StyleTow nameClass={nameClass} data={data}/>;
    } else {
      return <StyleOne nameClass={nameClass} data={data}/>;
    }
  };

  return (
    <GridAtom gap={2}>
      {styleType != 2 && <IconTextAtom icon={coffeeCupIcon} label="Pequeno-almoço" />}
      {showResume && (
        <IconTextAtom
          icon={PersonIcon}
          label="3 quartos, 4  adultos, 2 crianças"
        />
      )}
      {renderRoomDistribution(styleType!)}
    </GridAtom>
  );
};

export default RoomDistributionAndPensionAtom;
