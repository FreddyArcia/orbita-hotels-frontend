import { useMemo } from "react";

export const defautColDefs = useMemo(
    () => [
      {
        field: "action",
        maxWidth: 90,
        sortable: true,
        headerName: "",
      },
      {
        field: "time",
        maxWidth: 90,
        sortable: true,
        headerName: "",
      },
      {
        field: "status",
        maxWidth: 150,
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
        field: "pension_type",
        maxWidth: 180,
        sortable: true,
        headerName: "Pensāo",
      },
      {
        field: "booking_type",
        maxWidth: 140,
        sortable: true,
        headerName: "Reserva",
      },
      {
        field: "checkinCheckout",
        sortable: true,
        headerName: "Check-in / Check-out",
      },
      {
        field: "distribuicao",
        sortable: true,
        headerName: "Distribuição",
      },
    ],
    []
  );