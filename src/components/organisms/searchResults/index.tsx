import GridAtom from "../../atoms/grid"
import TitleAtom from "../../atoms/title"
import DividingLineAtom from "../../atoms/dividingLine"
import OperatorRecommendsMolecule from "../../molecules/operatorRecommends"
import ContainerAtom from "../../atoms/container"
import SearchRecapMolecule from "../../molecules/searchRecap"

const SearchResultsOrganisms = () => {
    return (
        <ContainerAtom>
            <GridAtom gap={7} p={2}>
                <TitleAtom type="h1">
                    Resultados da Pesquisa
                </TitleAtom>
                <SearchRecapMolecule />
                <DividingLineAtom orientation="h"/> 
                <OperatorRecommendsMolecule />  
            </GridAtom>
        </ContainerAtom>
    )   
}

export default SearchResultsOrganisms