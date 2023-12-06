import React, { useState }from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Home } from '../pages/home';
import { Comparador } from '../pages/comparador';
import { GridExample } from '../pages/GridExample';
import { getData } from '../pages/GridExample/data';
import { ColDef } from 'ag-grid-community';
import { BookingPage } from '../pages/Booking/BookingPage';
import { useAtom } from 'jotai';
import { placeholderAtom } from '../store/distribution';
import NavBar from '../components/layout/navTabs';
import { ComparatorResultPage } from '../pages/comparatorResult';
import { CheckOut } from '../pages/checkOut';

export const AppRouter: React.FC = () => {

    const [columnDefs,] = useState<ColDef[]>([
        { field: 'name' },
        { field: 'continent' },
        { field: 'language' },
        { field: 'code'},
        { field: 'population'},
        { field: 'summary'},
      ]);

      const[, setPlaceholderAtom] = useAtom(placeholderAtom)

    return (
        <HashRouter basename={""}>
            <NavBar tabs={[
                // { label: 'Resultados Globais', path: '/' },
                { label: 'Reservas', path: '/grid' },
                { label: 'Comparador', path: '/' },
                
            ]} />

            <Routes>
                <Route path="" element={<Home />} />
                <Route path="result" element={<ComparatorResultPage />} />
                <Route path="check_out" element={<CheckOut />} />
                <Route path="booking/:rate_key" element={<BookingPage />} />
                <Route path="grid" element={<GridExample data={getData()} columns={columnDefs} setRateKey={setPlaceholderAtom}/>} />
                <Route path="vasco" >
                    <Route path="comparador" element={<Comparador />} />
                </Route>
            </Routes>
        </HashRouter>
    );
};



// export default AppRouter;