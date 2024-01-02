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
    maxWidth: 90,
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
    maxWidth: 119,
    sortable: true,
    headerName: "Estado",
  },
  {
    field: "hotel",
    maxWidth: 200,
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
