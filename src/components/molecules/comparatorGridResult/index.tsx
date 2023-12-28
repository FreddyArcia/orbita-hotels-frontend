import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { AgGridReact } from "ag-grid-react";

import PopoverFiltersGrigAtom from "../../atoms/popoverFiltersGrid";
import SelectCheckmarksAtom from "../../atoms/selectCheckmarks";
import InputText from "../../atoms/inputText";
import ButtonAtom from "../../atoms/button";
import TitleAtom from "../../atoms/title";
import GridAtom from "../../atoms/grid";

import "./style.css";
import { navigateTo } from "../../../utils";

import TableChartOutlinedIcon from "@mui/icons-material/TableChartOutlined";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import { apiQueryResearch } from "../../../api/apiQuery";

const ComparatorGridResultMolecule = () => {
  const gridRef = useRef<AgGridReact>(null);

  function repeatFunction(fn: any, interval: number, onChange: any) {
    let lastResult: any;
    const intervalInMilliseconds = interval * 1000;

    const executeFunction = () => {
      const result = fn();

      // Si la promesa se resuelve o rechaza
      Promise.resolve(result)
        .then((newResult) => {
          if (lastResult !== undefined && newResult !== lastResult) {
            onChange(newResult);
          } else {
            lastResult = newResult;
            setTimeout(executeFunction, intervalInMilliseconds);
          }
        })
        .catch((error) => {
          console.error(error);
          setTimeout(executeFunction, intervalInMilliseconds);
        });
    };

    executeFunction();
  }

  useEffect(() => {
    let isStopped = false;

    const onChange = (newResult: any) => {
      console.log("[apiQueryResearch] Response changed", newResult);
      isStopped = true;
    };

    repeatFunction(
      () =>
        apiQueryResearch()
          .then((result) => {
            console.log("[apiQueryResearch]", result);
            return result;
          })
          .catch((error) => {
            console.error(error);
            return error;
          }),
      2,
      onChange
    );
    if(isStopped) {
      return () => {};
    }
  }, []);

  const containerStyle = useMemo(
    () => ({
      width: "100%",
      height: "410px",
    }),
    []
  );

  const testData = useMemo(
    () => [
      {
        action: "Repetir",
        time: "---",
        estado: "Completado",
        hotel: "Tu Casa",
        local: "Região, País",
        pensao: "Pequeno-almoço",
        reserva: "Económico",
        checkinCheckout: "09/09/23 - 13/09/23",
        distribuicao: "2 Quartos; 2 Adultos; 1 Criança",
      },
      {
        action: "Repetir",
        time: "---",
        estado: "Completado",
        hotel: "Mi casa",
        local: "Região, País",
        pensao: "Pequeno-almoço",
        reserva: "Económico",
        checkinCheckout: "09/09/23 - 13/09/23",
        distribuicao: "2 Quartos; 2 Adultos; 1 Criança",
      },
      {
        action: "Repetir",
        time: "---",
        estado: "Completado",
        hotel: "La casa de Juan",
        local: "Região, País",
        pensao: "Pequeno-almoço",
        reserva: "Económico",
        checkinCheckout: "09/09/23 - 13/09/23",
        distribuicao: "2 Quartos; 2 Adultos; 1 Criança",
      },
      {
        action: "Repetir",
        time: "---",
        estado: "Sem Resultados",
        hotel: "En otro lugar",
        local: "Região, País",
        pensao: "Pequeno-almoço",
        reserva: "Económico",
        checkinCheckout: "09/09/23 - 13/09/23",
        distribuicao: "2 Quartos; 2 Adultos; 1 Criança",
      },
      {
        action: "Repetir",
        time: "---",
        estado: "Sem Resultados",
        hotel: "Aquí no es",
        local: "Região, País",
        pensao: "Pequeno-almoço",
        reserva: "Económico",
        checkinCheckout: "09/09/23 - 13/09/23",
        distribuicao: "2 Quartos; 2 Adultos; 1 Criança",
      },
      {
        action: "Repetir",
        time: "---",
        estado: "Sem Resultados",
        hotel: "Acá tampoco es",
        local: "Região, País",
        pensao: "Pequeno-almoço",
        reserva: "Económico",
        checkinCheckout: "09/09/23 - 13/09/23",
        distribuicao: "2 Quartos; 2 Adultos; 1 Criança",
      },
    ],
    []
  );

  const rowData = useMemo(() => testData, []);

  const defautColDefs = useMemo(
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
        field: "estado",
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
        field: "pensao",
        maxWidth: 180,
        sortable: true,
        headerName: "Pensāo",
      },
      {
        field: "reserva",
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

  const [colDefs, setColDefs] = useState(defautColDefs);

  const handlePaginationChanged = () => {
    if (gridRef.current?.api) {
      gridRef.current.api.redrawRows();
    }

    navigateTo("/result");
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

  return (
    <GridAtom gap={4}>
      <TitleAtom type="h2">Histórico de Pesquisas</TitleAtom>
      <GridAtom gap={3}>
        <GridAtom direction="row" gap={2}>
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
        <AgGridReact
          ref={gridRef}
          className={"ag-theme-alpine comparatorGridResultMolecule"}
          rowHeight={60}
          headerHeight={44}
          containerStyle={containerStyle}
          rowData={rowData}
          columnDefs={colDefs}
          onSelectionChanged={handlePaginationChanged}
          rowSelection="single"
          pagination={rowData.length >= 5 && rowData.length > 5}
          paginationAutoPageSize={true}
        />
      </GridAtom>
    </GridAtom>
  );
};

export default ComparatorGridResultMolecule;
