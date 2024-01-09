import { atom } from 'jotai'

export type HotelSelectedType = {
  operator: string,
  hotel: {
    hotel_name: string,
    image: string,
    localization: string,
    description: string,
    distributions: Array<any>,
    stars: number,
    price: number,
  },
  pensao: string,
  checkinCheckout: string,
  cancellationDate: string,
};
const defaultHotelSelectedData: HotelSelectedType = {
  operator: "",
  hotel: {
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
