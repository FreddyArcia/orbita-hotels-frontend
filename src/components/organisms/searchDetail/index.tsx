import GridAtom from "../../atoms/grid";
import TitleAtom from "../../atoms/title";
import DividingLineAtom from "../../atoms/dividingLine";
import ContainerAtom from "../../atoms/container";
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
