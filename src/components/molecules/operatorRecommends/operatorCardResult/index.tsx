import { useEffect, useState } from "react";

import { useAtom } from "jotai";
import { comparatorIdAtom } from "../../../../store";
import { apiComparatorGetResults } from "../../../../api/apiQuery";
import { testData } from "./testData";
import { OperatorDataItemType } from "./type";
import RenderCards from "./renderCards";

const OpetarorCardResultMolecule = () => {
  const [comparatorId] = useAtom(comparatorIdAtom);
  const [operatorData, setOperatorData] = useState<OperatorDataItemType[]>([]);
  
  useEffect(() => {
    const getOperatorsApi = async (comparatorId: any) => {
      try {
        const result = await apiComparatorGetResults(comparatorId);
        console.log("[1 getOperatorsApi result]", result);

        setOperatorData(result);
      } catch (err) {
        console.log(err);
      }
    };
    if (comparatorId && import.meta.env.MODE !== "development") {
      getOperatorsApi(comparatorId);
    } else if(import.meta.env.MODE === "development") {
      setOperatorData(testData)
    }
  }, [comparatorId]);

  return (
    <>
      {operatorData.map((item: any) => (
        <RenderCards key={item.id} {...item} />
      ))}
    </>
  );
};

export default OpetarorCardResultMolecule;
