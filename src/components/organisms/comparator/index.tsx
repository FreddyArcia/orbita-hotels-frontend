import { Container } from "@mui/material"
import ComparatorFormMolecule from "../../molecules/comparatorForm"
import TitleAtom from "../../atoms/title"
import GridAtom from "../../atoms/grid"
import { createContext, SetStateAction, useEffect, useState } from "react";



type ComparatorFormContextType = {
    formData: ComparatorFormData | undefined,
    updateFormData: (newFormData: ComparatorFormData) => void;

}

type ComparatorFormData = {
    hotel: string;
    country: string;
    region: string;
    checkInDate: string;
    checkOutDate: string;
    roomType: string;
    pensionType: string;
    distribution: string;
}

export const MainContext = createContext<ComparatorFormContextType | undefined>(undefined);



const ComparatorOrganism = () => {
    const [formData, setFormData] = useState<ComparatorFormData | undefined>(undefined);
    
    const updateFormData = (newFormData: ComparatorFormData) => {
        setFormData(newFormData);
    }

    return (
        <Container>
            <GridAtom p={2}>
                <GridAtom p={1}>
                    <TitleAtom type="h1">Comparador</TitleAtom>
                </GridAtom>
                <MainContext.Provider value={{ formData, updateFormData }}>
                    <ComparatorFormMolecule />
                </MainContext.Provider>
            </GridAtom>
        </Container>   
    )
}


export default ComparatorOrganism