import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Row, Col, ListGroup, Image, Card, Button, Form } from 'react-bootstrap';
import { FaTrash } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const CartPage = () => {
  const { cart, loading, updateCartItem, removeFromCart, fetchCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  const updateQuantity = (itemId, quantity) => {
    if (quantity > 0) {
      updateCartItem(itemId, quantity);
    }
  };

  const checkoutHandler = () => {
    navigate('/shipping');
  };

  if (loading || !cart) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <Row>
      <Col md={8}>
        <h1>Shopping Cart</h1>
        {cart.items.length === 0 ? (
          <Card>
            <Card.Body className="text-center">
              <h4>Your cart is empty</h4>
              <Link to="/" className="btn btn-primary mt-3">
                Go Shopping
              </Link>
            </Card.Body>
          </Card>
        ) : (
          <ListGroup variant="flush">
            {cart.items.map((item) => (
              <ListGroup.Item key={item._id}>
                <Row className="align-items-center">
                  <Col md={2}>
                    <Image
                      src={item.product?.image}
                      alt={item.product?.name}
                      fluid
                      rounded
                      className="cart-item-image"
                    />
                  </Col>
                  <Col md={3}>
                    <Link to={`/product/${item.product?._id}`}>
                      {item.product?.name}
                    </Link>
                  </Col>
                  <Col md={2}>${item.price.toFixed(2)}</Col>
                  <Col md={3}>
                    <div className="d-flex align-items-center">
                      <Button
                        variant="outline-secondary"
                        size="sm"
                        className="quantity-btn"
                        onClick={() => updateQuantity(item._id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                      >
                        -
                      </Button>
                      <Form.Control
                        type="number"
                        value={item.quantity}
                        min="1"
                        max={item.product?.stock}
                        onChange={(e) => updateQuantity(item._id, Number(e.target.value))}
                        className="mx-2 text-center"
                        style={{ width: '60px' }}
                      />
                      <Button
                        variant="outline-secondary"
                        size="sm"
                        className="quantity-btn"
                        onClick={() => updateQuantity(item._id, item.quantity + 1)}
                        disabled={item.quantity >= item.product?.stock}
                      >
                        +
                      </Button>
                    </div>
                  </Col>
                  <Col md={2}>
                    <div className="d-flex align-items-center justify-content-between">
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => removeFromCart(item._id)}
                      >
                        <FaTrash />
                      </Button>
                    </div>
                  </Col>
                </Row>
              </ListGroup.Item>
            ))}
          </ListGroup>
        )}
      </Col>
      
      <Col md={4}>
        <Card>
          <ListGroup variant="flush">
            <ListGroup.Item>
              <h3>
                Subtotal ({cart.items.reduce((acc, item) => acc + item.quantity, 0)})
                items
              </h3>
              <h4 className="mt-2">${cart.totalPrice.toFixed(2)}</h4>
            </ListGroup.Item>
            <ListGroup.Item>
              <Button
                type="button"
                className="btn-block w-100"
                disabled={cart.items.length === 0}
                onClick={checkoutHandler}
              >
                Proceed To Checkout
              </Button>
            </ListGroup.Item>
            <ListGroup.Item>
              <Link to="/" className="btn btn-light w-100">
                Continue Shopping
              </Link>
            </ListGroup.Item>
          </ListGroup>
        </Card>
      </Col>
    </Row>
  );
};

export default CartPage;