import {
  DividingLineAtom,
  GridAtom,
  SortedListsAtom,
  TitleAtom,
} from "../../../atoms";

export const BookingInfoMolecule = () => {
  const holderInfoData = [
    { name: "Nome", itemText: "João Santos" },
    { name: "Empresa", itemText: "Raceland" },
    { name: "Data de Nascimento", itemText: "20/05/1995" },
    { name: "Email", itemText: "joaosantos@gmail.com" },
    { name: "Telefone", itemText: "+351 912456728" },
    { name: "Código-Postal", itemText: "4445-245" },
  ];
  const establishmentInfoData = [
    { name: "Tipo de estabelecimento", itemText: "Hotel" },
    { name: "Estabelecimento", itemText: "Nome do Hotel" },
    { name: "Morada", itemText: "Calle Juanelo, 24, Centro, 28012 Madrid, Spain" },
    { name: "Contacto", itemText: "+34660190335" },
    { name: "Check-in", itemText: "09/09/2023" },
    { name: "Check-out", itemText: "13/09/2023" },
  ];
  return (
    <GridAtom gap={2}>
      <TitleAtom type="h2">Informações de Reserva</TitleAtom>
      <GridAtom direction="row" gap={10}>
        <GridAtom style={{ flex: "none", width: "initial" }} gap={2}>
          <GridAtom style={{ width: "50%" }} gap={0.5}>
            <TitleAtom type="h4" style={{ color: "#397189" }}>
              Titular
            </TitleAtom>
            <DividingLineAtom orientation="h" />
          </GridAtom>
          <SortedListsAtom data={holderInfoData} />
        </GridAtom>
        <GridAtom style={{ flex: "none", width: "initial" }} gap={2}>
          <GridAtom style={{ width: "50%" }} gap={0.5}>
            <TitleAtom type="h4" style={{ color: "#397189" }}>
              Estabelecimento
            </TitleAtom>
            <DividingLineAtom orientation="h" />
          </GridAtom>
          <SortedListsAtom data={establishmentInfoData} />
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};
