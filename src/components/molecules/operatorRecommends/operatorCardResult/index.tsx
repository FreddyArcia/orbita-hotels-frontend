import { useEffect, useState } from "react";
import {
  ButtonAtom,
  GridAtom,
  TitleAtom,
  HotelOperatorAndStarsAtom,
  RoomDistributionAndPensionAtom,
} from "../../../atoms";
import "./index.css";

import ArrowForwardIosRoundedIcon from "@mui/icons-material/ArrowForwardIosRounded";

import TestImag from "../../../../assets/testResources/testImg.webp";
import { navigateTo } from "../../../../utils";
import { useAtom } from "jotai";
import { comparatorDataAtom, comparatorIdAtom } from "../../../../store";
import { apiComparatorGetResults } from "../../../../api/apiQuery";
import {
  HotelSelectedType,
  hotelSelectedDataAtom,
} from "../../../../store/hotelSelectedAtom";
import { convertDateFormat, decoderPensionType } from "../../comparatorGridResult/hooks";
import { testData } from "./testData";
import { OperatorDataItemType } from "./type";

interface RecommendedRoom {
  room_id: number;
  hotel_id: number;
  distribution_id: number;
}

interface Room {
  id: number;
  price: string;
  currency: string;
}

interface Hotel {
  id: number;
  rooms: Room[];
}

const RenderCard = (dataToRender: any) => {
  const [, setHotelSelectedData] = useAtom(hotelSelectedDataAtom);
  

  const handleHotelSelected = (data: HotelSelectedType) => {
    if (data.operator.length > 0) {
      setHotelSelectedData(data)
      localStorage.setItem('hotelSelectedData', JSON.stringify(data));
      navigateTo("/result/detail");
    }
  };
  const [comparatorData] = useAtom(comparatorDataAtom);
  //[2 RenderCard dataToRender] console.log("[2 RenderCard dataToRender]", dataToRender);

  const recommendedRooms: RecommendedRoom[] =
    dataToRender.hotel.recommended_results;
  //[3 RenderCard recommendedRooms] console.log("[3 RenderCard recommendedRooms]", recommendedRooms);

  const recommendedRoomIds = recommendedRooms.map((room: any) => room.room_id);
  //[4 RenderCard recommendedRoomIds] console.log("[4 RenderCard recommendedRoomIds]", recommendedRoomIds);

  const filteredRooms = dataToRender?.hotel?.distributions.map((hotel: any) => {
    const filteredHotelRooms = hotel.rooms.filter((room: any) =>
      recommendedRoomIds.includes(room.id)
    );
    return {
      ...hotel,
      rooms: filteredHotelRooms,
    };
  });
  //[5 RenderCard filteredRooms] console.log("[5 RenderCard filteredRooms]", filteredRooms);

  const currentDate = new Date();

  const futureCancellationDates = filteredRooms.flatMap((hotel: any) =>
    hotel.rooms.flatMap((room: any) =>
      room.cancellation_terms
        .map((term: any) => new Date(term.cancellation_date))
        .filter((date: any) => date > currentDate)
    )
  );
  const nearestCancellationDate = new Date(
    Math.min.apply(null, futureCancellationDates)
  )
    .toISOString()
    .split("T")[0];
  const nearestCancellationDateFormatted = convertDateFormat(
    nearestCancellationDate
  );

  //[6 RenderCard cancellationDate] console.log("[6 RenderCard cancellationDate]", nearestCancellationDateFormatted);

  const totalPriceFiltered: number = filteredRooms.reduce(
    (acc: number, hotel: Hotel) => {
      const priceSum: number = hotel.rooms.reduce(
        (roomAcc: number, room: Room) => roomAcc + parseFloat(room.price),
        0
      );
      return acc + priceSum;
    },
    0
  );

  const imgHotel = dataToRender.hotel.image;

  function ensureHttps(url: string) {
    if (!url) return url;
    if (url.startsWith("https://")) {
      return url;
    }
    return url.replace(/^http:/, "https:");
  }
  const secureImgHotel = ensureHttps(imgHotel);
  
  const hotelSelectedData: HotelSelectedType = {
    operator: dataToRender.operator,
    hotel: {
      hotel_name: dataToRender.hotel.hotel_name,
      image: secureImgHotel,
      localization: dataToRender.hotel.localization,
      description: dataToRender.hotel.description,
      distributions: filteredRooms,
      stars: dataToRender.hotel.stars,
      price: totalPriceFiltered,
    },
    pensao: decoderPensionType(filteredRooms[0].rooms[0].pension_type).pensionTypeDecoded,
    checkinCheckout: comparatorData.checkinCheckout,
    cancellationDate: nearestCancellationDateFormatted,
  };

  return (
    <GridAtom direction="row" nameClass="opetarorCardResultMolecule" gap={2}>
      <GridAtom lg={2.8} md={2.7} sm={12} nameClass="referenceImage">
        <img src={secureImgHotel ?? TestImag} alt="Descripción de la imagen" />
      </GridAtom>
      <GridAtom lg={6} md={5} sm={7} gap={2} nameClass="dataContainer">
        <HotelOperatorAndStarsAtom
          useTag={true}
          tagLabel={dataToRender?.operator ?? "Operadora"}
          starsCuantity={dataToRender?.hotel?.stars ?? 4}
          title={dataToRender?.hotel?.hotel_name ?? "Nome do Hotel"}
        />
        <RoomDistributionAndPensionAtom data={filteredRooms} />
      </GridAtom>
      <GridAtom
        lg={2.8}
        md={3.7}
        sm={4}
        xs={12}
        nameClass="priceAndActionContainer"
      >
        <GridAtom direction="column" alignItems="flex-end" gap={1}>
          <GridAtom alignItems="flex-end" gap={0.4}>
            <TitleAtom type="h1" style={{ textAlign: "right" }}>
              {totalPriceFiltered} €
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
            Cancelamento até {nearestCancellationDateFormatted ?? "..."}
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
              handleHotelSelected(hotelSelectedData);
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

const OpetarorCardResultMolecule = () => {
  const [comparatorId] = useAtom(comparatorIdAtom);
  const [operatorData, setOperatorData] = useState<OperatorDataItemType[]>([]);
  
  useEffect(() => {
    const getOperatorsApi = async (comparatorId: any) => {
      try {
        const result = await apiComparatorGetResults(comparatorId);
        console.log("[1 getOperatorsApi result]", result);

        setOperatorData(result);
      } catch (err) {
        console.log(err);
      }
    };
    if (comparatorId && import.meta.env.MODE !== "development") {
      getOperatorsApi(comparatorId);
    } else if(import.meta.env.MODE === "development") {
      setOperatorData(testData)
    }
  }, [comparatorId]);

  return (
    <>
      {operatorData.map((item: any) => (
        <RenderCard key={item.id} {...item} />
      ))}
    </>
  );
};

export default OpetarorCardResultMolecule;
