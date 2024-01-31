import { useAtom } from "jotai";
import { GridAtom } from "../../atoms";
import { AdditionalInfoMolecule, BookingHeaderMolecule, BookingInfoMolecule, CancellationTermsMolecule, GeneralInfoMolecule, PaymentInfoMolecule, RoomsGuestsInfoMolecule } from "./renderSections";
import { newReservationDetailsDataAtom } from "../../../store/reservationDetails";
import { useEffect } from "react";

export const BookingDetailMolecule = () => {
  const [reservationDetailsData] = useAtom(newReservationDetailsDataAtom);

  useEffect(()=> {
    console.log('\n[reservationDetailsData]', reservationDetailsData)
  }, [reservationDetailsData])

  const setDataGI = (data: any) => {
    return [
      {name: 'Número de Referência DataSync', itemText: data?.reservation_object?.clientLocalizer},
      {name: 'Número de Referência da Operadora', itemText: data?.reserve_uuid},
      {name: 'Operadora', itemText: data?.operator},
      {name: 'Data de criação de reserva', itemText: data?.reserve_created_at?.split(' ')[0]},
      {name: 'Estado', itemText: data?.reserve_status},
    ]
  }
  
  return (
    <GridAtom p={2} gap={7}>
      <BookingHeaderMolecule />
      <GeneralInfoMolecule data={setDataGI(reservationDetailsData.reservations)}/>
      <PaymentInfoMolecule />
      <BookingInfoMolecule />
      <RoomsGuestsInfoMolecule />
      <CancellationTermsMolecule />
      <AdditionalInfoMolecule />
    </GridAtom>
  );
};
