import { createContext, useMemo, useState } from "react";
import GridAtom from "../../atoms/grid";
import TitleAtom from "../../atoms/title";
import PersonalInfoMolecule from "./step1_PersonalInfo";
import PaymentInfoMolecule from "./step2_ PaymentInfo";
import ConfirmationMolecule from "./step3_Confirmation";

export type DataFormType = {
  name?: string;
  lastName?: string;
  company?: string;
  birthDate?: string;
  email?: string;
  phone?: string;
  zipCode?: string;
  haveFinanceInfo?: boolean;
  financeInfo?: {
    name?: string;
    lastName?: string;
    country?: string;
    city?: string;
    address?: string;
    zipCode?: string;
  };
  guestsInfo?: Array<{
    name?: string;
    lastName?: string;
    birthDate?: string;
    email?: string;
    phone?: string;
    zipCode?: string;
  }>;
};
type CheckOutStepsMoleculeType = {
  activeStep: number;
};

export type ComparatorFormContextType = {
  formData?: DataFormType;
  upDateFormData: (newFormData: DataFormType) => void;
};

const defaultDataForm = {
  name: "",
  lastName: "",
  company: "",
  birthDate: "",
  email: "",
  phone: "",
  zipCode: "",
  financeInfo: {
    name: "",
    lastName: "",
    country: "",
    city: "",
    address: "",
    zipCode: "",
  },
  guestsInfo: [
    {
      name: "",
      lastName: "",
      birthDate: "",
      email: "",
      phone: "",
      zipCode: "",
    },
  ],
};

export const MainContext = createContext<ComparatorFormContextType | undefined>(
  undefined
);

const CheckOutStepsMolecule = ({ activeStep }: CheckOutStepsMoleculeType) => {
  const [formData, setFormData] = useState<DataFormType | undefined>(
    defaultDataForm
  );

  const upDateFormData = (newFormData: DataFormType) => {
    setFormData(newFormData);
  };
  const obj = useMemo(() => ({ formData, upDateFormData }), [formData]);

  const renderSteps = () => {
    if (activeStep == 0) {
      return <PersonalInfoMolecule />;
    } else if (activeStep == 1) {
      return <PaymentInfoMolecule />;
    } else if (activeStep == 2) {
      return <ConfirmationMolecule />;
    } else {
      return <TitleAtom type="h2">Thank you for purchasing</TitleAtom>;
    }
  };

  return (
    <MainContext.Provider value={obj}>
      <GridAtom>{renderSteps()}</GridAtom>
    </MainContext.Provider>
  );
};

export default CheckOutStepsMolecule;
