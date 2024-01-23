import { atom } from 'jotai'

export type HotelSelectedType = {
  operator: string;
  search_result_id: number;
  hotel: {
    hotel_id: number;
    hotel_name: string;
    image: string;
    localization: string;
    description: string;
    distributions: Array<any>;
    stars: number;
    price: number;
  },
  pensao: string,
  checkinCheckout: string,
  cancellationDate: string,
};
const defaultHotelSelectedData: HotelSelectedType = {
  operator: "",
  search_result_id: 0,
  hotel: {
    hotel_id: 0,
    hotel_name: '',
    image: '',
    localization: '',
    description: '',
    distributions: [],
    stars: 0,
    price: 0,
  },
  pensao: "",
  checkinCheckout: "",
  cancellationDate: "",
};

const initialValue = JSON.parse(localStorage.getItem('hotelSelectedData') ?? JSON.stringify(defaultHotelSelectedData));

export const hotelSelectedDataAtom = atom(initialValue);
