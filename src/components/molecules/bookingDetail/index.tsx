import { useAtom } from "jotai";
import { GridAtom } from "../../atoms";
import {
  AdditionalInfoMolecule,
  BookingHeaderMolecule,
  BookingInfoMolecule,
  CancellationTermsMolecule,
  GeneralInfoMolecule,
  PaymentInfoMolecule,
  RoomsGuestsInfoMolecule
} from "./renderSections";
import { newReservationDetailsDataAtom } from "../../../store/reservationDetails";
import { useEffect } from "react";
import { setDataBI, setDataGI, setDataPI } from "./hook/dataFormatting";

export const BookingDetailMolecule = () => {
  const [reservationDetailsData] = useAtom(newReservationDetailsDataAtom);

  useEffect(() => {
    console.log("\n[reservationDetailsData]", reservationDetailsData);
  }, [reservationDetailsData]);

  return (
    <GridAtom p={2} gap={7}>
      <BookingHeaderMolecule />
      <GeneralInfoMolecule
        data={setDataGI(reservationDetailsData.reservations)}
      />
      <PaymentInfoMolecule
        data={setDataPI(reservationDetailsData.reservations)}
      />
      <BookingInfoMolecule
        data={setDataBI(reservationDetailsData.reservations)}
      />
      <RoomsGuestsInfoMolecule data={reservationDetailsData.reservations?.hotels[0]?.rooms}/>
      <CancellationTermsMolecule />
      <AdditionalInfoMolecule />
    </GridAtom>
  );
};
