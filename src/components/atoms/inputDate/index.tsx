import { FC } from "react";
import GridAtom from "../grid";
import LabelAtom from "../label";
import DatePicker from "../../molecules/modern-calendar-datepicker";
import "./style.css";
import calendarIcon from "../../../assets/icons/calendarIcon.svg";

export type DayValue = {
  day: number;
  month: number;
  year: number;
};

export type DateInputsProps = {
  checkInDate: DayValue;
  setCheckInDate: (date: DayValue | null) => void | null;
  checkOutDate: DayValue;
  setCheckOutDate: (date: DayValue | null) => void;
  setCheckInDateStr?: (country: string) => void;
  setCheckOutDateStr?: (country: string) => void;
};

const DateInputsAtom: FC<DateInputsProps> = ({
  checkInDate,
  setCheckInDate,
  checkOutDate,
  setCheckOutDate,
  setCheckInDateStr,
  setCheckOutDateStr,
}) => {
  const validate_date = () => {
    return true;
  };

  const handleDateChange = (
    value: DayValue,
    setDate: any,
    setDateStr: any,
  ) => {
    // Formato anterior const dateString = `${String(value.day).padStart(2, "0")}-${String(
    //   value.month
    // ).padStart(2, "0")}-${value.year}`;
    const dateStringDBA = `${value.year}-${String(value.month).padStart(
      2,
      "0"
    )}-${String(value.day).padStart(2, "0")}`;
    setDate(value);
    setDateStr(dateStringDBA);

    validate_date();
  };

  return (
    <GridAtom direction="row" lg={2.5} md={4} sm={6} xs={12} gap={2}>
      <GridAtom style={{ flex: "calc(50% - 8px)", width: "calc(50% - 8px)" }}>
        <LabelAtom htmlFor="ckeck_out_input" important={true}>
          Ckeck-in
        </LabelAtom>
        <DatePicker
          value={checkInDate}
          onChange={(value) =>
            handleDateChange(
              value!,
              setCheckInDate,
              setCheckInDateStr
            )
          }
          inputPlaceholder="DD/MM/AA"
          shouldHighlightWeekends
        />
        <img src={calendarIcon} className="icon" alt="calendar icon" />
      </GridAtom>
      <GridAtom style={{ flex: "calc(50% - 8px)", width: "calc(50% - 8px)" }}>
        <LabelAtom htmlFor="ckeck_out_input" important={true}>
          Ckeck-out
        </LabelAtom>
        <DatePicker
          value={checkOutDate}
          onChange={(value) =>
            handleDateChange(
              value!,
              setCheckOutDate,
              setCheckOutDateStr
            )
          }
          inputPlaceholder="DD/MM/AA"
          shouldHighlightWeekends
        />
        <img src={calendarIcon} className="icon" alt="calendar icon" />
      </GridAtom>
    </GridAtom>
  );
};

export default DateInputsAtom;
