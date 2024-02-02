import {
  DividingLineAtom,
  GridAtom,
  SortedListsAtom,
  TitleAtom,
} from "../../../atoms";
import { setDataGByRI, setDataRI } from "../hook/dataFormatting";

const GuestsInfoMolecule = ({ data }: any) => {
  console.log("[GuestsInfoMolecule]", data);
  return (
    <GridAtom gap={2} style={{ flex: "none", width: "auto", minWidth: 300 }}>
      <GridAtom style={{ width: "50%" }} gap={0.5}>
        <TitleAtom type="h4">
          <strong>Adulto 1</strong>
        </TitleAtom>
      </GridAtom>
      <SortedListsAtom data={data} />
    </GridAtom>
  );
};

const RoomInfoMolecule = ({ key, data, guests }: any) => {
  return (
    <GridAtom key={key} direction="row" gap={10} style={{ width: "100%", flex: "100%" }}>
      <GridAtom style={{ flex: "none" }} gap={4}>
        <GridAtom gap={2}>
          <GridAtom style={{ width: "40%" }} gap={0.5}>
            <TitleAtom type="h4" style={{ color: "#397189" }}>
              Double Room
            </TitleAtom>
            <DividingLineAtom orientation="h" />
          </GridAtom>
          <SortedListsAtom data={data} />
        </GridAtom>
        <GridAtom
          gap={7}
          style={{ flexFlow: "wrap" }}
          justifyContent="flex-start"
        >
          {guests.map((guest: any) => {
            return (
              <div key={guest.guest_id}>
                <GuestsInfoMolecule data={setDataGByRI(guest)} />
              </div>
            );
          })}
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};

export const RoomsGuestsInfoMolecule = ({ data }: any) => {
  return (
    <GridAtom gap={2}>
      <TitleAtom type="h2">Informações do Quarto e Hóspedes</TitleAtom>
      {data.map((room: any) => {
        return (
          <RoomInfoMolecule
            key={room.room_id}
            data={setDataRI(room)}
            guests={room.guests}
          />
        );
      })}
    </GridAtom>
  );
};
