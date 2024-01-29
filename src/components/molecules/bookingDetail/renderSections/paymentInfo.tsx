import { GridAtom, SortedListsAtom, TitleAtom } from "../../../atoms";

export const PaymentInfoMolecule = () => {
  const generalInfoData = [
    { name: "Preço", itemText: "4139.61 €" },
    { name: "Valor Pendente", itemText: "00.00 €" },
    { name: "Tipo de Pagamento", itemText: "Multibanco" }
  ];

  return (
    <GridAtom gap={2}>
      <TitleAtom type="h2">Informações de Pagamento</TitleAtom>
      <GridAtom>
        <SortedListsAtom data={generalInfoData} />
      </GridAtom>
    </GridAtom>
  );
};
