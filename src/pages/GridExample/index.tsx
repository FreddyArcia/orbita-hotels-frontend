'use strict';

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { AgGridReact } from 'ag-grid-react';
// import './styles.css';
// import 'ag-grid-community/styles/ag-grid.css';
// import 'ag-grid-community/styles/ag-theme-alpine.css';
import {
  ColDef,
  // ICellRendererComp,
  // ICellRendererParams,
  IsFullWidthRowParams,
  // RowHeightParams,
} from 'ag-grid-community';
import { getData } from './data';
import FullWidthCellRenderer from './fullWidthCellRenderer';

function isFullWidth(data: any) {
  // console.log("data", data);
  // return true when country is Peru, France or Italy
  return true; // ['Peru', 'France', 'Italy'].indexOf(data.name) >= 0;
}

// class CountryCellRenderer implements ICellRendererComp {
//   eGui!: HTMLElement;

//   init(params: ICellRendererParams) {
//     const flag = `<img border="0" width="15" height="10" src="https://www.ag-grid.com/example-assets/flags/${params.data.code}.png">`;

//     const eTemp = document.createElement('div');
//     eTemp.innerHTML = `<span style="cursor: default;">${flag} ${params.value}</span>`;
//     this.eGui = eTemp.firstElementChild as HTMLElement;
//   }

//   getGui() {
//     return this.eGui;
//   }

//   refresh(params: ICellRendererParams): boolean {
//     return false;
//   }
// }

export const GridExample = () => {
  const gridRef = useRef<AgGridReact | null>(null);

  // Use a Set to keep track of expanded rows
  const [expandedRows, setExpandedRows] = useState(new Set());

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

  useEffect(() => {
    if (gridRef.current?.api) {
      // This is called after isSummaryVisible is updated, ensuring the new state is used.
      gridRef.current.api.resetRowHeights();
    }
  }, [expandedRows]); // This effect runs every time isSummaryVisible changes

  const handlePaginationChanged = () => {
    if (gridRef.current?.api) {
      gridRef.current?.api.redrawRows(); // Redraws all rows hence reflecting the changed state
    }
  };

  const containerStyle = useMemo(() => ({ width: '100%', height: '400px' }), []);
  const gridStyle = useMemo(() => ({ height: '100%', width: '100%' }), []);
  const [rowData,] = useState<any[]>(getData());
  const [columnDefs,] = useState<ColDef[]>([
    { field: 'name' },
    { field: 'continent' },
    { field: 'language' },
  ]);
  const defaultColDef = useMemo<ColDef>(() => {
    return {
      flex: 1,
      sortable: true,
      resizable: false,
      filter: false,
      suppressMovable: true,
    };
  }, []);


  const getRowHeight = useCallback(
    (params: { node: { id: unknown; }; }) => {
      if (expandedRows.has(params.node.id)) {
        return 100; // Expanded row height
      }
      return 40; // Default row height
    },
    [expandedRows]
  );


  const isFullWidthRow = useCallback((params: IsFullWidthRowParams) => {
    // console.log("I'm here too", params, "isSummaryVisible", isSummaryVisible)
    return isFullWidth(params.rowNode.data);
  }, [expandedRows]);
  const fullWidthCellRenderer = useMemo<any>(() => {
    return FullWidthCellRenderer;
  }, [expandedRows]);


  return (
    <div style={containerStyle}>
      <div style={gridStyle} className="ag-theme-alpine">
        <AgGridReact
          ref={gridRef}
          context={{ expandedRows, toggleRowSummary }}
          pagination={true}
          paginationAutoPageSize={true}
          onPaginationChanged={handlePaginationChanged}
          rowData={rowData}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          getRowHeight={getRowHeight}
          isFullWidthRow={isFullWidthRow}
          fullWidthCellRenderer={fullWidthCellRenderer}
        />
      </div>
    </div>
  );
};