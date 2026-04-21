import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import './Service.css';
import Banner from '../Banner/Banner';

const Services = () => {
  // بيانات الخدمات كما تظهر في التصميم
  const servicesData = [
    { id: 1, title: 'Diagnostics', icon: '🩺', desc: 'Phasellus venenatis porta rhoncus. Integer et viverra felis.' },
    { id: 2, title: 'Treatment', icon: '💊', desc: 'Phasellus venenatis porta rhoncus. Integer et viverra felis.' },
    { id: 3, title: 'Surgery', icon: '🏥', desc: 'Phasellus venenatis porta rhoncus. Integer et viverra felis.' },
    { id: 4, title: 'Emergency', icon: '🚑', desc: 'Phasellus venenatis porta rhoncus. Integer et viverra felis.' },
    { id: 5, title: 'Vaccination', icon: '💉', desc: 'Phasellus venenatis porta rhoncus. Integer et viverra felis.' },
    { id: 6, title: 'Patient Care', icon: '🛌', desc: 'Phasellus venenatis porta rhoncus. Integer et viverra felis.' },
  ];


  return (
    <>
     <Banner  title='Services' secTitle='Services'/>
    <section className="services-section py-5">
      <Container>
        <Row className="gy-4">
          {servicesData.map((service) => (
            <Col key={service.id} xs={12} md={6} lg={4}>
              <Card className="service-card border-0 shadow-sm">
                <Card.Body className="p-4">
                  {/* Icon Wrapper */}
                  <div className="icon-box mb-3">
                    <span className="service-icon">{service.icon}</span>
                  </div>
                  
                  <Card.Title className="service-title mb-3">
                    {service.title}
                  </Card.Title>
                  
                  <Card.Text className="service-desc text-muted mb-4">
                    {service.desc}
                  </Card.Text>
                  
                  <button className="btn-view-more">View More</button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>




 
    
    </>
   
  );
};

export default Services;