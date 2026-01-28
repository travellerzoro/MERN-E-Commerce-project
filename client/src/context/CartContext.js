import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchCart = async () => {
    try {
      const { data } = await axios.get('/api/cart');
      setCart(data);
    } catch (error) {
      console.error('Error fetching cart:', error);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      fetchCart();
    }
  }, []);

  const addToCart = async (productId, quantity = 1) => {
    try {
      setLoading(true);
      const { data } = await axios.post('/api/cart/add', { productId, quantity });
      setCart(data);
      toast.success('Added to cart!');
      return { success: true };
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to add to cart');
      return { success: false, error: error.response?.data?.error };
    } finally {
      setLoading(false);
    }
  };

  const updateCartItem = async (itemId, quantity) => {
    try {
      const { data } = await axios.put(`/api/cart/update/${itemId}`, { quantity });
      setCart(data);
      toast.success('Cart updated!');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to update cart');
    }
  };

  const removeFromCart = async (itemId) => {
    try {
      const { data } = await axios.delete(`/api/cart/remove/${itemId}`);
      setCart(data);
      toast.success('Item removed from cart');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to remove item');
    }
  };

  const clearCart = async () => {
    try {
      const { data } = await axios.delete('/api/cart/clear');
      setCart(data);
      toast.success('Cart cleared');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to clear cart');
    }
  };

  const value = {
    cart,
    loading,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
    fetchCart
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};