import { pension_type_options } from "../../comparatorForm/hotelDetails";
import { ApiResponse, TransformedData } from "../type";

const countAdultsAndChildren = (
  distribution: { guests: Array<{ type: string }> }[]
) => {
  let adultCount = 0;
  let childCount = 0;

  distribution.forEach((distributionItem) => {
    distributionItem.guests.forEach((guest) => {
      if (guest.type === "adult") {
        adultCount += 1;
      } else if (guest.type === "child") {
        childCount += 1;
      }
    });
  });

  return { adultCount, childCount };
};

const decoderPensionType = (pensionType: string) => {
  let pensionTypeDecoded = '';

  pension_type_options.forEach((item) => {
    if(item.value === pensionType){pensionTypeDecoded = item.option};
  });

  return { pensionTypeDecoded }
};

export const TransformData = (apiData: ApiResponse[]): TransformedData[] => {
  return apiData.map((item) => {
    const timestamp = new Date(item.search_timestamp);
    const formattedTime = timestamp.toISOString().substring(11, 16);
    const { adultCount, childCount } = countAdultsAndChildren(
      item.distribution
    );
    const { pensionTypeDecoded } = decoderPensionType(
        item.pension_type ?? ''
    );
    // Asegúrate de que todas las propiedades de TransformedData estén aquí
    return {
      action: item.id,
      time: formattedTime,
      estado: item.status,
      hotel: item.hotel,
      local: `${item.region}, ${item.country}`,
      pensao: `${pensionTypeDecoded ?? ''}`,
      reserva: item.booking_type,
      checkinCheckout: `${item.check_in} - ${item.check_out}`,
      distribuicao: `${item.distribution.length} Quartos; ${adultCount} Adultos; ${childCount} Criança`,
    };
  });
};
