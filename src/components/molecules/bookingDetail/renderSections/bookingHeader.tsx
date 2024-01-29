import { navigateTo } from "../../../../utils";
import { ButtonAtom, GridAtom, TitleAtom } from "../../../atoms";
import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";

export const BookingHeaderMolecule = () => {
  return (
    <GridAtom gap={2}>
      <GridAtom direction="row" justifyContent="space-between">
        <TitleAtom type="h1">Detalhes de Reserva</TitleAtom>
        <ButtonAtom
          variant="outlined"
          onClick={() => {
            navigateTo("/bookings");
          }}
          startIcon={
            <ArrowBackIosNewRoundedIcon
              style={{ width: 12, top: -1, position: "relative" }}
            />
          }
          className="linkStyle"
          style={{ padding: "0" }}
        >
          Voltar para comparador
        </ButtonAtom>
      </GridAtom>

      <GridAtom direction="row" gap={4}>
        <ButtonAtom
          variant="outlined"
          onClick={() => {
            navigateTo("/bookings");
          }}
          className="linkStyle"
          style={{ padding: "0" }}
        >
          Download de Detalhes de Reserva
        </ButtonAtom>
        <ButtonAtom
          variant="outlined"
          onClick={() => {
            navigateTo("/bookings");
          }}
          className="linkStyle"
          style={{ color: "#D82F39", padding: "0" }}
        >
          Cancelar Reserva
        </ButtonAtom>
      </GridAtom>
    </GridAtom>
  );
};
