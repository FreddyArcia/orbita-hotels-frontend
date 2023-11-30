import { AgGridReact } from "ag-grid-react";
import TitleAtom from "../../atoms/title";
import { useMemo, useRef } from "react";
import GridAtom from "../../atoms/grid";
import './style.css'
import InputText from "../../atoms/inputText";
import Select from "../../atoms/select";
import FilterAltIcon from '@mui/icons-material/FilterAlt';


const ComparatorGridResultMolecule = () => {
    const gridRef = useRef<AgGridReact | null>(null);

    const containerStyle = useMemo(() => ({ 
        width: '100%', 
        height: '400px',
    }), []);
  
    const testData = useMemo(() => [
        {
            action: "Repetir", 
            time: "---", 
            estado: 'Completado', 
            hotel: '--', 
            local: "Região, País", 
            pensāo: "Pequeno-almoço", 
            reserva: "Económico", 
            'Check-in/Check-out': '09/09/23 - 13/09/23', 
            distribuição: '2 Quartos; 2 Adultos; 1 Criança',
            medals: {
                gold: 8, silver: 1, bronze: 0
            }
        },{
            action: "Repetir", 
            time: "---", 
            estado: 'Completado', 
            hotel: '--', 
            local: "Região, País", 
            pensāo: "Pequeno-almoço", 
            reserva: "Económico", 
            'Check-in/Check-out': '09/09/23 - 13/09/23', 
            distribuição: '2 Quartos; 2 Adultos; 1 Criança' 
        },{
            action: "Repetir", 
            time: "---", 
            estado: 'Completado', 
            hotel: '--', 
            local: "Região, País", 
            pensāo: "Pequeno-almoço", 
            reserva: "Económico", 
            'Check-in/Check-out': '09/09/23 - 13/09/23', 
            distribuição: '2 Quartos; 2 Adultos; 1 Criança' 
        },{
            action: "Repetir", 
            time: "---", 
            estado: 'Sem Resultados', 
            hotel: '--', 
            local: "Região, País", 
            pensāo: "Pequeno-almoço", 
            reserva: "Económico", 
            'Check-in/Check-out': '09/09/23 - 13/09/23', 
            distribuição: '2 Quartos; 2 Adultos; 1 Criança' 
        },{
            action: "Repetir", 
            time: "---", 
            estado: 'Sem Resultados', 
            hotel: '--', 
            local: "Região, País", 
            pensāo: "Pequeno-almoço", 
            reserva: "Económico", 
            'Check-in/Check-out': '09/09/23 - 13/09/23', 
            distribuição: '2 Quartos; 2 Adultos; 1 Criança' 
        },{
            action: "Repetir", 
            time: "---", 
            estado: 'Sem Resultados', 
            hotel: '--', 
            local: "Região, País", 
            pensāo: "Pequeno-almoço", 
            reserva: "Económico", 
            'Check-in/Check-out': '09/09/23 - 13/09/23', 
            distribuição: '2 Quartos; 2 Adultos; 1 Criança' 
        }
    ], []);

    const rowData = useMemo(() => testData, []);

    const colDefs = useMemo(() => [
        { 
            field: "action",
            maxWidth: 90,
            headerName: '',

        },
        { 
            field: "time",
            maxWidth: 90, 
            headerName: ''
        },
        { 
            field: "estado",
            maxWidth: 150,
            sortable: true

        },
        { 
            field: "hotel",
            maxWidth: 200,
            sortable: true 
        },
        { 
            field: "local",
            maxWidth: 180,
            sortable: true 
         },
        { 
            field: "pensāo",
            maxWidth: 180,
        },
        { 
            field: "reserva",
            width: 140, 
        },
        { field: "Check-in/Check-out" },
        { field: "distribuição" },
    ], []);

    const handlePaginationChanged = () => {
        if (gridRef.current?.api) {
          gridRef.current?.api.redrawRows(); // Redraws all rows hence reflecting the changed state
        }
      };
 
    return (
        <GridAtom p={1} gap={4}>
            <TitleAtom type="h2">Histórico de Persquisas</TitleAtom>
            <GridAtom direction="row" gap={3}>
                <GridAtom lg={3} md={3} sm={3}>
                    <InputText type="text" onChangeCallback={()=>{}} placeholder="Pesquisar nos resultados"/>
                </GridAtom>
                <GridAtom lg={2} md={2} sm={2}>
                    <Select options={[{option: 'a', value: 'a'}]} placeholder="Filtros" IconComponent={FilterAltIcon}/>
                </GridAtom>
                <GridAtom lg={2} md={2} sm={2}>
                    <Select options={[{option: 'a', value: 'a'}]} placeholder="Columnas"/>
                </GridAtom>
            </GridAtom>
            <AgGridReact 
                ref={gridRef}
                className={'ag-theme-alpine comparatorGridResultMolecule'}
                rowHeight={60}
                headerHeight={44}
                containerStyle={containerStyle}
                rowData={rowData} 
                columnDefs={colDefs} 
                onSelectionChanged={handlePaginationChanged}
                rowSelection='single'
                pagination={rowData.length > 5}
                paginationAutoPageSize={true}
                />
        </GridAtom>
    )
}

export default ComparatorGridResultMolecule