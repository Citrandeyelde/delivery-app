import { createContext, useContext, useState } from "react";

export const PedidosContext = createContext();

export function PedidosProvider({ children }) {
    const [pedidos, setPedidos] = useState([]);

    const agregarPedido = (nuevo) => {
        setPedidos(prev => [...prev, nuevo]);
    };

    const moverPedido = (id) => {
        setPedidos(prev =>
            prev.map(p =>
                p.id === id
                    ? {
                          ...p,
                          estado:
                              p.estado === "preparacion"
                                  ? "por_recoger"
                                  : p.estado === "por_recoger"
                                  ? "por_entregar"
                                  : p.estado === "por_entregar"
                                  ? "entregado"
                                  : "entregado"
                      }
                    : p
            )
        );
    };

    return (
        <PedidosContext.Provider value={{ pedidos, agregarPedido, moverPedido }}>
            {children}
        </PedidosContext.Provider>
    );
}

// 🔥 ESTA ES LA FUNCIÓN QUE TE FALTABA
export const usePedidos = () => useContext(PedidosContext);
