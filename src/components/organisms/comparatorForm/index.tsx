import ComparatorFormMolecule from "../../molecules/comparatorForm";
import TitleAtom from "../../atoms/title";
import GridAtom from "../../atoms/grid";
import { createContext, useEffect, useMemo, useState } from "react";
import ComparatorGridResultMolecule from "../../molecules/comparatorGridResult";
import ContainerAtom from "../../atoms/container";
import { apiQueryComparator } from "../../../api/apiQuery";
import { defaultDataForm } from "../../molecules/comparatorForm/defaultData";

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
};

export type ComparatorFormContextType = {
  formData: ComparatorFormData | undefined;
  upDateFormData: (newFormData: ComparatorFormData) => void;
};
export const MainContext = createContext<ComparatorFormContextType | undefined>(
  undefined
);

const ComparatorFormOrganism: React.FC = () => {

  const [fieldsData, setFieldsData] = useState<ComparatorFormData>(defaultDataForm);

  const [formData, setFormData] = useState<ComparatorFormData | undefined>(
    defaultDataForm
  );
  const upDateFormData = (newFormData: ComparatorFormData) => {
    setFormData(newFormData);
  };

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

  const obj = useMemo(() => ({ formData, upDateFormData }), []);

  return (
    <ContainerAtom>
      <GridAtom p={2} gap={6}>
        <GridAtom>
          <TitleAtom type="h1">Comparador</TitleAtom>
        </GridAtom>
        <MainContext.Provider value={obj}>
          <ComparatorFormMolecule fieldsData={fieldsData} setFieldsData={setFieldsData}/>
          <ComparatorGridResultMolecule fieldsData={fieldsData} setFieldsData={setFieldsData}/>
        </MainContext.Provider>
      </GridAtom>
    </ContainerAtom>
  );
};

export default ComparatorFormOrganism;
