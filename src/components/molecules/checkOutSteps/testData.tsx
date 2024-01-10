import { DataFormType } from "./type";

export const defaultDataForm: DataFormType = {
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
      company: "",
      country: "",
      city: "",
      address: "",
      zipCode: "",
    },
    guests: [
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