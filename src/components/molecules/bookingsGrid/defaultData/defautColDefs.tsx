export const defautColDefs = [
  {
    field: "reserva",
    sortable: true,
    headerName: "Reserva",
    cellClass: 'customCell'
  },
  {
    field: "referencia",
    sortable: true,
    headerName: "N. de Referência",
    cellClass: 'customCell'
  },
  {
    field: "estado",
    sortable: true,
    headerName: "Estado",
    cellClass: 'customCell',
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
    field: "titular",
    sortable: true,
    headerName: "Titular",
    cellClass: 'customCell',
  },
  {
    field: "check_in",
    sortable: true,
    headerName: "Check-in",
    cellClass: 'customCell',
  },
  {
    field: "check_out",
    sortable: true,
    headerName: "Check-out",
    cellClass: 'customCell',
  },
  {
    field: "cancelamento",
    sortable: true,
    headerName: "Cancelamento até",
    cellClass: 'customCell',
  }
];
