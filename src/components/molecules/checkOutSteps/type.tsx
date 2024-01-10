interface FinanceInfoType {
  name?: string;
  lastName?: string;
  country?: string;
  company?: string;
  nif?: string;
  city?: string;
  address?: string;
  zipCode?: string;
}
interface QuestsType {
  name?: string;
  lastName?: string;
  birthDate?: string;
  email?: string;
  phone?: string;
  zipCode?: string;
}
export type DataFormType = {
  name?: string;
  lastName?: string;
  company?: string;
  birthDate?: string;
  email?: string;
  phone?: string;
  zipCode?: string;
  haveFinanceInfo?: boolean;
  financeInfo?: FinanceInfoType;
  guests?: QuestsType[];
};
export type CheckOutStepsMoleculeType = {
  activeStep: number;
};
export type ComparatorFormContextType = {
  formData?: DataFormType;
  upDateFormData: (newFormData: DataFormType) => void;
};
