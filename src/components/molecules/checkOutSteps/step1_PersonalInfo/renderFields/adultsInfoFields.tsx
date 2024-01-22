import { useContext } from "react";
import { GridAtom, InputTextAtom, LabelAtom } from "../../../../atoms";
import useUpdatedGuestList from "../hook/updatedGuestList";
import { FormContextType } from "../../../../organisms/checkOut/type";
import { CheckoutMainContext } from "../../../../organisms/checkOut";
import DatePicker, { DayValue } from "../../../modern-calendar-datepicker";
import calendarIcon from "../../../../../assets/icons/calendarIcon.svg";
import { handleDateFormat } from "../hook";

interface AdultsInfoFieldsType {
  guestIndex: number;
  room_id: number;
  room_name: string;
}

export const AdultsInfoFields = ({
  guestIndex,
  room_id,
  room_name,
}: AdultsInfoFieldsType) => {
  const propsContext = useContext<FormContextType | undefined>(
    CheckoutMainContext
  );

  const updateGuestList = useUpdatedGuestList();

  const handleInputChange = (newValue: any, label: string) => {
    updateGuestList(newValue, label, room_id, room_name, guestIndex, "adult");
  };

  const roomItem = propsContext?.formData?.guest_list?.find((item) => {
    if (item.room_id === room_id) {
      return item;
    }
  });
  const guestDataField = roomItem?.guests[guestIndex];

  return (
    <GridAtom gap={1}>
      <GridAtom direction="row" gap={4} style={{ maxWidth: 1000 }}>
        <GridAtom
          style={{ flex: "calc(25% - 24px)", maxWidth: "calc(25% - 24px)" }}
        >
          <LabelAtom htmlFor={`iha_name_${room_id}_${guestIndex}`}>
            Nome
          </LabelAtom>
          <InputTextAtom
            id={`iha_name_${room_id}_${guestIndex}`}
            type="text"
            placeholder="e.g. João"
            defaultValue={guestDataField?.name}
            onChangeCallback={(e) => {
              handleInputChange(e as string, "name");
            }}
          />
        </GridAtom>

        <GridAtom
          style={{ flex: "calc(25% - 24px)", maxWidth: "calc(25% - 24px)" }}
        >
          <LabelAtom htmlFor={`iha_last_name_${room_id}_${guestIndex}`}>
            Apellido
          </LabelAtom>
          <InputTextAtom
            id={`iha_last_name_${room_id}_${guestIndex}`}
            type="text"
            placeholder="e.g. Santos"
            defaultValue={guestDataField?.last_name}
            onChangeCallback={(e) => {
              handleInputChange(e as string, "last_name");
            }}
          />
        </GridAtom>

        <GridAtom
          nameClass="contentDatePicker"
          style={{ flex: "calc(25% - 24px)", maxWidth: "calc(25% - 24px)" }}
        >
          <LabelAtom htmlFor={`iha_birthdate_${room_id}_${guestIndex}`}>
            Data de Nascimento
          </LabelAtom>
          <DatePicker
            value={handleDateFormat(guestDataField?.birthdate!)}
            onChange={(value: DayValue) => {
              let decoder = `${value?.year}-${value?.month.toString().padStart(2, '0')}-${value?.day}`;
              console.log('DatePicker', decoder);
              handleInputChange(decoder as string, "birthdate");
            }}
            inputPlaceholder="DD/MM/AA"
            shouldHighlightWeekends
          />
          <img src={calendarIcon} className="icon" alt="calendar icon" />
        </GridAtom>

        <GridAtom
          style={{ flex: "calc(25% - 24px)", maxWidth: "calc(25% - 24px)" }}
        >
          <LabelAtom htmlFor={`iha_email_${room_id}_${guestIndex}`}>
            E-mail
          </LabelAtom>
          <InputTextAtom
            id={`iha_email_${room_id}_${guestIndex}`}
            type="mail"
            placeholder="e.g. orbita@orbitaviagens.com"
            defaultValue={guestDataField?.email}
            onChangeCallback={(e) => {
              handleInputChange(e as string, "email");
            }}
          />
        </GridAtom>

        <GridAtom
          style={{ flex: "calc(25% - 24px)", maxWidth: "calc(25% - 24px)" }}
        >
          <LabelAtom htmlFor={`iha_phone_number_${room_id}_${guestIndex}`}>
            Telefone
          </LabelAtom>
          <InputTextAtom
            id={`iha_phone_number_${room_id}_${guestIndex}`}
            type="text"
            placeholder="e.g. +351 253 924 243"
            defaultValue={guestDataField?.phone_number}
            onChangeCallback={(e) => {
              handleInputChange(e as string, "phone_number");
            }}
          />
        </GridAtom>

        <GridAtom
          style={{ flex: "calc(25% - 24px)", maxWidth: "calc(25% - 24px)" }}
        >
          <LabelAtom htmlFor={`iha_postcode_${room_id}_${guestIndex}`}>
            Código-Postal
          </LabelAtom>
          <InputTextAtom
            id={`iha_postcode_${room_id}_${guestIndex}`}
            type="text"
            placeholder="e.g. 1600-239"
            defaultValue={guestDataField?.postcode}
            onChangeCallback={(e) => {
              handleInputChange(e as string, "postcode");
            }}
          />
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};
