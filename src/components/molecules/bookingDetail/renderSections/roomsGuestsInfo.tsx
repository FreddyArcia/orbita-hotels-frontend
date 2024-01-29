import {
  DividingLineAtom,
  GridAtom,
  SortedListsAtom,
  TitleAtom,
} from "../../../atoms";

const GuestsInfoMolecule = () => {
  const guestInfoData = [
    { name: "Nome", itemText: "João Santos" },
    { name: "Data de Nascimento", itemText: "20/05/1995" },
    { name: "Email", itemText: "joaosantos@gmail.com" },
    { name: "Telefone", itemText: "+351 912456728" },
    { name: "Código-Postal", itemText: "4445-245" },
  ];

  return (
    <GridAtom gap={2} style={{ flex: "none", width: "auto", minWidth: 300 }}>
      <GridAtom style={{ width: "50%" }} gap={0.5}>
        <TitleAtom type="h4">
          <strong>Adulto 1</strong>
        </TitleAtom>
      </GridAtom>
      <SortedListsAtom data={guestInfoData} />
    </GridAtom>
  );
};

const RoomInfoMolecule = () => {
    const roomInfoData = [
        { name: "ID DataSync do quarto", itemText: "33240-5426540-3424" },
        { name: "Regime", itemText: "Pequeno-almoço incluído" },
        { name: "Preço", itemText: "1379.87 €" },
        { name: "Comentários", itemText: "Informação adicional sobre quarto" },
      ];
  
    return (
        <GridAtom direction="row" gap={10}>
        <GridAtom style={{ flex: "none" }} gap={4}>
          <GridAtom gap={2}>
            <GridAtom style={{ width: "40%" }} gap={0.5}>
              <TitleAtom type="h4" style={{ color: "#397189" }}>
                Double Room
              </TitleAtom>
              <DividingLineAtom orientation="h" />
            </GridAtom>
            <SortedListsAtom data={roomInfoData} />
          </GridAtom>
          <GridAtom
            gap={7}
            style={{ flexFlow: "wrap" }}
            justifyContent="flex-start"
          >
            <GuestsInfoMolecule />
          </GridAtom>
        </GridAtom>
      </GridAtom>
    );
  };

export const RoomsGuestsInfoMolecule = () => {
  return (
    <GridAtom gap={2}>
      <TitleAtom type="h2">Informações do Quarto e Hóspedes</TitleAtom>
      <RoomInfoMolecule />
    </GridAtom>
  );
};
