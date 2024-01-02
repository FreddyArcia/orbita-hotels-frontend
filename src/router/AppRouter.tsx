import React, { useEffect, useState, useMemo } from "react";
import { HashRouter, Routes, Route, useLocation } from "react-router-dom";
import { BookingResultPage, BookingsPage, CheckOutPage, ComparatorDetailPage, ComparatorResultPage, Home } from "../pages";
import { Comparador } from "../pages/comparador";
import { GridExample } from "../pages/GridExample";
import { getData } from "../pages/GridExample/data";
import { BookingPage } from "../pages/Booking/BookingPage";
import { useAtom } from "jotai";
import { placeholderAtom } from "../store/distribution";
import Layout from "../components/layout";


const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const RouteLists = () => {
  const [, setPlaceholderAtom] = useAtom(placeholderAtom);
  const location = useLocation();

  const columnDefs = useMemo(() => [
    { field: "name" },
    { field: "continent" },
    { field: "language" },
    { field: "code" },
    { field: "population" },
    { field: "summary" },
  ], []);
  const [layoutType, setLayoutType] = useState({
    type: 1, // 1 is a general layaout, 2 in onli for ChechOut
    sideBar: undefined,
  });

  const [stepper, setStepper] = useState({
    stepsLabel: [""],
  });

  useEffect(() => {
    if (location.pathname != "/check_out") {
      setLayoutType({ type: 1, sideBar: undefined });
    }
  }, [location.pathname]);

  return (
    <Layout stepper={stepper} layoutType={layoutType}>
    <ScrollToTop />
      <Routes>
        <Route path="" element={<Home />} />
        <Route path="result" element={<ComparatorResultPage />} />
        <Route path="result/detail" element={<ComparatorDetailPage />} />
        <Route
          path="check_out"
          element={
            <CheckOutPage
              setStepper={setStepper}
              setLayoutType={setLayoutType}
              stepper={stepper}
            />
          }
        />
        <Route path="booking/:rate_key" element={<BookingPage />} />
        <Route path="bookings" element={<BookingsPage />} />
        <Route path="booking/result" element={<BookingResultPage />} />
        <Route
          path="grid"
          element={
            <GridExample
              data={getData()}
              columns={columnDefs}
              setRateKey={setPlaceholderAtom}
            />
          }
        />
        <Route path="vasco">
          <Route path="comparador" element={<Comparador />} />
        </Route>
      </Routes>
    </Layout>
  );
};

export const AppRouter: React.FC = () => {
  return (
    <HashRouter basename={""}>
      <RouteLists />
    </HashRouter>
  );
};