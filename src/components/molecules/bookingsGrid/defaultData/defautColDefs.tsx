import { ButtonAtom } from "../../../atoms";

export const defautColDefs = [
  {
    field: "action",
    cellRenderer: () => {
      return (
        <ButtonAtom
          className="linkStyle"
          variant={"outlined"}
          onClick={() => {}}
        >
          Repetir
        </ButtonAtom>
      );
    },
    maxWidth: 85,
    sortable: true,
    headerName: "",
  },
  {
    field: "time",
    maxWidth: 80,
    sortable: true,
    headerName: "",
  },
  {
    field: "estado",
    maxWidth: 144,
    sortable: true,
    headerName: "Estado",
    cellStyle: (params: any) => {
      if (params.value === "Em processo") {
        return { color: "#8C763E" };
      } else if (params.value === "Completo") {
        return { color: "#4992B1" };
      } else if (params.value === "Error") {
        return { color: "#ff0000" };
      } else {
        return { color: "#5E6D76" };
      }
    },
  },
  {
    field: "hotel",
    maxWidth: 180,
    sortable: true,
    headerName: "Hotel",
  },
  {
    field: "local",
    maxWidth: 180,
    sortable: true,
    headerName: "Local",
  },
  {
    field: "pensao",
    maxWidth: 180,
    sortable: true,
    headerName: "Pensāo",
  },
  {
    field: "reserva",
    maxWidth: 130,
    sortable: true,
    headerName: "Reserva",
  },
  {
    field: "checkinCheckout",
    sortable: true,
    headerName: "Check-in / Check-out",
    maxWidth: 205,
  },
  {
    field: "distribuicao",
    sortable: true,
    headerName: "Distribuição",
    minWidth: 255,
  },
];
