import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import "./Working.css";

function WorkingProcess() {
  return (
    <section className="working-section">
      <Container>
        <div className="section-title text-center">
          <p className="subtitle">Working Process</p>
          <h2>How we works?</h2>
        </div>

        <Row className="mt-5">
          {/* Card 1 */}
          <Col md={4}>
            <Card className="process-card">
              <Card.Body>
                <h1 className="number">01</h1>
                <h5 className="tit">Make Appointment</h5>
                <p>
                  It is a long established fact that a reader will be distracted
                  by the readable content.
                </p>
                <Button className="but" variant="light">View More</Button>
              </Card.Body>
            </Card>
          </Col>

          {/* Card 2 (اللي في النص برتقالي) */}
          <Col md={4}>
            <Card className="process-card active-card">
              <Card.Body>
                <h1 className="number">02</h1>
                <h5>Take Treatment</h5>
                <p>
                  It is a long established fact that a reader will be distracted
                  by the readable content.
                </p>
                <Button variant="light">View More</Button>
              </Card.Body>
            </Card>
          </Col>

          {/* Card 3 */}
          <Col md={4}>
            <Card className="process-card">
              <Card.Body>
                <h1 className="number">03</h1>
                <h5 className="tit">Registration</h5>
                <p>
                  It is a long established fact that a reader will be distracted
                  by the readable content.
                </p>
                <Button className="but" variant="light">View More</Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default WorkingProcess;