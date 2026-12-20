import React from "react";
import { ToastContainer } from "react-toastify";
import "./App.css";
import MainRoutes from "./MainRoutes";

function App() {
  return (
    <>
      <MainRoutes />
      <ToastContainer />
    </>
  );
}

export default App;
