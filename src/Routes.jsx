import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import DataTable from "./pages/EnhancedTable.jsx";
const Routes = () => {
  return (
    <>
      <Routes>
        <Route path="/products" element={<DataTable />} />
      </Routes>
    </>
  );
};

export default Routes;
