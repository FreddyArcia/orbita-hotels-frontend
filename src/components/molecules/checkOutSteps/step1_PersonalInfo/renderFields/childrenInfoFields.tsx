import { GridAtom, InputTextAtom, LabelAtom } from "../../../../atoms";
import useUpdatedGuestList from "../hook/updatedGuestList";
interface ChildrenInfoFieldsType {
  guestIndex: number;
  roomId: number;
}
export const ChildrenInfoFields = ({
  guestIndex,
  roomId,
}: ChildrenInfoFieldsType) => {
  const updateGuestList = useUpdatedGuestList();

  const handleInputChange = (newValue: any, label: string) => {
    updateGuestList(newValue, label, roomId, guestIndex, "child");
  };

  return (
    <GridAtom gap={1}>
      <GridAtom direction="row" gap={4} style={{ maxWidth: 1000 }}>
        <GridAtom style={{ flex: "calc(25% - 24px)" }}>
          <LabelAtom htmlFor={`ihc_name_${roomId}_${guestIndex}`}>Nome</LabelAtom>
          <InputTextAtom
            id={`ihc_name_${roomId}_${guestIndex}`}
            type="text"
            placeholder="e.g. João"
            defaultValue={""}
            onChangeCallback={(e) => {
              handleInputChange(e as string, "name");
            }}
          />
        </GridAtom>

        <GridAtom style={{ flex: "calc(25% - 24px)" }}>
          <LabelAtom htmlFor={`ihc_lastName_${roomId}_${guestIndex}`}>Apellido</LabelAtom>
          <InputTextAtom
            id={`ihc_lastName_${roomId}_${guestIndex}`}
            type="text"
            placeholder="e.g. Santos"
            defaultValue={""}
            onChangeCallback={(e) => {
              handleInputChange(e as string, "lastName");
            }}
          />
        </GridAtom>

        <GridAtom style={{ flex: "calc(25% - 24px)" }}>
          <LabelAtom htmlFor={`ihc_birthDate_${roomId}_${guestIndex}`}>Data de Nascimento</LabelAtom>
          <InputTextAtom
            id={`ihc_birthDate_${roomId}_${guestIndex}`}
            type="date"
            placeholder="DD/MM/AAAA"
            defaultValue={""}
            onChangeCallback={(e) => {
              handleInputChange(e as string, "birthDate");
            }}
          />
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};
