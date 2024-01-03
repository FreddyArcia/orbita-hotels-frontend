import { useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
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
import { apiQueryResearch } from "../../../api/apiQuery";

import { defautColDefs, testData } from "./defaultData";
import { CronJobResearch, TransformData } from "./hooks";

import "./style.css";
import { ApiResponse } from "./type";
import { defaultResultApi } from "./defaultData/defaultResultApi";
import { ComparatorFormData, MainContext } from "../../organisms/comparatorForm";

type ComparatorGridResultMoleculeType = {
  fieldsData: ComparatorFormData;
  setFieldsData: any;
};

const repitFormData = (newDataFilds: ApiResponse) => {
  return {
    hotel: newDataFilds.hotel,
    country: newDataFilds.country,
    region: newDataFilds.region,
    pensionType: newDataFilds.pension_type,
    level: newDataFilds.booking_type,
    distribution: newDataFilds.distribution,
    checkInDate: newDataFilds.check_in,
    checkOutDate: newDataFilds.check_out,
    roomType: newDataFilds.room_type,
  };
};

const ComparatorGridResultMolecule = ({
  fieldsData,
  setFieldsData,
}: ComparatorGridResultMoleculeType) => {
  const propsContext = useContext(MainContext);

  const gridRef = useRef<AgGridReact>(null);

  const [rowData, setRowData] = useState(testData);
  const [colDefs, setColDefs] = useState(defautColDefs);
  const [fullData, setFullData] = useState(defaultResultApi);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth", // para un efecto de desplazamiento suave
    });
  };

  const handleRepit = (idRow: number) => {
    console.log("handleRepit", fieldsData, idRow);
    const repitData = fullData.find((item: any) => {
      if (item.id === idRow) {
        return item;
      }
    });
    if(repitData) {
      setFieldsData(repitFormData(repitData));
      scrollToTop();
      propsContext?.setRepeatComparator(true)
    }
  };
  useEffect(() => {
    let isStopped = false;
    const onChange = () => {
      isStopped = true;
    };

    CronJobResearch(
      () =>
        apiQueryResearch()
          .then((result) => {
            console.log("[Result apiQueryResearch]", result);
            setFullData(result);
            setRowData(TransformData(result));
            return result;
          })
          .catch((error) => {
            setRowData(TransformData(fullData));
            console.error("[Error apiQueryResearch]", error);
            return error;
          }),
      2,
      onChange
    );
    if (isStopped) {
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
    if (params.colDef.field !== "action") {
      navigateTo("/result");
    } else {
      handleRepit(params.data.action);
    }
  };
  return (
    <GridAtom gap={4} nameClass="comparatorGridResultMolecule">
      <TitleAtom type="h2">Histórico de Pesquisas</TitleAtom>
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

export default ComparatorGridResultMolecule;
