import GridAtom from "../../../atoms/grid";
import InputTextAtom from "../../../atoms/inputText";
import LabelAtom from "../../../atoms/label";
import SelectAtom from "../../../atoms/select";
import { ComparatorFormData } from "../../../organisms/comparatorForm";
import TitleAtom from "../../../atoms/title";
import DateInputsAtom, { DayValue } from "../../../atoms/inputDate";
import { useEffect } from "react";

type HousingInfoMoleculeType = {
  cleanValue?: boolean;
  error?: boolean;
  setFieldsData?: any;
  fieldsData?: ComparatorFormData;
  checkInDate: DayValue;
  setCheckInDate: (date: DayValue | null) => void;
  checkOutDate: DayValue;
  setCheckOutDate: (date: DayValue | null) => void;
};

export const pension_type_options = [
  { option: "Pequeno-almoço", value: "BB" },
  { option: "Meia pensão", value: "HB" },
  { option: "Só alojamento", value: "RO" },
  { option: "Pensão completa", value: "FB" },
  { option: "Tudo incluído", value: "AI" },
];

const HotelInfoMolecule = ({
  cleanValue,
  error,
  setFieldsData,
  fieldsData,
  checkInDate,
  setCheckInDate,
  checkOutDate,
  setCheckOutDate,
}: HousingInfoMoleculeType) => {

  useEffect(() => {
    if (fieldsData?.checkInDate && fieldsData?.checkOutDate) {
      let newCheckInDate = new Date(fieldsData.checkInDate);
      let newCheckOutDate = new Date(fieldsData.checkOutDate);
      const newCheckInDateSrt = {
        day: newCheckInDate.getDate(),
        month: newCheckInDate.getMonth() + 1,
        year: newCheckInDate.getFullYear(),
      };
      const newCheckOutDateSrt = {
        day: newCheckOutDate.getDate(),
        month: newCheckOutDate.getMonth() + 1,
        year: newCheckOutDate.getFullYear(),
      };
      console.log(
        " check_in",
        fieldsData.checkInDate,
        newCheckInDate,
        newCheckInDateSrt,
        "\ncheck_out",
        fieldsData.checkOutDate,
        newCheckOutDate,
        newCheckOutDateSrt
      );
      setCheckInDate(newCheckInDateSrt);
      setCheckOutDate(newCheckOutDateSrt);
    }
  }, [fieldsData?.checkInDate, fieldsData?.checkOutDate]);

  return (
    <GridAtom direction="row" gap={3}>
      <GridAtom xs={12}>
        <TitleAtom type="h2">Detalhes da Acomomodaçāo</TitleAtom>
      </GridAtom>
      <GridAtom direction="row" gap={2}>
        <GridAtom lg={3} md={4} sm={4}>
          <LabelAtom htmlFor="hotel_input" important={true}>
            Hotel
          </LabelAtom>
          <InputTextAtom
            cleanValue={cleanValue}
            important={true}
            erroForm={error}
            id="hotel_input"
            placeholder="e.g. Riviera Hotel"
            defaultValue={fieldsData?.hotel}
            onChangeCallback={(value: string | number) =>
              setFieldsData({ ...fieldsData, hotel: value })
            }
          />
        </GridAtom>

        <GridAtom lg={3} md={4} sm={4}>
          <LabelAtom htmlFor="country_input" important={true}>
            País
          </LabelAtom>
          <InputTextAtom
            cleanValue={cleanValue}
            important={true}
            erroForm={error}
            id="country_input"
            placeholder="e.g. Riviera Hotel"
            defaultValue={fieldsData?.country}
            onChangeCallback={(value: string | number) =>
              setFieldsData({ ...fieldsData, country: value })
            }
          />
        </GridAtom>

        <GridAtom lg={3} md={4} sm={4}>
          <LabelAtom htmlFor="region_input" important={true}>
            Regiāo
          </LabelAtom>
          <InputTextAtom
            cleanValue={cleanValue}
            important={true}
            erroForm={error}
            id="region_input"
            placeholder="e.g. Portugal"
            defaultValue={fieldsData?.region}
            onChangeCallback={(value: string | number) =>
              setFieldsData({ ...fieldsData, region: value })
            }
          />
        </GridAtom>
        <DateInputsAtom
          checkInDate={checkInDate}
          setCheckInDate={setCheckInDate}
          checkOutDate={checkOutDate}
          setCheckOutDate={setCheckOutDate}
          setCheckInDateStr={(data: string) =>
            setFieldsData({ ...fieldsData, checkInDate: data })
          }
          setCheckOutDateStr={(data: string) =>
            setFieldsData({ ...fieldsData, checkOutDate: data })
          }
        />
        <GridAtom lg={6.15} md={4} sm={6}>
          <LabelAtom htmlFor="room_type_input">Tipo de Alojamento</LabelAtom>
          <InputTextAtom
            cleanValue={cleanValue}
            id="room_type_input"
            placeholder="e.g. Portugal"
            defaultValue={fieldsData?.roomType}
            onChangeCallback={(value: string | number) =>
              setFieldsData({ ...fieldsData, roomType: value })
            }
          />
        </GridAtom>
        <GridAtom lg={3} md={4} sm={6}>
          <LabelAtom htmlFor="pension_type_select">Regime Pensāo</LabelAtom>
          <SelectAtom
            cleanValue={cleanValue}
            id="pension_type_select"
            placeholder="Nenhum"
            options={pension_type_options}
            defaultValue={fieldsData?.pensionType}
            onChangeCallback={(value: string) =>
              setFieldsData({ ...fieldsData, pensionType: value })
            }
          />
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};

export default HotelInfoMolecule;
