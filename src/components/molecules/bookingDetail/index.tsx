import { GridAtom } from "../../atoms";
import { AdditionalInfoMolecule, BookingHeaderMolecule, BookingInfoMolecule, CancellationTermsMolecule, GeneralInfoMolecule, PaymentInfoMolecule, RoomsGuestsInfoMolecule } from "./renderSections";

export const BookingDetailMolecule = () => {
  return (
    <GridAtom p={2} gap={7}>
      <BookingHeaderMolecule />
      <GeneralInfoMolecule />
      <PaymentInfoMolecule />
      <BookingInfoMolecule />
      <RoomsGuestsInfoMolecule />
      <CancellationTermsMolecule />
      <AdditionalInfoMolecule />
    </GridAtom>
  );
};
