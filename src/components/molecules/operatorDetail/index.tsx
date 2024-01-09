import {
  GridAtom,
  TitleAtom,
  ButtonAtom,
  IconTextAtom,
  ParagraphAtom,
  DividingLineAtom,
  HotelOperatorAndStarsAtom,
} from "../../atoms";
import TestImag from "../../../assets/testResources/testImg.webp";
import calendarIconV2 from "../../../assets/icons/calendarIconV2.svg";
import pingIcon from "../../../assets/icons/pingIcon.svg";
import coffeeCupIcon from "../../../assets/icons/coffeeCupIcon.svg";
import { Box, Tab, Tabs } from "@mui/material";
import { useEffect, useState } from "react";
import PreviewRoomDistMolecule from "../previewRoomDistribution";
import { navigateTo } from "../../../utils";
import "./style.css";
import { useAtom } from "jotai";
import { comparatorDataAtom } from "../../../store";
import { hotelSelectedDataAtom } from "../../../store/hotelSelectedAtom";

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

export const OperatorDetailMolecule = () => {
  const [comparatorData] = useAtom(comparatorDataAtom);

  const [hotelSelectedData] = useAtom(hotelSelectedDataAtom);

  console.log("[OperatorDetailMolecule comparatorData]", comparatorData);
  console.log("[OperatorDetailMolecule hotelSelectedData]", hotelSelectedData);

  const [editRooms, setEditRooms] = useState(false);

  const [value, setValue] = useState(0);

  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };
  const htmlString = hotelSelectedData.hotel.description;

  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlString, "text/html");
  const text = doc.body.textContent ?? "";

  const [startDate, endDate] = comparatorData.checkinCheckout.split(" - ");

  const startDateObj = new Date(startDate.split("/").reverse().join("-"));
  const endDateObj = new Date(endDate.split("/").reverse().join("-"));

  const startTimestamp = startDateObj.getTime();
  const endTimestamp = endDateObj.getTime();

  const diffInMs = endTimestamp - startTimestamp;
  const numberOfNights = diffInMs / (1000 * 60 * 60 * 24);

  useEffect(() => {
    if (hotelSelectedData.operator.length <= 0) {
      navigateTo("/result");
    }
  }, [hotelSelectedData]);

  return (
    <GridAtom direction="row" nameClass="operatorDetailMolecule">
      <GridAtom nameClass="leftBox" direction="row" gap={3}>
        <GridAtom lg={2.8} md={2.7} sm={12} nameClass="referenceImage">
          <img
            src={
              hotelSelectedData.hotel.image.length > 0
                ? hotelSelectedData.hotel.image
                : TestImag
            }
            alt="Test Img"
          />
        </GridAtom>
        <GridAtom lg={6} md={5} sm={7} gap={2} nameClass="dataContainer">
          <HotelOperatorAndStarsAtom
            useTag={true}
            tagLabel={hotelSelectedData.operator}
            starsCuantity={hotelSelectedData.hotel.stars}
            title={hotelSelectedData.hotel.hotel_name}
          />
          <IconTextAtom
            icon={pingIcon}
            label={hotelSelectedData.hotel.localization}
          />
          <IconTextAtom
            icon={calendarIconV2}
            label={`${comparatorData.checkinCheckout}  (${numberOfNights} Noites)`}
          />
          <span className="cancelamentoDate">
            Cancelamento até {hotelSelectedData.cancellationDate}
          </span>
          <IconTextAtom icon={coffeeCupIcon} label={hotelSelectedData.pensao} />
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
              <ParagraphAtom>{text}</ParagraphAtom>
            </CustomTabPanel>
          </Box>
        </GridAtom>
      </GridAtom>
      <GridAtom nameClass="rightBox" gap={3}>
        <GridAtom nameClass="valueDataContainer">
          <GridAtom nameClass="valueData">
            <TitleAtom style={{ fontSize: 32, fontWeight: 500 }} type="h1">
              {hotelSelectedData.hotel.price} €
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
          <GridAtom gap={1}>
            <TitleAtom type="h4">{`${numberOfNights} Noites`}</TitleAtom>
            <TitleAtom type="h4">{`${hotelSelectedData.hotel.price / numberOfNights}`} €/noite</TitleAtom>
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
