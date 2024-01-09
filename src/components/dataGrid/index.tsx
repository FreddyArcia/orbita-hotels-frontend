import {
    useCallback,
    useMemo,
    useRef,
    useState,
  } from 'react';
  import { AgGridReact } from 'ag-grid-react';
  import 'ag-grid-community/styles/ag-grid.css';
  import 'ag-grid-community/styles/ag-theme-alpine.css';
  
  export const DataGrid = () => {
    const gridRef = useRef<AgGridReact | null>(null);
    const containerStyle = useMemo(() => ({ width: 'calc(100% + 1px)', height: '45vh' }), []);
    const gridStyle = useMemo(() => ({ height: '100%', width: '100%' }), []);

    const arrowCellRenderer = (params: { value: any; }) => {
        let value = params.value;
        let arrow = "";
        let color = "";
      
        if (value > 0) {
          arrow = "↑";
          color = "green";
        } else if (value < 0) {
          arrow = "↓";
          color = "red";
        }

        return (<span style={{ color: color}}>{arrow} {value}</span>);
      };

    const [rowData, setRowData] = useState();
    const [columnDefs, ] = useState([
      { field: 'athlete', headerName: 'Athlete Name',  headerTooltip: "The athlete's name", minWidth: 150 },
      { field: 'age', maxWidth: 90, cellRenderer: arrowCellRenderer },
      { field: 'country', minWidth: 150 },
      { field: 'year', maxWidth: 90 },
      { field: 'date', minWidth: 150 },
      { field: 'sport', minWidth: 150 },
      { field: 'gold' },
      { field: 'silver' },
      { field: 'bronze' },
      { field: 'total' },
    ]);
    const defaultColDef = useMemo(() => {
      return {
        flex: 1,
        minWidth: 100,
        sortable: true,
      };
    }, []);
  
    const onGridReady = useCallback(() => {
      fetch('https://www.ag-grid.com/example-assets/olympic-winners.json')
        .then((resp) => resp.json())
        .then((data) => setRowData(data));
    // setRowData([
    //         { age: 23, athlete: "Rod White", bronze: 1, country: "United States", date: "01/10/2000", gold: 0, silver: 0, sport: "Archery", total: 1, year: 2000},
    //         { age: 24, athlete: "Rod Black", bronze: 1, country: "United States", date: "01/10/2000", gold: 0, silver: 0, sport: "Archery", total: 1, year: 2001},
    //         { age: 25, athlete: "Rod Black", bronze: 1, country: "United States", date: "01/10/2000", gold: 0, silver: 0, sport: "Archery", total: 1, year: 2002},
    //     ]);
    }, []);
  
    const onSelectionChanged = useCallback(() => {
      const selectedRows = gridRef.current?.api.getSelectedRows();
      document.querySelector('#selectedRows')!.innerHTML =
        selectedRows?.length === 1 ? selectedRows[0].athlete : '';
    }, []);

    const onQuickFilterChanged = useCallback(() => {
      const inputElement = document.getElementById('quickFilter') as HTMLInputElement;
      if (inputElement) {
          gridRef.current?.api.setQuickFilter(inputElement.value);
      }
      // console.log("data: ", rowData);
  }, []);
  

    return (
        <>

            <div className="example-header">
                Selection:
                <span id="selectedRows"></span>
            </div>

            <div style={containerStyle}>
                <div style={{ marginBottom: '5px' }}>
                    <input
                        type="text"
                        onInput={onQuickFilterChanged}
                        id="quickFilter"
                        placeholder="quick filter..."
                    />
                </div>
                <div style={gridStyle} className="ag-theme-alpine">
                    <AgGridReact
                      ref={gridRef}
                      rowData={rowData}
                      columnDefs={columnDefs}
                      defaultColDef={defaultColDef}
                      pagination={true}
                      paginationAutoPageSize={true}
                      rowSelection={'single'}
                      onGridReady={onGridReady}
                      onSelectionChanged={onSelectionChanged}
                    />
                </div>
            </div>

        </>
    );
  };
  

  export default DataGrid;
