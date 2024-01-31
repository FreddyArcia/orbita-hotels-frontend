import { useEffect } from "react";
import { GridAtom, SortedListsAtom, TitleAtom } from "../../../atoms";

export const GeneralInfoMolecule = ({data}: any) => {

  useEffect(()=> {
    console.log('\n[GeneralInfoMolecule]', data)
  }, [data])
  
  // const generalInfoData = [
  //   {name: 'Número de Referência DataSync', itemText: '2909924'},
  //   {name: 'Número de Referência da Operadora', itemText: '8867435-at21gre-1233oq'},
  //   {name: 'Operadora', itemText: 'Tour10'},
  //   {name: 'Data de criação de reserva', itemText: '14/09/23'},
  //   {name: 'Estado', itemText: 'Ativo'},
  // ];

  return (
    <GridAtom gap={2}>
      <TitleAtom type="h2">Informações Gerais</TitleAtom>
      <GridAtom>
        <SortedListsAtom data={data}/>
      </GridAtom>
    </GridAtom>
  );
};
