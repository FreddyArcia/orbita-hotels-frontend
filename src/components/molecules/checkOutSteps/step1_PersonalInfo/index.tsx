import { useContext, useEffect } from "react";
import {
  GridAtom,
  TitleAtom,
  AccordionAtom,
  CheckBoxAtom,
} from "../../../atoms";
import {
  GuestsInfoFields,
  FinanceInfoFields,
  PersonalInfoFields,
} from "./renderFields";
import { Box } from "@mui/material";
import { useAtom } from "jotai";
import {
  HotelSelectedType,
  hotelSelectedDataAtom,
} from "../../../../store/hotelSelectedAtom";
import { Distribution } from "../../operatorRecommends/operatorCardResult/type";
import { CheckoutMainContext } from "../../../organisms/checkOut";
import {
  FormContextType,
  GuestListType,
} from "../../../organisms/checkOut/type";
import './style.css'

const PersonalInfoMolecule = () => {
  const [hotelSelectedData] = useAtom<HotelSelectedType>(hotelSelectedDataAtom);
  const distributions = hotelSelectedData?.hotel?.distributions;

  const propsContext = useContext<FormContextType | undefined>(
    CheckoutMainContext
  );

  useEffect(() => {
    if (
      distributions &&
      Array.isArray(distributions) &&
      distributions.length > 0
    ) {
      const newGuestList = distributions.reduce((acc, item: Distribution) => {
        // console.log('distributions', item)
        const existingGuestIndex = propsContext?.formData?.guestList?.findIndex(
          (guest) => guest.roomId === item.id
        );
        if (existingGuestIndex === -1) {
          const newGuestList: GuestListType = { roomId: item.id, guests: [] };

          acc.push(newGuestList);
        }
        return acc;
      }, []);
      if (newGuestList.length > 0) {
        propsContext?.upDateFormData({
          ...propsContext.formData,
          guestList: [
            ...(propsContext?.formData?.guestList ?? []),
            ...newGuestList,
          ],
        });
      }
    }
  }, [distributions]);

  useEffect(() => {
    propsContext?.upDateFormData({
      ...propsContext.formData,
      operatorId: hotelSelectedData.operator_id,
      hotelId: hotelSelectedData.hotel.hotel_id,
    });
  }, [hotelSelectedData.hotel.hotel_id, hotelSelectedData.operator_id]);

  const handlePesquisarClick = () => {
    console.log("handlePesquisarClick", propsContext?.formData);
  };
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
              checked={propsContext?.formData?.haveFinanceInfo}
              onChangeCallback={(e) => {
                propsContext?.upDateFormData({
                  ...propsContext?.formData,
                  haveFinanceInfo: e,
                });
              }}
              label="Inserir Informações Fiscais"
            />

            {propsContext?.formData?.haveFinanceInfo && (
              <FinanceInfoFields
                formData={propsContext?.formData}
                upDateFormData={propsContext?.upDateFormData}
              />
            )}

            <AccordionAtom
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
