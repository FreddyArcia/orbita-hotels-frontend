import { Container } from "@mui/material"
import ComparatorFormMolecule from "../../molecules/comparatorForm"
import TitleAtom from "../../atoms/title"
import GridAtom from "../../atoms/grid"

const ComparatorOrganism = () => {
    return (
        <Container>
            <GridAtom p={2}>
                <GridAtom p={1}>
                    <TitleAtom type="h1">Comparador</TitleAtom>
                </GridAtom>
                <ComparatorFormMolecule idForm="main_comparator_form" />
            </GridAtom>
        </Container>   
    )
}

export default ComparatorOrganism