import ComparatorFormMolecule from "../../molecules/comparatorForm";
import TitleAtom from "../../atoms/title";
import GridAtom from "../../atoms/grid";
import { createContext, useEffect, useMemo, useState } from "react";
import ComparatorGridResultMolecule from "../../molecules/comparatorGridResult";
import ContainerAtom from "../../atoms/container";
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
  const [formData, setFormData] = useState<ComparatorFormData | undefined>(
    undefined
  );
  const upDateFormData = (newFormData: ComparatorFormData) => {
    setFormData(newFormData);
  };

  useEffect(() => {
    if (formData) {
      console.log("[Inicio de solicitud] ->", formData);
      apiQueryComparator(formData)
        .then((response) => {
          console.log(
            "[executeWorkspaceScript apiQuery response] ->",
            response
          );
        })
        .catch((err) => {
          console.error("ComparatorOrganism -> apiQuery", err);
        });
    } else {
      console.log("[formData es indefinido] ->", formData);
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
          <ComparatorFormMolecule />
          <ComparatorGridResultMolecule />
        </MainContext.Provider>
      </GridAtom>
    </ContainerAtom>
  );
};

export default ComparatorFormOrganism;
