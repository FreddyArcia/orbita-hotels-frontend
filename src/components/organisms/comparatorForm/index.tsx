import ComparatorFormMolecule from "../../molecules/comparatorForm";
import TitleAtom from "../../atoms/title";
import GridAtom from "../../atoms/grid";
import { createContext, useEffect, useMemo, useState } from "react";
import { executeWorkspaceScript, username } from "../../../utils";
import ComparatorGridResultMolecule from "../../molecules/comparatorGridResult";
import ContainerAtom from "../../atoms/container";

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

type ComparatorFormContextType = {
  formData: ComparatorFormData | undefined;
  upDateFormData: (newFormData: ComparatorFormData) => void;
};

export const MainContext = createContext<ComparatorFormContextType | undefined>(
  undefined
);

const apiQuery = async (data: ComparatorFormData) => {
  const {
    hotel,
    region,
    country,
    pensionType,
    checkInDate,
    checkOutDate,
    distribution,
    roomType,
    level,
  } = data;

  const response_result = await executeWorkspaceScript(
    "f/orbita/orbita_backendsearch",
    {
      hotel: hotel,
      region: region,
      country: country,
      check_in: checkInDate,
      check_out: checkOutDate,
      room_type: roomType,
      pension_type: pensionType,
      distribution: distribution,
      booking_type: level,
      user_id: username,
    }
  );

  console.info("[response_result]", response_result);

  return response_result;
};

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
      apiQuery(formData)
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
