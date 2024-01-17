import { useContext } from "react";
import {
  FormContextType,
  GuestsType,
} from "../../../../organisms/checkOut/type";
import { CheckoutMainContext } from "../../../../organisms/checkOut";

const useUpdatedGuestList = () => {
  const propsContext = useContext<FormContextType | undefined>(
    CheckoutMainContext
  );

  const updateGuestList = (
    newValue: string,
    label: string,
    room_id: number,
    room_name: string,
    guestIndex: number,
    guest_type: string,
  ) => {
    const guest_list = propsContext?.formData?.guest_list;
    const roomGuestIndex = guest_list?.findIndex(
      (item) => item.room_id === room_id
    );

    if (roomGuestIndex === -1) {
      const newGuest: GuestsType = {
        guests_id: guestIndex,
        [label]: newValue,
        guest_type: guest_type,
      };
      const newRoomGuests = { room_id: room_id, guests: [newGuest], room_name: room_name};
      const updatedGuestList = guest_list
        ? [...guest_list, newRoomGuests]
        : [newRoomGuests];
      propsContext?.upDateFormData({
        ...propsContext.formData,
        guest_list: updatedGuestList,
      });
    } else {
      const updatedGuests = guest_list ? guest_list[roomGuestIndex ?? 0].guests : [];
      if (updatedGuests.length > guestIndex) {
        updatedGuests[guestIndex] = {
          ...updatedGuests[guestIndex],
          [label]: newValue,
        };
      } else {
        const newGuest: GuestsType = {
          guests_id: guestIndex,
          [label]: newValue,
          guest_type: guest_type,
        };
        updatedGuests.push(newGuest);
      }
      const updatedGuestList = guest_list ? [...guest_list] : [];
      updatedGuestList[roomGuestIndex ?? 0] = {
        ...updatedGuestList[roomGuestIndex ?? 0],
        guests: updatedGuests,
      };
      propsContext?.upDateFormData({
        ...propsContext.formData,
        guest_list: updatedGuestList,
      });
    }
  };

  return updateGuestList;
};

export default useUpdatedGuestList;
