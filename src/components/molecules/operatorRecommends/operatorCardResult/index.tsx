import ButtonAtom from "../../../atoms/button";
import GridAtom from "../../../atoms/grid";
import TitleAtom from "../../../atoms/title";
import "./index.css";

import ArrowForwardIosRoundedIcon from "@mui/icons-material/ArrowForwardIosRounded";

import TestImag from "../../../../assets/testResources/testImg.webp";
import HotelOperatorAndStarsAtom from "../../../atoms/hotelOperatorAndStars";
import RoomDistributionAndPensionAtom from "../../../atoms/roomDistributionAndPension";
import { navigateTo } from "../../../../utils";
import { useAtom } from "jotai";
import { comparatorIdAtom } from "../../../../store";
import { useEffect, useState } from "react";
import { apiComparatorGetResults } from "../../../../api/apiQuery";

const OpetarorCardResultMolecule = () => {
  const [comparatorId] = useAtom(comparatorIdAtom);
  const [operatorData, setOperatorData] = useState([]);

  useEffect(() => {
    const getOperatorsApi = async (comparatorId: any) => {
      try {
        const result = await apiComparatorGetResults(comparatorId);
        setOperatorData(result); // Actualizar el estado con los datos recibidos
      } catch (err) {
        console.log(err);
      }
    };

    if (comparatorId) {
      getOperatorsApi(comparatorId);
    }
  }, [comparatorId]);

  const renderCard = (dataToRender: any) => {
    console.log("[comparatorId]", dataToRender);
    return (
      <GridAtom direction="row" nameClass="opetarorCardResultMolecule" gap={2}>
        <GridAtom lg={2.8} md={2.7} sm={12} nameClass="referenceImage">
          <img src={TestImag} alt="Test Img" />
        </GridAtom>
        <GridAtom lg={6} md={5} sm={7} gap={2} nameClass="dataContainer">
          <HotelOperatorAndStarsAtom
            useTag={true}
            tagLabel={dataToRender.operator}
            starsCuantity={dataToRender.hotel.stars}
          />
          <RoomDistributionAndPensionAtom data={dataToRender.hotel.distributions}/>
        </GridAtom>
        <GridAtom
          lg={2.8}
          md={3.7}
          sm={4}
          xs={12}
          gap={10}
          nameClass="priceAndActionContainer"
        >
          <GridAtom direction="column" alignItems="flex-end" gap={1}>
            <GridAtom alignItems="flex-end" gap={0.4}>
              <TitleAtom type="h1" style={{ textAlign: "right" }}>
                4139.61 €
              </TitleAtom>
              <TitleAtom
                type="span"
                style={{
                  fontFamily: "Roboto",
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "16px",
                  color: "#78858C",
                }}
              >
                <em>IVA incluído</em>
              </TitleAtom>
            </GridAtom>
            <TitleAtom
              type="h3"
              style={{
                color: "#397189",
                fontWeight: 400,
                textAlign: "right",
              }}
            >
              Cancelamento até 05/09/2023
            </TitleAtom>
          </GridAtom>
          <GridAtom
            direction="column"
            alignItems="flex-end"
            justifyContent="space-between"
            style={{
              position: "absolute",
              bottom: 32,
              flex: "auto",
              width: "auto",
            }}
          >
            <ButtonAtom
              style={{
                padding: "4px 32px 4px 16px",
              }}
              onClick={() => {
                navigateTo("/result/detail");
              }}
              endIcon={
                <ArrowForwardIosRoundedIcon
                  style={{ color: "#ffffff", width: "15px" }}
                />
              }
            >
              Ver quarto
            </ButtonAtom>
          </GridAtom>
        </GridAtom>
      </GridAtom>
    );
  };

  useEffect(() => {
    console.log(comparatorId);
  }, []);

  return <>{operatorData.map((item) => renderCard(item))}</>;
};

export default OpetarorCardResultMolecule;
