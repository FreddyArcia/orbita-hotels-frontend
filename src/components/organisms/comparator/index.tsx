import { Container } from "@mui/material"
import ComparatorFormMolecule from "../../molecules/comparatorForm"
import TitleAtom from "../../atoms/title"
import GridAtom from "../../atoms/grid"
import { createContext, useMemo, useState } from "react";
import { executeWorkspaceScript } from "../../../utils";

export type ComparatorFormData = {
    level?: string;
    hotel?: string;
    country?: string;
    region?: string;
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

const apiQuery = async (data:ComparatorFormData | undefined) => {
    const response_result = await executeWorkspaceScript(("f/hotelbeds/HotelBedsRequest"), {
        Search_Term: data?.hotel,
        region: data?.region,
        country: data?.country,
        mealPlan: data?.pensionType,
        checkInDate:data?.checkInDate,
        checkOutDate:data?.checkOutDate,
        roomCount: data?.distribution?.length,
    })

    return response_result
}


const ComparatorOrganism: React.FC = () => {
    const [formData, setFormData] = useState<ComparatorFormData | undefined>(undefined);
    const upDateFormData = (newFormData: ComparatorFormData) => {

    setFormData(newFormData);
    
    apiQuery(formData).then((response)=>{
        console.log('[executeWorkspaceScript apiQuery response] ->', response)
    }).catch((err)=>{console.error('ComparatorOrganism -> apiQuery', err)})

    console.log('[ComparatorOrganism] dataForm ->',newFormData)
        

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