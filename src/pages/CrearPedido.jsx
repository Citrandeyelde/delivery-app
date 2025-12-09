import { useState } from "react";
import { Form, Button, Card, Row, Col } from "react-bootstrap";
import { usePedidos } from "../context/PedidosContext";

export default function CrearPedido() {
  const [productos, setProductos] = useState([""]);
  const { agregarPedido } = usePedidos();

  const agregarProducto = () => {
    setProductos([...productos, ""]);
  };

  const actualizarProducto = (index, valor) => {
    const lista = [...productos];
    lista[index] = valor;
    setProductos(lista);
  };

  const enviarFormulario = (e) => {
    e.preventDefault();

    const data = {
      id: Date.now(), // ID único
      nroPedido: e.target.nroPedido.value,
      cliente: e.target.cliente.value,
      productos,
      direccion: e.target.direccion.value,
      indicaciones: e.target.indicaciones.value,
      estado: "preparacion", // Estado inicial
    };

    // ✅ Aquí agregamos el pedido al contexto
    agregarPedido(data);

    alert("Pedido registrado correctamente");

    // Limpiar formulario
    e.target.reset();
    setProductos([""]);
  };

  return (
    <div className="container mt-4">
      <Card className="shadow-sm">
        <Card.Body>
          <h3 className="mb-4">
            <i className="bi bi-plus-circle me-2"></i>
            Crear Pedido
          </h3>

          <Form onSubmit={enviarFormulario}>
            {/* Número de Pedido */}
            <Form.Group className="mb-3">
              <Form.Label>Nro Pedido</Form.Label>
              <Form.Control
                type="text"
                name="nroPedido"
                placeholder="Ej: 00023"
                required
              />
            </Form.Group>

            {/* Cliente */}
            <Form.Group className="mb-3">
              <Form.Label>Nombre del Cliente</Form.Label>
              <Form.Control
                type="text"
                name="cliente"
                placeholder="Ej: Juan Pérez"
                required
              />
            </Form.Group>

            {/* Productos */}
            <Form.Group className="mb-3">
              <Form.Label>Productos</Form.Label>

              {productos.map((prod, index) => (
                <Row className="mb-2" key={index}>
                  <Col>
                    <Form.Control
                      type="text"
                      placeholder={`Producto ${index + 1}`}
                      value={prod}
                      onChange={(e) => actualizarProducto(index, e.target.value)}
                      required
                    />
                  </Col>
                </Row>
              ))}

              <Button variant="secondary" size="sm" onClick={agregarProducto}>
                <i className="bi bi-plus-lg me-1"></i>
                Agregar producto
              </Button>
            </Form.Group>

            {/* Dirección */}
            <Form.Group className="mb-3">
              <Form.Label>Dirección de Entrega</Form.Label>
              <Form.Control
                type="text"
                name="direccion"
                placeholder="Ej: Av. Perú 123 - Lima"
                required
              />
            </Form.Group>

            {/* Indicaciones */}
            <Form.Group className="mb-3">
              <Form.Label>Indicaciones de Entrega</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="indicaciones"
                placeholder="Ej: Tocar el timbre, dejar en recepción..."
              />
            </Form.Group>

            {/* Botón */}
            <Button variant="primary" type="submit">
              Registrar Pedido
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
}
