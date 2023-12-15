import ContainerAtom from "../../atoms/container";
import GridAtom from "../../atoms/grid";
import ResultBottomMolecule from "../../molecules/bookingResultBottom";
import ResultTopMolecule from "../../molecules/bookingResultTop";

const BookingResultOrganism = () => {
  return (
    <ContainerAtom>
        <GridAtom gap={10} justifyContent="center" alignItems="center">
            <ResultTopMolecule />
            <ResultBottomMolecule />
        </GridAtom>
    </ContainerAtom>
  );
};

export default BookingResultOrganism;
