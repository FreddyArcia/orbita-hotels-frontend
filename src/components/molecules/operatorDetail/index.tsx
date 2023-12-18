import GridAtom from "../../atoms/grid";
import HotelOperatorAndStarsAtom from "../../atoms/hotelOperatorAndStars";
import TestImag from "../../../assets/testResources/testImg.webp";
import IconTextAtom from "../../atoms/iconText";
import calendarIconV2 from "../../../assets/icons/calendarIconV2.svg";
import pingIcon from "../../../assets/icons/pingIcon.svg";
import coffeeCupIcon from "../../../assets/icons/coffeeCupIcon.svg";
import { Box, Tab, Tabs } from "@mui/material";
import { useState } from "react";
import PreviewRoomDistMolecule from "../previewRoomDistribution";
import ParagraphAtom from "../../atoms/paragraph";
import TitleAtom from "../../atoms/title";
import DividingLineAtom from "../../atoms/dividingLine";
import ButtonAtom from "../../atoms/button";
import { navigateTo } from "../../../utils";
import "./style.css";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function CustomTabPanel(props: Readonly<TabPanelProps>) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <GridAtom p={2} nameClass="customTabPanel">
          {children}
        </GridAtom>
      )}
    </div>
  );
}
function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

const OperatorDetailMolecule = () => {
  const [editRooms, setEditRooms] = useState(false);

  const [value, setValue] = useState(0);

  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };
  return (
    <GridAtom direction="row" nameClass="operatorDetailMolecule">
      <GridAtom nameClass="leftBox" direction="row" gap={3}>
        <GridAtom lg={2.8} md={2.7} sm={12} nameClass="referenceImage">
          <img src={TestImag} alt="Test Img" />
        </GridAtom>
        <GridAtom lg={6} md={5} sm={7} gap={2} nameClass="dataContainer">
          <HotelOperatorAndStarsAtom
            useTag={true}
            tagLabel="Nome do Operador"
            starsCuantity={8}
          />
          <IconTextAtom
            icon={pingIcon}
            label="Calle Juanelo, 24, Centro, 28012 Madrid, Spain"
          />
          <IconTextAtom
            icon={calendarIconV2}
            label="09/09/2023 - 13/09/2023  (4 Noites)"
          />
          <span className="cancelamentoDate">Cancelamento até 05/01/2023</span>
          <IconTextAtom icon={coffeeCupIcon} label="Pequeno-almoço" />
        </GridAtom>
        <GridAtom>
          <Box sx={{ width: "100%" }}>
            <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
              <Tabs
                value={value}
                onChange={handleChange}
                aria-label="basic tabs example"
                className="ODMTabs"
              >
                <Tab label="Quartos" {...a11yProps(0)} />
                <Tab label="Descrição" {...a11yProps(1)} />
              </Tabs>
            </Box>

            <CustomTabPanel value={value} index={0}>
              <PreviewRoomDistMolecule
                editRooms={editRooms}
                setEditRooms={setEditRooms}
              />
            </CustomTabPanel>

            <CustomTabPanel value={value} index={1}>
              <ParagraphAtom>
                Localização - O moderno hotel urbano situa-se em frente ao
                estádio Charlety perto do centro de congressos. Até ao centro de
                Paris são apenas 20 minutos por meio de comboios urbanos (RER) e
                os transportes públicos encontram-se a 500 metros. Até ao
                aeroporto de Orly são cerca de 8 km.. Instalações - Este hotel
                foi criado em 1978. Os hóspedes podem descontrair
                confortavelmente num dos 277 quartos. As comodidades incluem um
                restaurante, uma sala de refeições, um bar e uma sala de
                conferências. Os hóspedes que viajem de automóvel poderão
                deixá-lo na garagem (mediante taxa extra) ou no parque de
                estacionamento.. Habitações - Nos quartos há ar condicionado e
                uma casa de banho. Haverá também um cofre. Para umas férias
                muito confortáveis haverá também ao dispor acesso à Internet, um
                telefone e uma televisão. O estabelecimento oferece quartos
                familiares e quartos para não-fumadores.
              </ParagraphAtom>
            </CustomTabPanel>
          </Box>
        </GridAtom>
      </GridAtom>
      <GridAtom nameClass="rightBox" gap={3}>
        <GridAtom nameClass="valueDataContainer">
          <GridAtom nameClass="valueData">
            <TitleAtom style={{ fontSize: 32, fontWeight: 500 }} type="h1">
              4139.61 €
            </TitleAtom>
            <span
              style={{
                fontSize: 12,
                fontStyle: "italic",
                color: "#78858C",
              }}
            >
              IVA incluído
            </span>
          </GridAtom>
          <GridAtom gap={1} >
            <TitleAtom type="h4">4 Noites</TitleAtom>
            <TitleAtom type="h4">827.92 €/noite</TitleAtom>
          </GridAtom>
        </GridAtom>

        <DividingLineAtom orientation="h" />

        <GridAtom gap={1} nameClass="CTAContainer">
          <ButtonAtom
            onClick={() => {
              navigateTo("/check_out");
            }}
          >
            Reservar
          </ButtonAtom>
          <ButtonAtom
            variant="outlined"
            onClick={() => {
              console.log("");
            }}
            className="linkStyle"
          >
            Reservar na Operadora
          </ButtonAtom>
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};

export default OperatorDetailMolecule;
