import { GridAtom, TitleAtom, ButtonAtom, SelectAtom } from "../../atoms";
import ModeEditOutlineRoundedIcon from "@mui/icons-material/ModeEditOutlineRounded";
import { HotelSelectedType } from "../../../store/hotelSelectedAtom";
import { Distribution } from "../operatorRecommends/operatorCardResult/type";
import "./style.css";


type PreviewRoomDistMoleculeType = {
  editRooms: boolean;
  setEditRooms: any;
  data: HotelSelectedType;
};

const PreviewRoomDistMolecule = ({
  editRooms,
  setEditRooms,
  data,
}: PreviewRoomDistMoleculeType) => {
  const roomsDistributions = () => {
    return data.hotel.distributions.map((item: Distribution) => {
      let dataOption = `${item.rooms[0].price}€ - ${item.rooms[0].room_type}`;
      let childrenAgesList = item.children_ages
        .map((age: number) => {
          return age;
        })
        .join(" | ");

      let roomDistribution = `${
        item.number_of_adults ? item.number_of_adults + " Adultos" : ""
      }${item.number_of_adults && item.number_of_children ? ", " : ""} ${
        item.number_of_children
          ? item.number_of_children +
            " Crianças " +
            " (" +
            childrenAgesList +
            " anos)"
          : ""
      }`;

      return (
        <GridAtom key={item.id} direction="row" nameClass="PRDRow">
          <GridAtom nameClass="PRDColumn editField">
            {editRooms ? (
              <SelectAtom
                onChangeCallback={(data: string) => console.log(data)}
                placeholder={dataOption}
                options={[
                  { option: "1379.87 € - Premium com vista", value: "1" },
                  { option: "1379.87 € - Twin Room", value: "2" },
                ]}
              />
            ) : (
              <TitleAtom type="span">{dataOption}</TitleAtom>
            )}
          </GridAtom>
          <GridAtom nameClass="PRDColumn">
            <TitleAtom type="span">{roomDistribution}</TitleAtom>
          </GridAtom>
        </GridAtom>
      );
    });
  };

  return (
    <GridAtom nameClass="previewRoomDistribution" gap={2}>
      <GridAtom direction="row" nameClass="PRDRow titleHeader">
        <GridAtom nameClass="PRDColumn" direction="row">
          <TitleAtom type={"h3"}>
            Tipos de Quarto
            {!editRooms && (
              <ButtonAtom
                className="resetStyles"
                onClick={() => {
                  setEditRooms(true);
                }}
              >
                <ModeEditOutlineRoundedIcon className="iconTitle" />
              </ButtonAtom>
            )}
          </TitleAtom>
          {editRooms && (
            <GridAtom
              nameClass="BTNControls"
              direction="row"
              justifyContent="flex-end"
            >
              <ButtonAtom
                variant="outlined"
                onClick={() => {
                  setEditRooms(false);
                }}
                className="linkStyle"
              >
                Cancelar
              </ButtonAtom>
              <ButtonAtom
                variant="outlined"
                onClick={() => {
                  setEditRooms(false);
                }}
              >
                Guardar
              </ButtonAtom>
            </GridAtom>
          )}
        </GridAtom>
        <GridAtom nameClass="PRDColumn" direction="row">
          <TitleAtom type={"h3"}>Distribuição</TitleAtom>
        </GridAtom>
      </GridAtom>

      {roomsDistributions()}
    </GridAtom>
  );
};

export default PreviewRoomDistMolecule;
