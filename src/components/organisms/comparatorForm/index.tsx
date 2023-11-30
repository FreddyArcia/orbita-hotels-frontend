import { Container } from "@mui/material"
import ComparatorFormMolecule from "../../molecules/comparatorForm"
import TitleAtom from "../../atoms/title"
import GridAtom from "../../atoms/grid"
import { createContext, useMemo, useState } from "react";
import { executeWorkspaceScript } from "../../../utils";
import ComparatorGridResultMolecule from "../../molecules/comparatorGridResult";

export type ComparatorFormData = {
    level?: string;
    hotel: string;
    country: string;
    region: string;
    checkInDate?: string;
    checkOutDate?: string;
    roomType?: string;
    pensionType?: string;
    distribution?: Array<any>;
}

type ComparatorFormContextType = {
    formData: ComparatorFormData | undefined,
    upDateFormData: (newFormData: ComparatorFormData) => void;

}

export const MainContext = createContext<ComparatorFormContextType | undefined>(undefined);

const apiQuery = async (data:ComparatorFormData) => {
    const {hotel, region, country, pensionType, checkInDate, checkOutDate, distribution} = data

    const response_result = await executeWorkspaceScript(("f/hotelbeds/HotelBedsRequest"), {
        Search_Term: hotel,
        region: region,
        country: country,
        mealPlan: pensionType,
        checkInDate: checkInDate,
        checkOutDate: checkOutDate,
        rooms: distribution,
    })

    return response_result
}


const ComparatorFormOrganism: React.FC = () => {
    const [formData, setFormData] = useState<ComparatorFormData | undefined>(undefined);
    const upDateFormData = (newFormData: ComparatorFormData) => {

    setFormData(newFormData);
    
    apiQuery(formData!).then((response)=>{
        console.log('[executeWorkspaceScript apiQuery response] ->', response)
    }).catch((err)=>{console.error('ComparatorOrganism -> apiQuery', err)})

    console.log('[ComparatorOrganism] dataForm ->',newFormData)
        
    }

    const obj = useMemo(() => ({formData, upDateFormData}), []);

    return (
        <Container style={{maxWidth: 1516}}>
            <GridAtom p={2} gap={5}>
                <GridAtom p={1}>
                    <TitleAtom type="h1">Comparador</TitleAtom>
                </GridAtom>
                <MainContext.Provider value={obj}>
                    <ComparatorFormMolecule />
                    <ComparatorGridResultMolecule />
                </MainContext.Provider>
            </GridAtom>
        </Container>   
    )
}


export default ComparatorFormOrganism