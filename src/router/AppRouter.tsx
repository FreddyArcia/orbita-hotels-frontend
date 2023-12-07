import React, { useEffect, useState }from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Home } from '../pages/home';
import { Comparador } from '../pages/comparador';
import { GridExample } from '../pages/GridExample';
import { getData } from '../pages/GridExample/data';
import { ColDef } from 'ag-grid-community';
import { BookingPage } from '../pages/Booking/BookingPage';
import { useAtom } from 'jotai';
import { placeholderAtom } from '../store/distribution';
import { ComparatorResultPage } from '../pages/comparatorResult';
import { CheckOut } from '../pages/checkOut';
import Layout from '../components/layout';
import { StepperAtomType } from '../components/atoms/stepper';


const RouteLists = () => {
    const[, setPlaceholderAtom] = useAtom(placeholderAtom)
    const location = useLocation();

    const [columnDefs,] = useState<ColDef[]>([
        { field: 'name' },
        { field: 'continent' },
        { field: 'language' },
        { field: 'code'},
        { field: 'population'},
        { field: 'summary'},
    ]);
    const[layoutType, setLayoutType] = useState({
        type: 1, // 1 is a general layaout, 2 in onli for ChechOut
        sideBar: undefined
    })

    const [stepper, setStepper] = useState({
        stepsLabel: ['']
    })

    useEffect(() => {
        switch (location.pathname) {
            case '/check_out':
                break;
            default:
                setLayoutType({ type: 1, sideBar: undefined });
        }
    }, [location.pathname]);

    return (
        <Layout stepper={stepper} layoutType={layoutType}>
            <Routes>
                <Route path="" element={<Home />} />
                <Route path="result" element={<ComparatorResultPage />} />
                <Route path="check_out" element={
                    <CheckOut 
                        setStepper={setStepper} 
                        setLayoutType={setLayoutType} 
                        stepper={stepper} 
                        />
                }/>
                <Route path="booking/:rate_key" element={<BookingPage />} />
                <Route path="grid" element={<GridExample data={getData()} columns={columnDefs} setRateKey={setPlaceholderAtom}/>} />
                <Route path="vasco" >
                    <Route path="comparador" element={<Comparador />} />
                </Route>
            </Routes>
        </Layout>
    );
}


export const AppRouter: React.FC = () => {
    return (
        <HashRouter basename={""}>
            <RouteLists />
        </HashRouter>
    );
};



// export default AppRouter;