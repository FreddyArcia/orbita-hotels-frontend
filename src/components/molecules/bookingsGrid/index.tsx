import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AgGridReact } from "ag-grid-react";

import {
  ButtonAtom,
  TitleAtom,
  GridAtom,
  InputTextAtom,
  SelectCheckmarksAtom,
  PopoverFiltersGrigAtom,
} from "../../atoms";

import TableChartOutlinedIcon from "@mui/icons-material/TableChartOutlined";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import FilterAltIcon from "@mui/icons-material/FilterAlt";

import "./style.css";
// defaultResultApi import { defaultResultApi } from "./defaultData/defaultResultApi";
import { ColDefsType, defautColDefs, testData } from "./defaultData";
import {
  apiGetReservationDetails,
  apiQueryReservationList,
} from "../../../api/apiQuery";
import defaultResultApi from "./defaultData/defaultResultApi.json";
import { ResultReservationListApiType } from "./type";
import { useAtom } from "jotai";
import { newReservationDetailsDataAtom } from "../../../store/reservationDetails";
import { navigateTo } from "../../../utils";
import { decodeState } from "../bookingDetail/hook/decodeState";

export const BookingsGridMolecule = () => {
  const gridRef = useRef<AgGridReact>(null);
  const [, setReservationDetailsData] = useAtom(newReservationDetailsDataAtom);

  const [rowData, setRowData] = useState(testData);
  const [colDefs, setColDefs] = useState<ColDefsType[]>(defautColDefs);

  const containerStyle = useMemo(
    () => ({
      width: "100%",
      height: "410px",
    }),
    []
  );
  const rowStyle = {
    width: "100%",
  };

  const handleChangeColumns = (e: Array<any>) => {
    const newColDefs = defautColDefs.filter((item) => e.includes(item.field));
    setColDefs(newColDefs);
  };

  const onFilterTextBoxChanged = useCallback((e: any) => {
    if (e) {
      gridRef.current?.api.setQuickFilter(e);
    }
  }, []);

  //Mudar este átomo
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const onCellClicked = (params: any) => {
    if (params.colDef.field) {
      handleGotoResult(params.data);
    }
  };
  const handleResearch = async () => {
    if (import.meta.env.MODE !== "development") {
      return await apiQueryReservationList(); // montar unb catsh en este punto
    } else if (import.meta.env.MODE === "development") {
      return defaultResultApi;
    }
  };

  const handleReservationDetails = async (id: number) => {
    if (import.meta.env.MODE !== "development") {
      return await apiGetReservationDetails(id);
    } else if (import.meta.env.MODE === "development") {
      return { error: "development mode" };
    }
  };

  const handleGotoResult = (data: any) => {
    handleReservationDetails(data.id)
      .then((result: any) => {
        console.log("\n[apiGetReservationDetails result]", result);
        setReservationDetailsData(result);
        localStorage.setItem("reservationDetailsData", JSON.stringify(result));
        navigateTo("/booking/detail");
      })
      .catch((error) => {
        console.error("\n[apiGetReservationDetails error]", error);
      });
  };

  const handleRowData = (data: ResultReservationListApiType[]) => {
    return data?.map((item: ResultReservationListApiType) => {
      return {
        id: item?.reserve_id,
        reserva: item?.reserve_created_at.split(" ")[0],
        referencia: `${item?.reserve_uuid.split("-")[0]}...`,
        estado: decodeState(item.active, item.archived, item.cancelled),
        titular: `${item?.holder_details[0]?.name} ${item?.holder_details[0]?.last_name}`,
        check_in: item?.checkin_date,
        check_out: item?.checkout_date,
        cancelamento: item?.cancellation_terms[0]?.cancellation_date,
      };
    });
  };
  useEffect(() => {
    if (rowData) {
      handleResearch()
        .then((result: any) => {
          if (result.error) {
            setRowData([])
            console.error("[handleResearch Error]", result);
          } else {
            setRowData(handleRowData(result));
            console.log("[handleResearch result]", result);
          }
        })
        .catch((err: any) => {
          console.error("[handleResearch Error]", err);
        });
    }
  }, []);

  return (
    <GridAtom gap={7} p={2} nameClass="comparatorGridResultMolecule">
      <TitleAtom type="h1">Reservas</TitleAtom>
      <GridAtom gap={3}>
        <GridAtom direction="row" gap={2}>
          <GridAtom lg={2.6} md={3} sm={3}>
            <InputTextAtom
              id="filter-text-box"
              type="text"
              onChangeCallback={onFilterTextBoxChanged}
              placeholder="Pesquisar nos resultados"
            />
          </GridAtom>
          <GridAtom lg={1.2} md={2} sm={2}>
            <ButtonAtom
              className="customBtnStyles"
              startIcon={<FilterAltIcon />}
              endIcon={<KeyboardArrowDownIcon />}
              onClick={handleClick}
              aria-describedby={"simple-popover"}
              variant="outlined"
            >
              Filtros
            </ButtonAtom>
            <PopoverFiltersGrigAtom
              anchorEl={anchorEl}
              setAnchorEl={setAnchorEl}
              id={"simple-popover"}
            />
          </GridAtom>
          <GridAtom lg={1.5} md={2} sm={2}>
            <SelectCheckmarksAtom
              options={defautColDefs}
              placeholder="Columnas"
              IconComponent={TableChartOutlinedIcon}
              onChangeCallback={handleChangeColumns}
            />
          </GridAtom>
        </GridAtom>
        <AgGridReact
          rowStyle={rowStyle}
          ref={gridRef}
          className={"ag-theme-alpine customGridStyles"}
          rowHeight={60}
          headerHeight={44}
          containerStyle={containerStyle}
          rowData={rowData ?? []}
          columnDefs={colDefs}
          onCellClicked={onCellClicked}
          rowSelection="single"
          pagination={rowData.length >= 5 && rowData.length > 5}
          paginationAutoPageSize={true}
        />
      </GridAtom>
    </GridAtom>
  );
};

export default BookingsGridMolecule;
