import { useContext, useState } from "react";
import ButtonAtom from "../../atoms/button";
import { Box, Grid } from "@mui/material";
import GridAtom from "../../atoms/grid";
import { DayValue } from "../modern-calendar-datepicker";
import { MainContext } from "../../organisms/comparatorForm";
import BookingInfoMolecule from "./bookingInfo";
import HotelInfoMolecule from "./hotelDetails";
import AllocationInfoModule from "./allocationInfo";
import { defaultDataForm } from "./defaultData";

type ComparatorFormMoleculeType = {
  fieldsData: any;
  setFieldsData: any;
  repeatComparator: boolean;
};
const ComparatorFormMolecule = ({
  fieldsData,
  setFieldsData,
  repeatComparator,
}: ComparatorFormMoleculeType) => {

  const propsContext = useContext(MainContext);

  const [checkInDate, setCheckInDate] = useState<DayValue>(null);
  const [checkOutDate, setCheckOutDate] = useState<DayValue>(null);
  const [cleanValue, setCleanValue] = useState(false);

  const [error, setError] = useState(false);

  const handlePesquisarClick = () => {
    console.log(fieldsData)
    setFieldsData({
      level: fieldsData.level ?? "",
      hotel: fieldsData.hotel ?? "",
      country: fieldsData.country ?? "",
      region: fieldsData.region ?? "",
      checkInDate: fieldsData.checkInDate ?? "",
      checkOutDate: fieldsData.checkOutDate ?? "",
      roomType: fieldsData.roomType ?? "",
      pensionType: fieldsData.pensionType,
      distribution: fieldsData.distribution,
    });

    if (
      !fieldsData.hotel ||
      !fieldsData.country ||
      !fieldsData.region ||
      !fieldsData.checkInDate ||
      !fieldsData.checkOutDate
    ) {
      setError(true);
      console.warn("Preencher os campos importantes.");
      return;
    }
    setError(false);

    propsContext?.upDateFormData(fieldsData);
  };

  const refreshPage = () => {
    setCheckInDate(null);
    setCheckOutDate(null);

    setCleanValue(true);
    setFieldsData(defaultDataForm);
    setInterval(() => {
      setCleanValue(false);
    }, 1000);
    propsContext?.upDateFormData(fieldsData);
  };

  return (
    <Box
      component="form"
      id="main_comparator_form"
      sx={{
        "& .MuiTextField-root": { m: 0, width: "100%" },
      }}
      noValidate={false}
      autoComplete="on"
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          handlePesquisarClick();
        }
      }}
    >
      {" "}
      <GridAtom gap={4}>
        <GridAtom>
          <BookingInfoMolecule
            cleanValue={cleanValue}
            name="reservation_type"
            defaultValue={fieldsData.level === "economic" ? 0 : 1} //0 is the first element
            onChangeCallback={(data: string) => {
              setFieldsData({ ...fieldsData, level: data });
            }}
          />
        </GridAtom>
        <GridAtom>
          <HotelInfoMolecule
            cleanValue={cleanValue}
            error={error}
            setFieldsData={setFieldsData}
            fieldsData={fieldsData}
            checkInDate={checkInDate!}
            setCheckInDate={setCheckInDate}
            checkOutDate={checkOutDate!}
            setCheckOutDate={setCheckOutDate}
          />
        </GridAtom>
        <GridAtom>
          <AllocationInfoModule
            fieldsData={fieldsData}
            cleanValue={cleanValue}
            repeatComparator={repeatComparator}
            onChangeCallback={(data: Array<any>) =>
              setFieldsData({ ...fieldsData, distribution: data })
            }
          />
        </GridAtom>
        <GridAtom>
          <GridAtom direction="row" justifyContent="flex-end">
            <Grid item p={1}>
              <ButtonAtom
                onClick={() => {
                  refreshPage();
                }}
                variant="outlined"
              >
                Limpar Formulário
              </ButtonAtom>
            </Grid>
            <Grid item p={1}>
              <ButtonAtom
                onClick={() => {
                  handlePesquisarClick();
                }}
              >
                Persquisar
              </ButtonAtom>
            </Grid>
          </GridAtom>
        </GridAtom>
      </GridAtom>
    </Box>
  );
};
export default ComparatorFormMolecule;
