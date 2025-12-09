import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { usePedidos } from "../context/PedidosContext";


function VerPedidos() {
    const { pedidos, moverPedido } = usePedidos();

    const columnas = [
        { titulo: "En preparación", estado: "preparacion" },
        { titulo: "Por recoger", estado: "por_recoger" },
        { titulo: "Por entregar", estado: "por_entregar" },
        { titulo: "Entregados", estado: "entregado" },
    ];

    return (
        <Container className="mt-4">
            <h2 className="mb-4">Gestión de Pedidos</h2>

            <Row>
                {columnas.map((col) => (
                    <Col md={3} key={col.estado}>
                        <h4 className="text-center mb-3">{col.titulo}</h4>

                        {pedidos
                            .filter((p) => p.estado === col.estado)
                            .map((pedido) => (
                                <Card key={pedido.id} className="mb-3 shadow-sm">
                                    <Card.Body>
                                        <Card.Title>Pedido #{pedido.id}</Card.Title>

                                        <Card.Text>
                                            <strong>Cliente:</strong> {pedido.cliente} <br />
                                            <strong>Producto:</strong> {pedido.producto} <br />
                                            <strong>Dirección:</strong> {pedido.direccion}
                                        </Card.Text>

                                        {pedido.estado !== "entregado" ? (
                                            <Button
                                                variant="primary"
                                                size="sm"
                                                onClick={() => moverPedido(pedido.id)}
                                            >
                                                Mover a siguiente estado →
                                            </Button>
                                        ) : (
                                            <span className="text-success fw-bold">
                                                ✓ Entregado
                                            </span>
                                        )}
                                    </Card.Body>
                                </Card>
                            ))}
                    </Col>
                ))}
            </Row>
        </Container>
    );
}

export default VerPedidos;
