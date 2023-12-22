import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { navigateTo } from "../../../utils";
import { AgGridReact } from "ag-grid-react";
import PopoverFiltersGrigAtom from "../../atoms/popoverFiltersGrid";
import SelectCheckmarksAtom from "../../atoms/selectCheckmarks";
import ContainerAtom from "../../atoms/container";
import InputText from "../../atoms/inputText";
import ButtonAtom from "../../atoms/button";
import TitleAtom from "../../atoms/title";
import GridAtom from "../../atoms/grid";

import TableChartOutlinedIcon from "@mui/icons-material/TableChartOutlined";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import AddRoundedIcon from "@mui/icons-material/AddRounded";

import FullWidthCellRenderer from "./fullWidthCellRenderer";
import {
  ColDef,
  IsFullWidthRowParams,
} from "ag-grid-community";
import { getData } from "./testData";
import { defautColDefs } from "./defautColDefs";

function isFullWidth(data: any) {
  return true;
}

const BookingsOrganism = () => {
  const gridRef = useRef<AgGridReact>(null);

  const [expandedRows, setExpandedRows] = useState(new Set());
  const containerStyle = useMemo(
    () => ({
      width: "100%",
      height: "410px",
    }),
    []
  );

  const gridStyle = useMemo(() => ({ height: '100%', width: '100%' }), []);

  
  const rowData = useMemo(() => getData(), []);
  const ColDefs = useMemo<ColDef[]>(() => defautColDefs, []);

  const defaultColDef = useMemo<ColDef>(() => {
    return {
      flex: 1,
      sortable: true,
      resizable: false,
      filter: false,
      suppressMovable: true,
    };
  }, []);

  const [colDefs, setColDefs] = useState(ColDefs);

  const onFilterTextBoxChanged = useCallback((e: any) => {

    console.log("onFilterTextBoxChanged");
    if (e) {
      gridRef.current?.api.setQuickFilter(e);
    }
  }, []);

  //Mudar este átomo
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    console.log("handleClick");
    setAnchorEl(event.currentTarget);
  };



  

  

  const isFullWidthRow = useCallback(
    (params: IsFullWidthRowParams) => {
      // console.log("7 => isFullWidthRow");
      return isFullWidth(params.rowNode.data);
    },
    [expandedRows]
  );

  const handlePaginationChanged = () => {
    console.log('6 => handlePaginationChanged')
    if (gridRef.current?.api) {
      gridRef.current?.api.redrawRows();
    }
  };
  
  const handleChangeColumns = (e: Array<any>) => {
    // console.log("5 => handleChangeColumns", e);
    const newColDefs = defautColDefs.filter((item) => e.includes(item.field));
    setColDefs(newColDefs);
  };

  const getRowHeight = useCallback(
    (params: { node: { id: unknown } }) => {
      // console.log("4 => getRowHeight");
      if (expandedRows.has(params.node.id)) {
        return 100; // Expanded row height
      }
      return 40; // Default row height
    },
    [expandedRows]
  );

  useEffect(() => {
    console.log("3 => useEffect", gridRef.current);
    if (gridRef.current?.api) {
      gridRef.current.api.resetRowHeights();
    }
  }, [expandedRows]);

  const fullWidthCellRenderer = useMemo<any>(() => {
    console.log("2 => fullWidthCellRenderer");
    return FullWidthCellRenderer;
  }, [expandedRows]);

  const toggleRowSummary = (rowId: unknown) => {
    console.log("1 => toggleRowSummary", rowId);
    setExpandedRows((prevExpandedRows) => {
      const newExpandedRows = new Set(prevExpandedRows);
      console.log("| 1.1 => setExpandedRows", prevExpandedRows);
      if (newExpandedRows.has(rowId)) {
        newExpandedRows.delete(rowId);
      } else {
        newExpandedRows.add(rowId);
      }
      return newExpandedRows;
    });
  };

  return (
    <ContainerAtom>
      <GridAtom p={2} gap={7}>
        <TitleAtom type="h1">Reservas</TitleAtom>
        <GridAtom gap={3} style={gridStyle}>
          <GridAtom gap={3} direction="row" justifyContent="space-between">
            <GridAtom
              direction="row"
              gap={2}
              style={{ flex: "auto", width: "initial" }}
            >
              <GridAtom lg={2.6} md={3} sm={3}>
                <InputText
                  id="filter-text-box"
                  type="text"
                  onChangeCallback={onFilterTextBoxChanged}
                  placeholder="Pesquisar nos resultados"
                />
              </GridAtom>
              <GridAtom lg={1.2} md={2} sm={2}>
                <ButtonAtom
                  style={{
                    background: "#ffffff",
                    width: "100%",
                    height: "40px",
                    borderRadius: "8px",
                    margin: 0,
                    color: "#6A6C72",
                    borderColor: "#A3ABB0",
                    fontWeight: 400,
                    padding: "4px 12px 3px",
                    justifyContent: "flex-start",
                  }}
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

            <GridAtom style={{ flex: "none", width: "initial" }}>
              <ButtonAtom
                onClick={() => {
                  navigateTo("/");
                }}
                startIcon={<AddRoundedIcon style={{ color: "#ffffff" }} />}
              >
                Adicionar Reserva
              </ButtonAtom>
            </GridAtom>
          </GridAtom>
          <AgGridReact
            ref={gridRef}
            className={"ag-theme-alpine comparatorGridResultMolecule"}
            containerStyle={containerStyle}
            rowData={rowData}
            columnDefs={colDefs}
            rowSelection="single"
            pagination={rowData.length >= 5 && rowData.length > 5}
            paginationAutoPageSize={true}
            onPaginationChanged={handlePaginationChanged}
            context={{ expandedRows, toggleRowSummary }}
            getRowHeight={getRowHeight}
            isFullWidthRow={isFullWidthRow}
            defaultColDef={defaultColDef}
            fullWidthCellRenderer={fullWidthCellRenderer}
          />
        </GridAtom>
      </GridAtom>
    </ContainerAtom>
  );
};

export default BookingsOrganism;
