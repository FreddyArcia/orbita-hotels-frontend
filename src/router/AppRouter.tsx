import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Home } from '../pages/home';
import { Comparador } from '../pages/comparador';
import { GridExample } from '../pages/GridExample';
import NavBar from '../components/navTabs';

export const AppRouter: React.FC = () => {

    return (
        <>
        <HashRouter basename={""}>
            <NavBar tabs={[
                { label: 'Resultados Globais', path: '/' },
                { label: 'Reservas', path: '/comparador' },
                { label: 'Comparador', path: '/grid' },
                
            ]} />

            <Routes>
                <Route path="" element={<Home />} />
                <Route path="comparador" element={<Comparador />} />
                <Route path="grid" element={<GridExample />} />
                <Route path="vasco" >
                    <Route path="comparador" element={<Comparador />} />
                </Route>
            </Routes>
        </HashRouter>
        </>
    );
};



// export default AppRouter;