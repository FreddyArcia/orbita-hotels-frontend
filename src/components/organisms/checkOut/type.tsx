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

export interface QuestsType {
  guestsId: number,
  guestType: string;
  name?: string;
  lastName?: string;
  birthDate?: string;
  email?: string;
  phone?: string;
  zipCode?: string;
}
export interface QuestListType {
  roomId?: number;
  guests: QuestsType[] | [];
}
export interface DataFormType {
  name?: string;
  lastName?: string;
  company?: string;
  birthDate?: string;
  email?: string;
  phone?: string;
  zipCode?: string;
  haveFinanceInfo?: boolean;
  financeInfo?: FinanceInfoType;
  guestList?: QuestListType[] | [];
};
export type ComparatorFormContextType = {
  formData?: DataFormType;
  upDateFormData: (newFormData: DataFormType) => void;
};
