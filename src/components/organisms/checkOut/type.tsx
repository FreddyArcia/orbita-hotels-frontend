export interface HolderInfoType {
  name?: string;
  last_name?: string;
  company?: string;
  birthdate?: string;
  email?: string;
  phone_number?: string;
  zip_code?: string;
}

export interface TaxInfoType {
  name?: string;
  last_name?: string;
  country?: string;
  company?: string;
  nif?: string;
  city?: string;
  address?: string;
  zip_code?: string;
}

export interface GuestsType {
  guests_id: number,
  guest_type: string;
  name?: string;
  last_name?: string;
  birthdate?: string;
  email?: string;
  phone_number?: string;
  zip_code?: string;
}
export interface GuestListType {
  room_id?: number;
  room_name?: string;
  guests: GuestsType[] | [];
}
export interface DataFormType {
  hotel_id?: number;
  operator_id?: number;
  forced?: boolean;
  payment_type?: string;
  holder?: HolderInfoType;
  have_tax_info?: boolean;
  tax_info?: TaxInfoType;
  guest_list?: GuestListType[] | [];
  save_information?: boolean
};
export type FormContextType = {
  formData?: DataFormType;
  upDateFormData: (newFormData: DataFormType) => void;
};
