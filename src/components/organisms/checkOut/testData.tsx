import { DataFormType } from "./type";

export const defaultDataForm: DataFormType = {
  hotel_id: 0,
  operator_id: 0,
  forced: false,
  holder: {
    name: "",
    last_name: "",
    company: "",
    birthdate: "",
    email: "",
    phone_number: "",
    zip_code: ""
  },
  tax_info: {},
  guest_list: [],
  save_information: true
};
