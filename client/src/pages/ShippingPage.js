import React, { useState } from 'react';
import { Form, Button, Card, Container } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ShippingPage = () => {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();

  const [shippingAddress, setShippingAddress] = useState({
    street: user?.address?.street || '',
    city: user?.address?.city || '',
    state: user?.address?.state || '',
    zipCode: user?.address?.zipCode || '',
    country: user?.address?.country || ''
  });

  const submitHandler = async (e) => {
    e.preventDefault();
    
    // Update user profile with shipping address
    await updateProfile({ address: shippingAddress });
    
    // Navigate to payment page
    navigate('/payment');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setShippingAddress(prev => ({ ...prev, [name]: value }));
  };

  return (
    <Container>
      <Card className="mt-5">
        <Card.Body>
          <Card.Title className="text-center mb-4">Shipping Address</Card.Title>
          
          <Form onSubmit={submitHandler}>
            <Form.Group className="mb-3" controlId="street">
              <Form.Label>Street Address</Form.Label>
              <Form.Control
                type="text"
                name="street"
                placeholder="Enter street address"
                value={shippingAddress.street}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Row className="mb-3">
              <Form.Group as={Col} controlId="city">
                <Form.Label>City</Form.Label>
                <Form.Control
                  type="text"
                  name="city"
                  placeholder="Enter city"
                  value={shippingAddress.city}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group as={Col} controlId="state">
                <Form.Label>State</Form.Label>
                <Form.Control
                  type="text"
                  name="state"
                  placeholder="Enter state"
                  value={shippingAddress.state}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group as={Col} controlId="zipCode">
                <Form.Label>Zip Code</Form.Label>
                <Form.Control
                  type="text"
                  name="zipCode"
                  placeholder="Enter zip code"
                  value={shippingAddress.zipCode}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Row>

            <Form.Group className="mb-3" controlId="country">
              <Form.Label>Country</Form.Label>
              <Form.Control
                type="text"
                name="country"
                placeholder="Enter country"
                value={shippingAddress.country}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <div className="d-flex justify-content-between">
              <Button variant="secondary" onClick={() => navigate('/cart')}>
                Back to Cart
              </Button>
              <Button type="submit" variant="primary">
                Continue to Payment
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default ShippingPage;