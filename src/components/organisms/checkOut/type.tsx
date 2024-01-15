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

export interface GuestsType {
  guestsId: number,
  guestType: string;
  name?: string;
  lastName?: string;
  birthDate?: string;
  email?: string;
  phone?: string;
  zipCode?: string;
}
export interface GuestListType {
  roomId?: number;
  guests: GuestsType[] | [];
}
export interface DataFormType {
  hotelId?: string;
  operatorId?: number;
  name?: string;
  lastName?: string;
  company?: string;
  birthDate?: string;
  email?: string;
  phone?: string;
  zipCode?: string;
  haveFinanceInfo?: boolean;
  financeInfo?: FinanceInfoType;
  guestList?: GuestListType[] | [];
};
export type FormContextType = {
  formData?: DataFormType;
  upDateFormData: (newFormData: DataFormType) => void;
};
