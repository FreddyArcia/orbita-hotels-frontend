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
    roomId: number,
    guestIndex: number,
    guestType: string,
  ) => {
    const guestList = propsContext?.formData?.guestList;
    const roomGuestIndex = guestList?.findIndex(
      (item) => item.roomId === roomId
    );

    if (roomGuestIndex === -1) {
      const newGuest: GuestsType = {
        guestsId: guestIndex,
        [label]: newValue,
        guestType: guestType,
      };
      const newRoomGuests = { roomId: roomId, guests: [newGuest] };
      const updatedGuestList = guestList
        ? [...guestList, newRoomGuests]
        : [newRoomGuests];
      propsContext?.upDateFormData({
        ...propsContext.formData,
        guestList: updatedGuestList,
      });
    } else {
      const updatedGuests = guestList ? guestList[roomGuestIndex ?? 0].guests : [];
      if (updatedGuests.length > guestIndex) {
        updatedGuests[guestIndex] = {
          ...updatedGuests[guestIndex],
          [label]: newValue,
        };
      } else {
        const newGuest: GuestsType = {
          guestsId: guestIndex,
          [label]: newValue,
          guestType: guestType,
        };
        updatedGuests.push(newGuest);
      }
      const updatedGuestList = guestList ? [...guestList] : [];
      updatedGuestList[roomGuestIndex ?? 0] = {
        ...updatedGuestList[roomGuestIndex ?? 0],
        guests: updatedGuests,
      };
      propsContext?.upDateFormData({
        ...propsContext.formData,
        guestList: updatedGuestList,
      });
    }
  };

  return updateGuestList;
};

export default useUpdatedGuestList;
