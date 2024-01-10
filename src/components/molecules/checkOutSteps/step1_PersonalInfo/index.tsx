import { useContext } from "react";
import {
  GridAtom,
  TitleAtom,
  AccordionAtom,
  CheckBoxAtom,
} from "../../../atoms";
import { MainContext } from "..";
import {
  ChildrenInfoFields,
  FinanceInfoFields,
  GuestsInfoFields,
  PersonalInfoFields,
} from "./renderFields";
import { Box } from "@mui/material";
import { useAtom } from "jotai";
import {
  HotelSelectedType,
  hotelSelectedDataAtom,
} from "../../../../store/hotelSelectedAtom";
import { Distribution } from "../../operatorRecommends/operatorCardResult/type";

const PersonalInfoMolecule = () => {
  const [hotelSelectedData] = useAtom<HotelSelectedType>(hotelSelectedDataAtom);

  const propsContext = useContext(MainContext);

  const handlePesquisarClick = () => {
    console.log("handlePesquisarClick", propsContext?.formData);
  };

  const renderGuestsInfoFields = (data: HotelSelectedType) => {
    return data?.hotel?.distributions.map((item: Distribution) => {
      return (
        <GridAtom key={item.id} gap={3}>
          <GridAtom>
            <TitleAtom type="h2" style={{ color: "#397189" }}>
              {item.rooms[0].room_type}
            </TitleAtom>
          </GridAtom>
          {Array.from({ length: item.number_of_adults }, (_, index) => (
            <GridAtom gap={2} key={index}>
              <GridAtom>
                <TitleAtom type="h3">Adulto {index + 1}</TitleAtom>
              </GridAtom>
              <GuestsInfoFields
                formData={propsContext?.formData}
                upDateFormData={propsContext?.upDateFormData!}
              />
            </GridAtom>
          ))}
          {Array.from({ length: item.number_of_children }, (_, index) => (
            <GridAtom gap={2} key={index}>
              <GridAtom>
                <TitleAtom type="h3">Crianças {index + 1}</TitleAtom>
              </GridAtom>
              <ChildrenInfoFields
                formData={propsContext?.formData}
                upDateFormData={propsContext?.upDateFormData!}
              />
            </GridAtom>
          ))}
        </GridAtom>
      );
    });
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
          noValidate={false}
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
                      {renderGuestsInfoFields(hotelSelectedData)}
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
