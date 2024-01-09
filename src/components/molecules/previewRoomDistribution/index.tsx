import { GridAtom, TitleAtom, ButtonAtom, SelectAtom } from "../../atoms";
import ModeEditOutlineRoundedIcon from "@mui/icons-material/ModeEditOutlineRounded";
import "./style.css";

type PreviewRoomDistMoleculeType = {
  editRooms: boolean;
  setEditRooms: any;
};

const PreviewRoomDistMolecule = ({
  editRooms,
  setEditRooms,
}: PreviewRoomDistMoleculeType) => {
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

      <GridAtom direction="row" nameClass="PRDRow">
        <GridAtom nameClass="PRDColumn editField">
          {editRooms ? (
            <SelectAtom
              onChangeCallback={(data: string) => console.log(data)}
              placeholder="1379.87 € - Double Room"
              options={[
                { option: "1379.87 € - Premium com vista", value: "1" },
                { option: "1379.87 € - Twin Room", value: "2" },
              ]}
            />
          ) : (
            <TitleAtom type="span">1379.87 € - Double Room</TitleAtom>
          )}
        </GridAtom>
        <GridAtom nameClass="PRDColumn">
          <TitleAtom type="span">
            2 Adultos; 2 Crianças (11 | 03 anos)
          </TitleAtom>
        </GridAtom>
      </GridAtom>

      <GridAtom direction="row" nameClass="PRDRow">
        <GridAtom nameClass="PRDColumn editField">
          {editRooms ? (
            <SelectAtom
              onChangeCallback={(data: string) => console.log(data)}
              placeholder="1379.87 € - Premium com vista"
              options={[
                { option: "1379.87 € - Double Room", value: "1" },
                { option: "1379.87 € - Twin Room", value: "2" },
              ]}
            />
          ) : (
            <TitleAtom type="span">1379.87 € - Premium com vista</TitleAtom>
          )}
        </GridAtom>
        <GridAtom nameClass="PRDColumn">
          <TitleAtom type="span">1 Adulto</TitleAtom>
        </GridAtom>
      </GridAtom>

      <GridAtom direction="row" nameClass="PRDRow">
        <GridAtom nameClass="PRDColumn editField">
          {editRooms ? (
            <SelectAtom
              onChangeCallback={(data: string) => console.log(data)}
              placeholder="1379.87 € - Twin Room"
              options={[
                { option: "1379.87 € - Double Room", value: "1" },
                { option: "1379.87 € - Premium com vista", value: "2" },
              ]}
            />
          ) : (
            <TitleAtom type="span">1379.87 € - Twin Room</TitleAtom>
          )}
        </GridAtom>
        <GridAtom nameClass="PRDColumn">
          <TitleAtom type="span">1 Adulto</TitleAtom>
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};

export default PreviewRoomDistMolecule;
