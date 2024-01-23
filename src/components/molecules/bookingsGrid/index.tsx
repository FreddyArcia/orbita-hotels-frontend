import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { AgGridReact } from "ag-grid-react";

import {
  ButtonAtom,
  TitleAtom,
  GridAtom,
  InputTextAtom,
  SelectCheckmarksAtom,
  PopoverFiltersGrigAtom,
} from "../../atoms";

import { navigateTo } from "../../../utils";

import TableChartOutlinedIcon from "@mui/icons-material/TableChartOutlined";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import FilterAltIcon from "@mui/icons-material/FilterAlt";




import "./style.css";
import { defaultResultApi } from "./defaultData/defaultResultApi";
import { useAtom } from "jotai";
import { comparatorIdAtom, comparatorDataAtom } from "../../../store";
import { defautColDefs, testData } from "./defaultData";
import { apiQueryReservationList } from "../../../api/apiQuery";

export const BookingsGridMolecule = () => {
  const [, setComparatorId] = useAtom(comparatorIdAtom)
  const [, setComparatorResult] = useAtom(comparatorDataAtom);

  const gridRef = useRef<AgGridReact>(null);

  const [rowData, setRowData] = useState(testData);
  const [colDefs, setColDefs] = useState(defautColDefs);
  const [fullData, setFullData] = useState(defaultResultApi);

  
  const handleGotoResult = (data: any) => {
    let idRow = data.action
    setRowData(testData)

    const itemData = fullData.find((item: any) => {
      if (item.id === idRow) {
        return item;
      }
    });

    if (itemData) {
      let id = itemData.search_uuid
      
      setComparatorResult(data);
      localStorage.setItem('comparatorResult', JSON.stringify(data));

      setComparatorId(id)
      localStorage.setItem('comparatorId', id);

      navigateTo("/result");
    }
  };

  

  const containerStyle = useMemo(
    () => ({
      width: "100%",
      height: "410px",
    }),
    []
  );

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
      return await apiQueryReservationList()
    } else if (import.meta.env.MODE === "development") {
      console.log('[Dev mode]')
    }
  };
  useEffect(()=>{
    if (import.meta.env.MODE !== "development") {
      handleResearch().then((result: any) => {
        console.log(result);
        setFullData(result);
      })
      .catch((err: any) => {
        console.warn("IsCronJob is not running", err);
      });
    }
  },[])
  return (
    <GridAtom gap={4} nameClass="comparatorGridResultMolecule">
      <TitleAtom type="h2">Reservas</TitleAtom>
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
          ref={gridRef}
          className={"ag-theme-alpine customGridStyles"}
          rowHeight={60}
          headerHeight={44}
          containerStyle={containerStyle}
          rowData={rowData}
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
