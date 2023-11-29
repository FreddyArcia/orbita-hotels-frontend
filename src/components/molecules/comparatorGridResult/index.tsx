import { AgGridReact } from "ag-grid-react";
import TitleAtom from "../../atoms/title"
import { useState, useMemo, useRef } from "react";
import {ColDef} from 'ag-grid-community';
import GridAtom from "../../atoms/grid";


const ComparatorGridResultMolecule = () => {
    const gridRef = useRef<AgGridReact | null>(null);

    const containerStyle = useMemo(() => ({ 
        width: '100%', 
        height: '400px' }), []);
    const gridStyle = useMemo(() => ({ 
        height: '100%',
        width: '100%' }), []);
  

    const rowData = useMemo(() => [
        { mission: "Voyager", company: "NASA", location: "Cape Canaveral", date: "1977-09-05", rocket: "Titan-Centaur ", price: 86580000, successful: true },
        { mission: "Apollo 13", company: "NASA", location: "Kennedy Space Center", date: "1970-04-11", rocket: "Saturn V", price: 3750000, successful: false },
        { mission: "Falcon 9", company: "SpaceX", location: "Cape Canaveral", date: "2015-12-22", rocket: "Falcon 9", price: 9750000, successful: true }
    ], []);
    
    const [colDefs, ] = useState<ColDef[]>([
        { field: "mission" },
        { field: "company" },
        { field: "location" },
        { field: "date" },
        { field: "price" },
        { field: "successful" },
        { field: "rocket" }
    ]);

    return (
        <GridAtom p={1}>
            <TitleAtom type="h2">Histórico de Persquisas</TitleAtom>

            <div style={containerStyle}>
            <div style={gridStyle} className="ag-theme-alpine">
                    <AgGridReact 
                        ref={gridRef}
                        pagination={true}
                        paginationAutoPageSize={true}
                        rowData={rowData} 
                        columnDefs={colDefs} 
                        rowSelection='single'/>
                </div>
            </div>
        </GridAtom>
    )
}

export default ComparatorGridResultMolecule