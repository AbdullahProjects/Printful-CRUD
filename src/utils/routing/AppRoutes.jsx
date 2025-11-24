import React from "react";
import { Routes, Route, Navigate } from "react-router";
import RouteNames from "./RouteNames";
import CatalogProducts from "../../pages/catalog_products/CatalogProducts";
import Orders from "../../pages/orders/Orders";

const AppRoutes = () => {
  return (
    <Routes>
      <Route
        path={RouteNames.mainHome}
        element={<Navigate to={RouteNames.catalogProducts} replace />}
      ></Route>
      <Route path={RouteNames.catalogProducts} element={<CatalogProducts />} />
      <Route path={RouteNames.orders} element={<Orders />} />
    </Routes>
  );
};

export default AppRoutes;
