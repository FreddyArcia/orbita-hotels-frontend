import { Container } from "@mui/material"
import GridAtom from "../../atoms/grid"
import TitleAtom from "../../atoms/title"
import SearchDetailsMolecule from "../../molecules/searchDetails"
import DividingLineAtom from "../../atoms/dividingLine"
import OperatorRecommendsMolecule from "../../molecules/operatorRecommends"

const SearchResultsOrganisms = () => {
    return (
        <Container style={{maxWidth: 1516}}>
            <GridAtom gap={7} p={3}>
                <TitleAtom type="h1">
                    Resultados da Pesquisa
                </TitleAtom>
                <SearchDetailsMolecule />
                <DividingLineAtom orientation="h"/> 
                <OperatorRecommendsMolecule />  
            </GridAtom>
        </Container>
    )   
}

export default SearchResultsOrganisms