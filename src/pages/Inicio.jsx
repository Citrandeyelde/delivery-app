import Card from "react-bootstrap/Card";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

export default function Inicio() {
  return (
    <div className="container">
      <h2 className="mb-4">
        <i className="bi bi-speedometer2 me-2"></i>
        Resumen General
      </h2>

      {/* FILA 1 → tarjetas de estado */}
      <Row className="mb-4">
        <Col md={4} className="mb-3">
          <Card className="shadow-sm border-0">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h5 className="mb-1">Pedidos del Día</h5>
                  <h2 className="fw-bold text-primary">12</h2>
                </div>
                <i className="bi bi-bag-check-fill fs-1 text-primary"></i>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4} className="mb-3">
          <Card className="shadow-sm border-0">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h5 className="mb-1">Entregados</h5>
                  <h2 className="fw-bold text-success">9</h2>
                </div>
                <i className="bi bi-check-circle-fill fs-1 text-success"></i>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4} className="mb-3">
          <Card className="shadow-sm border-0">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h5 className="mb-1">Pendientes</h5>
                  <h2 className="fw-bold text-warning">3</h2>
                </div>
                <i className="bi bi-hourglass-split fs-1 text-warning"></i>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* FILA 2 → tabla rápida */}
      <h4 className="mt-4 mb-3">
        <i className="bi bi-list-ul me-2"></i>
        Últimos pedidos
      </h4>

      <div className="table-responsive">
        <table className="table table-striped table-hover">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Cliente</th>
              <th>Dirección</th>
              <th>Estado</th>
              <th>Hora</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>#0012</td>
              <td>Ana Torres</td>
              <td>Av. Perú 123</td>
              <td>
                <span className="badge bg-success">Entregado</span>
              </td>
              <td>10:20 AM</td>
            </tr>
            <tr>
              <td>#0013</td>
              <td>Juan Pérez</td>
              <td>Mz. B Lt. 14</td>
              <td>
                <span className="badge bg-warning text-dark">Pendiente</span>
              </td>
              <td>10:45 AM</td>
            </tr>
            <tr>
              <td>#0014</td>
              <td>Lucía Medina</td>
              <td>Jr. Lima 204</td>
              <td>
                <span className="badge bg-warning text-dark">Pendiente</span>
              </td>
              <td>11:10 AM</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
