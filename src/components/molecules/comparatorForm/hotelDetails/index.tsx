import GridAtom from "../../../atoms/grid";
import InputTextAtom from "../../../atoms/inputText";
import LabelAtom from "../../../atoms/label";
import SelectAtom from "../../../atoms/select";
import { ComparatorFormData } from "../../../organisms/comparatorForm";
import TitleAtom from "../../../atoms/title";
import DateInputsAtom, { DayValue } from "../../../atoms/inputDate";

type HousingInfoMoleculeType = {
  cleanValue?: boolean;
  error?: boolean;
  setFormData?: any;
  formData?: ComparatorFormData;
  checkInDate: DayValue;
  setCheckInDate: (date: DayValue | null) => void | null;
  checkOutDate: DayValue;
  setCheckOutDate?: (date: DayValue | null) => void;
};

const HotelInfoMolecule = ({
  cleanValue,
  error,
  setFormData,
  formData,
  checkInDate,
  setCheckInDate,
  checkOutDate,
  setCheckOutDate,
}: HousingInfoMoleculeType) => {
  const pension_type_options = [
    { option: "Pequeno-almoço", value: "BB" },
    { option: "Meia pensão", value: "HB" },
    { option: "Só alojamento", value: "RO" },
    { option: "Pensão completa", value: "FB" },
    { option: "Tudo incluído", value: "AI" },
  ];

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
            onChangeCallback={(value: string | number) =>
              setFormData({ ...formData, hotel: value })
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
            onChangeCallback={(value: string | number) =>
              setFormData({ ...formData, country: value })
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
            onChangeCallback={(value: string | number) =>
              setFormData({ ...formData, region: value })
            }
          />
        </GridAtom>
        <DateInputsAtom
          checkInDate={checkInDate}
          setCheckInDate={setCheckInDate}
          checkOutDate={checkOutDate}
          setCheckOutDate={setCheckOutDate!}
          setCheckInDateStr={(data: string) =>
            setFormData({ ...formData, checkInDate: data })
          }
          setCheckOutDateStr={(data: string) =>
            setFormData({ ...formData, checkOutDate: data })
          }
        />
        <GridAtom lg={6.15} md={4} sm={6}>
          <LabelAtom htmlFor="room_type_input">Tipo de Alojamento</LabelAtom>
          <InputTextAtom
            cleanValue={cleanValue}
            id="room_type_input"
            placeholder="e.g. Portugal"
            onChangeCallback={(value: string | number) =>
              setFormData({ ...formData, roomType: value })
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
            onChangeCallback={(value: string) =>
              setFormData({ ...formData, pensionType: value })
            }
          />
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};

export default HotelInfoMolecule;
