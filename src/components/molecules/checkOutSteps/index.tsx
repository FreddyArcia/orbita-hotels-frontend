import { createContext, useMemo, useState } from "react";
import { GridAtom } from "../../atoms";
import PersonalInfoMolecule from "./step1_PersonalInfo";
import PaymentInfoMolecule from "./step2_ PaymentInfo";
import ConfirmationMolecule from "./step3_Confirmation";
import FinalStep from "./step4_Final";
import {
  CheckOutStepsMoleculeType,
  ComparatorFormContextType,
  DataFormType,
} from "./type";
import { defaultDataForm } from "./testData";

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
      return <FinalStep />;
    }
  };

  return (
    <MainContext.Provider value={obj}>
      <GridAtom>{renderSteps()}</GridAtom>
    </MainContext.Provider>
  );
};

export default CheckOutStepsMolecule;
