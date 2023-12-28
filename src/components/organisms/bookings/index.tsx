import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { navigateTo } from "../../../utils";
import { AgGridReact } from "ag-grid-react";
import ContainerAtom from "../../atoms/container";
import InputText from "../../atoms/inputText";
import ButtonAtom from "../../atoms/button";
import TitleAtom from "../../atoms/title";
import GridAtom from "../../atoms/grid";
import AddRoundedIcon from "@mui/icons-material/AddRounded";

import FullWidthCellRenderer from "./fullWidthCellRenderer";
import { ColDef, IsFullWidthRowParams } from "ag-grid-community";
import { getData } from "./testData";
import { defautColDefs } from "./defautColDefs";

function isFullWidth(data: any) {
  console.info("isFullWidth => [data] =>", data);
  return true;
}

const useResponsive = () => {
  const [heightRowOpenSize, setHeightRowOpenSize] = useState<number>(0);

  useEffect(() => {
    const handleResize = () => {
      const screenWidth = window.innerWidth;
      let newSize = 0;
      if (screenWidth <= 1320) {
        newSize = 380;
      } else if (screenWidth <= 768) {
        newSize = 432;
      } else if (screenWidth <= 568) {
        newSize = 632;
      } else {
        newSize = 232;
      }
      setHeightRowOpenSize(newSize);
    };

    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, [heightRowOpenSize]);

  return { heightRowOpenSize };
};

const BookingsOrganism = () => {
  const gridRef = useRef<AgGridReact>(null);

  const [expandedRows, setExpandedRows] = useState(new Set());
  const containerStyle = useMemo(
    () => ({
      width: "100%",
      height: "490px",
    }),
    []
  );

  const gridStyle = useMemo(() => ({ height: "100%", width: "100%" }), []);
  const rowData = useMemo(() => getData(), []);
  const ColDefs = useMemo<ColDef[]>(() => defautColDefs, []);
  const colDefs = useMemo(() => ColDefs, []);
  const defaultColDef = useMemo<ColDef>(() => {
    return {
      flex: 1,
      sortable: true,
      resizable: false,
      filter: false,
      suppressMovable: true,
    };
  }, []);

  const { heightRowOpenSize } = useResponsive();

  const onFilterTextBoxChanged = useCallback((e: any) => {
    console.log("onFilterTextBoxChanged");
    if (e) {
      gridRef.current?.api.setQuickFilter(e);
    }
  }, []);

  const isFullWidthRow = useCallback(
    (params: IsFullWidthRowParams) => {
      return isFullWidth(params.rowNode.data);
    },
    [expandedRows]
  );

  const handlePaginationChanged = () => {
    if (gridRef.current?.api) {
      gridRef.current?.api.redrawRows();
    }
  };

  const getRowHeight = useCallback(
    (params: { node: { id: unknown } }) => {
      if (expandedRows.has(params.node.id)) {
        return heightRowOpenSize;
      }
      return 60;
    },
    [expandedRows, heightRowOpenSize]
  );

  useEffect(() => {
    if (gridRef.current?.api) {
      gridRef.current.api.resetRowHeights();
    }
  }, [expandedRows, heightRowOpenSize]);

  const fullWidthCellRenderer = useMemo<any>(() => {
    return FullWidthCellRenderer;
  }, [expandedRows]);

  const toggleRowSummary = (rowId: unknown) => {
    setExpandedRows((prevExpandedRows) => {
      const newExpandedRows = new Set(prevExpandedRows);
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
              <GridAtom lg={5} md={3} sm={3}>
                <InputText
                  id="filter-text-box"
                  type="text"
                  onChangeCallback={onFilterTextBoxChanged}
                  placeholder="Pesquisar nos resultados"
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
