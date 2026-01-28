import React, { useState } from 'react';
import { Form, Button, Card, Container } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const PaymentPage = () => {
  const [paymentMethod, setPaymentMethod] = useState('Stripe');
  const navigate = useNavigate();

  const submitHandler = (e) => {
    e.preventDefault();
    localStorage.setItem('paymentMethod', paymentMethod);
    navigate('/placeorder');
  };

  return (
    <Container>
      <Card className="mt-5">
        <Card.Body>
          <Card.Title className="text-center mb-4">Payment Method</Card.Title>
          
          <Form onSubmit={submitHandler}>
            <Form.Group className="mb-4">
              <Form.Label as="legend">Select Payment Method</Form.Label>
              <Form.Check
                type="radio"
                label="Credit/Debit Card (Stripe)"
                id="stripe"
                name="paymentMethod"
                value="Stripe"
                checked={paymentMethod === 'Stripe'}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="mb-2"
              />
              <Form.Check
                type="radio"
                label="PayPal"
                id="paypal"
                name="paymentMethod"
                value="PayPal"
                checked={paymentMethod === 'PayPal'}
                onChange={(e) => setPaymentMethod(e.target.value)}
                disabled
                className="mb-2"
              />
              <Form.Check
                type="radio"
                label="Cash on Delivery"
                id="cod"
                name="paymentMethod"
                value="COD"
                checked={paymentMethod === 'COD'}
                onChange={(e) => setPaymentMethod(e.target.value)}
                disabled
              />
            </Form.Group>

            <div className="d-flex justify-content-between">
              <Button variant="secondary" onClick={() => navigate('/shipping')}>
                Back to Shipping
              </Button>
              <Button type="submit" variant="primary">
                Continue to Place Order
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default PaymentPage;