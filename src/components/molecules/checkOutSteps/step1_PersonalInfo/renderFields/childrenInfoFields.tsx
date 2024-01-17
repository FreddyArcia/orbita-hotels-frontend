import { useContext } from "react";
import { GridAtom, InputTextAtom, LabelAtom } from "../../../../atoms";
import useUpdatedGuestList from "../hook/updatedGuestList";
import { FormContextType } from "../../../../organisms/checkOut/type";
import { CheckoutMainContext } from "../../../../organisms/checkOut";
interface ChildrenInfoFieldsType {
  guestIndex: number;
  room_id: number;
  room_name: string
}
export const ChildrenInfoFields = ({
  guestIndex,
  room_id,
  room_name
}: ChildrenInfoFieldsType) => {
  const propsContext = useContext<FormContextType | undefined>(
    CheckoutMainContext
  );
  const updateGuestList = useUpdatedGuestList();

  const handleInputChange = (newValue: any, label: string) => {
    updateGuestList(newValue, label, room_id, room_name, guestIndex, "child");
  };
  const roomItem = propsContext?.formData?.guest_list?.find(item => {if(item.room_id === room_id) {return item}})
  const guestDataField = roomItem?.guests[guestIndex]

  return (
    <GridAtom gap={1}>
      <GridAtom direction="row" gap={4} style={{ maxWidth: 1000 }}>
        <GridAtom style={{ flex: "calc(25% - 24px)" }}>
          <LabelAtom htmlFor={`ihc_name_${room_id}_${guestIndex}`}>Nome</LabelAtom>
          <InputTextAtom
            id={`ihc_name_${room_id}_${guestIndex}`}
            type="text"
            placeholder="e.g. João"
            defaultValue={guestDataField?.name}
            onChangeCallback={(e) => {
              handleInputChange(e as string, "name");
            }}
          />
        </GridAtom>

        <GridAtom style={{ flex: "calc(25% - 24px)" }}>
          <LabelAtom htmlFor={`ihc_last_name_${room_id}_${guestIndex}`}>Apellido</LabelAtom>
          <InputTextAtom
            id={`ihc_last_name_${room_id}_${guestIndex}`}
            type="text"
            placeholder="e.g. Santos"
            defaultValue={guestDataField?.last_name}
            onChangeCallback={(e) => {
              handleInputChange(e as string, "last_name");
            }}
          />
        </GridAtom>

        <GridAtom style={{ flex: "calc(25% - 24px)" }}>
          <LabelAtom htmlFor={`ihc_birthdate_${room_id}_${guestIndex}`}>Data de Nascimento</LabelAtom>
          <InputTextAtom
            id={`ihc_birthdate_${room_id}_${guestIndex}`}
            type="date"
            placeholder="DD/MM/AAAA"
            defaultValue={guestDataField?.birthdate}
            onChangeCallback={(e) => {
              handleInputChange(e as string, "birthdate");
            }}
          />
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};
