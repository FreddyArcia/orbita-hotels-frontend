import { createContext, useEffect, useMemo, useState } from "react";
import {TitleAtom, GridAtom, ContainerAtom} from "../../atoms";
import ComparatorFormMolecule from "../../molecules/comparatorForm";
import ComparatorGridResultMolecule from "../../molecules/comparatorGridResult";
import { defaultDataForm } from "../../molecules/comparatorForm/defaultData";
import { apiQueryComparator } from "../../../api/apiQuery";

export type ComparatorFormData = {
  level?: string;
  hotel: string;
  country: string;
  region: string;
  checkInDate?: string;
  checkOutDate?: string;
  roomType?: string;
  pensionType?: string;
  distribution: Array<any>;
};

export type ComparatorFormContextType = {
  repeatComparator: boolean;
  setRepeatComparator: any; 
  formData: ComparatorFormData;
  upDateFormData: (newFormData: ComparatorFormData) => void;
};
export const MainContext = createContext<ComparatorFormContextType | undefined>(
  undefined
);

const ComparatorFormOrganism: React.FC = () => {

  const [fieldsData, setFieldsData] = useState<ComparatorFormData>(defaultDataForm);

  const [repeatComparator, setRepeatComparator] = useState(false)

  const [formData, setFormData] = useState<ComparatorFormData>(defaultDataForm);

  const upDateFormData = (newFormData: ComparatorFormData) => {
    setFormData(newFormData);
  };
  useEffect(()=>{
    console.log('[repeatComparator]', repeatComparator)
  }, [repeatComparator])

  useEffect(() => {
    if (formData) {
      apiQueryComparator(formData)
        .then((response) => {
          console.log(
            "[Response] ->",
            response
          );
        })
        .catch((err) => {
          console.error("[Error -> apiQueryComparator]", err);
        });
    } else {
      console.error("[Error formData es indefinido]");
    }
  }, [formData]);

  const obj = useMemo(() => ({ 
    formData, 
    upDateFormData, 
    repeatComparator, 
    setRepeatComparator 
  }), []);

  return (
    <ContainerAtom>
      <GridAtom p={2} gap={6}>
        <GridAtom>
          <TitleAtom type="h1">Comparador</TitleAtom>
        </GridAtom>
        <MainContext.Provider value={obj}>
          <ComparatorFormMolecule fieldsData={fieldsData} setFieldsData={setFieldsData} repeatComparator={repeatComparator}/>
          <ComparatorGridResultMolecule fieldsData={fieldsData} setFieldsData={setFieldsData}/>
        </MainContext.Provider>
      </GridAtom>
    </ContainerAtom>
  );
};

export default ComparatorFormOrganism;
