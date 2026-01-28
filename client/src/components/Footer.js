import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer className="bg-dark text-white mt-5 py-3">
      <Container>
        <Row>
          <Col className="text-center">
            <p className="mb-0">
              &copy; {new Date().getFullYear()} ShopEasy. All Rights Reserved.
            </p>
            <small className="text-muted">
              Built with React, Node.js, and MongoDB
            </small>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;