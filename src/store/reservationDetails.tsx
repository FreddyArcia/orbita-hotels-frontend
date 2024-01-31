import { atom } from "jotai";
import { defaultDataForm } from "../components/molecules/comparatorForm/defaultData";

const initialValue = JSON.parse(localStorage.getItem('reservationDetailsData') ?? JSON.stringify(defaultDataForm));

export const newReservationDetailsDataAtom = atom(initialValue);