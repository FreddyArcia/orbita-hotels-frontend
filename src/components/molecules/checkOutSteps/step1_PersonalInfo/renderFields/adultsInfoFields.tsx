import { GridAtom, InputTextAtom, LabelAtom } from "../../../../atoms";
import useUpdatedGuestList from "../hook/updatedGuestList";

interface AdultsInfoFieldsType {
  guestIndex: number;
  roomId: number;
}

export const AdultsInfoFields = ({
  guestIndex,
  roomId,
}: AdultsInfoFieldsType) => {
  const updateGuestList = useUpdatedGuestList();

  const handleInputChange = (newValue: any, label: string) => {
    updateGuestList(newValue, label, roomId, guestIndex, "adult");
  };

  return (
    <GridAtom gap={1}>
      <GridAtom direction="row" gap={4} style={{ maxWidth: 1000 }}>
        <GridAtom
          style={{ flex: "calc(25% - 24px)", maxWidth: "calc(25% - 24px)" }}
        >
          <LabelAtom htmlFor={`iha_name_${roomId}_${guestIndex}`}>
            Nome
          </LabelAtom>
          <InputTextAtom
            id={`iha_name_${roomId}_${guestIndex}`}
            type="text"
            placeholder="e.g. João"
            defaultValue={""}
            onChangeCallback={(e) => {
              handleInputChange(e as string, "name");
            }}
          />
        </GridAtom>

        <GridAtom
          style={{ flex: "calc(25% - 24px)", maxWidth: "calc(25% - 24px)" }}
        >
          <LabelAtom htmlFor={`iha_lastname_${roomId}_${guestIndex}`}>
            Apellido
          </LabelAtom>
          <InputTextAtom
            id={`iha_lastname_${roomId}_${guestIndex}`}
            type="text"
            placeholder="e.g. Santos"
            defaultValue={""}
            onChangeCallback={(e) => {
              handleInputChange(e as string, "lastName");
            }}
          />
        </GridAtom>

        <GridAtom
          style={{ flex: "calc(25% - 24px)", maxWidth: "calc(25% - 24px)" }}
        >
          <LabelAtom htmlFor={`iha_birthDate_${roomId}_${guestIndex}`}>
            Data de Nascimento
          </LabelAtom>
          <InputTextAtom
            id={`iha_birthDate_${roomId}_${guestIndex}`}
            type="date"
            placeholder="DD/MM/AAAA"
            defaultValue={""}
            onChangeCallback={(e) => {
              handleInputChange(e as string, "birthDate");
            }}
          />
        </GridAtom>

        <GridAtom
          style={{ flex: "calc(25% - 24px)", maxWidth: "calc(25% - 24px)" }}
        >
          <LabelAtom htmlFor={`iha_email_${roomId}_${guestIndex}`}>E-mail</LabelAtom>
          <InputTextAtom
            id={`iha_email_${roomId}_${guestIndex}`}
            type="mail"
            placeholder="e.g. orbita@orbitaviagens.com"
            defaultValue={""}
            onChangeCallback={(e) => {
              handleInputChange(e as string, "email");
            }}
          />
        </GridAtom>

        <GridAtom
          style={{ flex: "calc(25% - 24px)", maxWidth: "calc(25% - 24px)" }}
        >
          <LabelAtom htmlFor={`iha_phone_${roomId}_${guestIndex}`}>Telefone</LabelAtom>
          <InputTextAtom
            id={`iha_phone_${roomId}_${guestIndex}`}
            type="text"
            placeholder="e.g. +351 253 924 243"
            defaultValue={""}
            onChangeCallback={(e) => {
              handleInputChange(e as string, "phone");
            }}
          />
        </GridAtom>

        <GridAtom
          style={{ flex: "calc(25% - 24px)", maxWidth: "calc(25% - 24px)" }}
        >
          <LabelAtom htmlFor={`iha_zipCode_${roomId}_${guestIndex}`}>
            Código-Postal
          </LabelAtom>
          <InputTextAtom
            id={`iha_zipCode_${roomId}_${guestIndex}`}
            type="text"
            placeholder="e.g. 1600-239"
            defaultValue={""}
            onChangeCallback={(e) => {
              handleInputChange(e as string, "zipCode");
            }}
          />
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};
