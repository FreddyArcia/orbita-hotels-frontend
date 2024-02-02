import { useAtom } from "jotai";
import { GridAtom } from "../../atoms";
import {
  BookingHeaderMolecule,
  BookingInfoMolecule,
  CancellationTermsMolecule,
  GeneralInfoMolecule,
  PaymentInfoMolecule,
  RoomsGuestsInfoMolecule,
} from "./renderSections";
import { newReservationDetailsDataAtom } from "../../../store/reservationDetails";
import { useEffect } from "react";
import { setDataBI, setDataGI, setDataPI } from "./hook/dataFormatting";

export const BookingDetailMolecule = () => {
  const [reservationDetailsData] = useAtom(newReservationDetailsDataAtom);
  const reservations = reservationDetailsData.reservations;

  useEffect(() => {
    console.log("\n[reservationDetailsData]", reservationDetailsData);
  }, [reservationDetailsData]);

  return (
    <GridAtom p={2} gap={7}>
      <BookingHeaderMolecule
        price={reservations.cancellation_terms[0].cancellation_cost}
        reserve_uuid={reservations.reserve_uuid}
        canceled={reservations.canceled}
      />
      <GeneralInfoMolecule data={setDataGI(reservations)} />
      <PaymentInfoMolecule data={setDataPI(reservations)} />
      <BookingInfoMolecule data={setDataBI(reservations)} />
      <RoomsGuestsInfoMolecule data={reservations?.hotels[0]?.rooms} />
      <CancellationTermsMolecule data={reservations.cancellation_terms} />
      {/* <AdditionalInfoMolecule /> */}
    </GridAtom>
  );
};
