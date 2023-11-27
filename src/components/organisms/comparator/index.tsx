import { Container } from "@mui/material"
import ComparatorFormMolecule from "../../molecules/comparatorForm"
import TitleAtom from "../../atoms/title"
import GridAtom from "../../atoms/grid"
import { createContext, useMemo, useState } from "react";


export type ComparatorFormData = {
    hotel?: string;
    country?: string;
    region?: string;
    checkInDate?: string;
    checkOutDate?: string;
    roomType?: string;
    pensionType?: string;
    distribution?: string;
}

type ComparatorFormContextType = {
    formData: ComparatorFormData | undefined,
    upDateFormData: (newFormData: ComparatorFormData) => void;

}


export const MainContext = createContext<ComparatorFormContextType | undefined>(undefined);




const ComparatorOrganism = () => {
    const [formData, setFormData] = useState<ComparatorFormData | undefined>(undefined);
    
    const upDateFormData = (newFormData: ComparatorFormData) => {
        console.log('[ComparatorOrganism] Entró',newFormData)
        setFormData(newFormData);
    }
    const obj = useMemo(() => ({formData, upDateFormData}), []);

    return (
        <Container>
            <GridAtom p={2}>
                <GridAtom p={1}>
                    <TitleAtom type="h1">Comparador</TitleAtom>
                </GridAtom>
                <MainContext.Provider value={obj}>
                    <ComparatorFormMolecule />
                    <></>
                </MainContext.Provider>
            </GridAtom>
        </Container>   
    )
}


export default ComparatorOrganism