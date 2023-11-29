'use strict';

import {
  FC,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { AgGridReact } from 'ag-grid-react';
import {
  ColDef, 
} from 'ag-grid-community';

type GridInputs = {
  data: any[];
  columns: ColDef[];
  setRateKey: (rateKey: string[]) => void
};

export const GridExample: FC<GridInputs> = ({ data, columns, setRateKey }) => {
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

  const checkboxColumn = {
    headerName: '',
    field: 'selected',
    checkboxSelection: true,
    width: 50,
  };

  if (!columns.some(col => col.field === 'selected')) {
    columns.unshift(checkboxColumn);
  }

  const onSelectionChanged = useCallback(() => {
    const selectedNode = gridRef.current?.api.getSelectedNodes()[0]; // Get the first selected node
    if (selectedNode) {
      const selectedRateKey = selectedNode.data.rate_key;
      console.log("Rate_key selected: ", selectedRateKey)
      setRateKey(selectedRateKey); // Update the Atom with the selected rate key
    }
  }, [setRateKey]);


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
  const rowData = useMemo(() => data, []);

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
          columnDefs={columns}
          defaultColDef={defaultColDef}
          getRowHeight={getRowHeight}
          rowSelection='single'
          onSelectionChanged={onSelectionChanged}
        />
      </div>
    </div>
  );
};