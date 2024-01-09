import {
  GridAtom,
  TitleAtom,
  DividingLineAtom,
  ContainerAtom,
} from "../../atoms";
import SearchRecapMolecule from "../../molecules/searchRecap";
import OperatorDetailMolecule from "../../molecules/operatorDetail";

const SearchDetailOrganisms = () => {
  return (
    <ContainerAtom>
      <GridAtom gap={7} p={2}>
        <TitleAtom type="h1">Nome do Hotel</TitleAtom>
        <SearchRecapMolecule />
        <DividingLineAtom orientation="h" />
        <OperatorDetailMolecule />
      </GridAtom>
    </ContainerAtom>
  );
};

export default SearchDetailOrganisms;
