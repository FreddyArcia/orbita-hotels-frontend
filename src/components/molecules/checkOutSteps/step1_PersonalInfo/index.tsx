import { useContext, useEffect } from "react";
import {
  GridAtom,
  TitleAtom,
  AccordionAtom,
  CheckBoxAtom,
} from "../../../atoms";
import {
  GuestsInfoFields,
  TaxInfoFields,
  PersonalInfoFields,
} from "./renderFields";
import { Box } from "@mui/material";
import { useAtom } from "jotai";
import {
  HotelSelectedType,
  hotelSelectedDataAtom,
} from "../../../../store/hotelSelectedAtom";
import { CheckoutMainContext } from "../../../organisms/checkOut";
import {
  FormContextType
} from "../../../organisms/checkOut/type";
import "./style.css";

const PersonalInfoMolecule = () => {
  const [hotelSelectedData] = useAtom<HotelSelectedType>(hotelSelectedDataAtom);
  // AJA const distributions = hotelSelectedData?.hotel?.distributions;

  const propsContext = useContext<FormContextType | undefined>(
    CheckoutMainContext
  );

  // AJA useEffect(() => {
  //   if (
  //     distributions &&
  //     Array.isArray(distributions) &&
  //     distributions.length > 0
  //   ) {
  //     const newGuestList = distributions.reduce((acc, item: Distribution) => {
  //       // console.log('distributions', item)
  //       const existingGuestIndex =
  //         propsContext?.formData?.guest_list?.findIndex(
  //           (guest) => guest.room_id === item.id
  //         );
  //       if (existingGuestIndex === -1) {
  //         const newGuestList: GuestListType = {
  //           room_id: item.id,
  //           room_name: item.rooms[0].room_type,
  //           guests: [],
  //         };
  //         acc.push(newGuestList);
  //       }
  //       return acc;
  //     }, []);
  //     if (newGuestList.length > 0) {
  //       propsContext?.upDateFormData({
  //         ...propsContext.formData,
  //         guest_list: [
  //           ...(propsContext?.formData?.guest_list ?? []),
  //           ...newGuestList,
  //         ],
  //       });
  //     }

      
  //   }
  // }, [distributions]);

  useEffect(() => {
    propsContext?.upDateFormData({
      ...propsContext.formData,
      operator_id: hotelSelectedData.operator_id,
      hotel_id: hotelSelectedData.hotel.hotel_id,
    });
  }, [hotelSelectedData.hotel.hotel_id, hotelSelectedData.operator_id]);

  const handlePesquisarClick = () => {
    console.log("handlePesquisarClick", propsContext?.formData);
  };
  const handleDefaultExpanded = () => {
    if(propsContext?.formData?.guest_list?.length){
      return true
    }
    return false 
  }
  return (
    <GridAtom gap={3}>
      <GridAtom>
        <TitleAtom type="h1">Informações Pessoais</TitleAtom>
      </GridAtom>
      <GridAtom direction="row" xs={12}>
        <Box
          component="form"
          id="personal_info_form"
          sx={{
            "& .MuiTextField-root": { m: 0, width: "100%" },
            width: "100%",
          }}
          noValidate={true}
          autoComplete="on"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault(); // Evitar que se envíe el formulario si está dentro de un formulario
              handlePesquisarClick();
            }
          }}
        >
          <GridAtom gap={4}>
            <PersonalInfoFields
              formData={propsContext?.formData}
              upDateFormData={propsContext?.upDateFormData!}
            />

            <CheckBoxAtom
              checked={propsContext?.formData?.have_tax_info}
              onChangeCallback={(e) => {
                propsContext?.upDateFormData({
                  ...propsContext?.formData,
                  have_tax_info: e,
                });
              }}
              label="Inserir Informações Fiscais"
            />

            {propsContext?.formData?.have_tax_info && (
              <TaxInfoFields
                formData={propsContext?.formData}
                upDateFormData={propsContext?.upDateFormData}
              />
            )}

            <AccordionAtom
              defaultExpanded={handleDefaultExpanded()}
              data={[
                {
                  id: "Informações de Hóspedes",
                  header: (
                    <TitleAtom type="h2">
                      Informações de Hóspedes{" "}
                      <span style={{ fontWeight: 400, color: "#939498" }}>
                        (opcional)
                      </span>{" "}
                    </TitleAtom>
                  ),
                  content: (
                    <GridAtom gap={5} style={{ marginTop: 16 }}>
                      <GuestsInfoFields {...hotelSelectedData} />
                    </GridAtom>
                  ),
                },
              ]}
            />
          </GridAtom>
        </Box>
      </GridAtom>
    </GridAtom>
  );
};

export default PersonalInfoMolecule;
