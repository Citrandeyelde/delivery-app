import React from "react";
import ButtonsExample from "./components/ButtonsExample";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import { Button } from "react-bootstrap";
import NavBarExample from "./components/NavBarExample";

import Inicio from "./pages/Inicio";
import CrearPedido from "./pages/CrearPedido";
import VerPedidos from "./pages/VerPedidos";
import { PedidosContext, PedidosProvider } from "./context/PedidosContext";

function App() {
  return (
    <BrowserRouter>
      <PedidosProvider>
        <div>
          <NavBarExample />
          <div style={{ marginTop: "80px" }}>
            <Routes>
              <Route path="/" element={<Inicio />} />
              <Route path="/crear" element={<CrearPedido />} />
              <Route path="/ver" element={<VerPedidos />} />
            </Routes>
          </div>
        </div>
      </PedidosProvider>
    </BrowserRouter>
  );
}

export default App;
