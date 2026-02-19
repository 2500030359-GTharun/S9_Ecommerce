import React from 'react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import { FaTrash, FaMinus, FaPlus } from 'react-icons/fa';
import './Cart.css';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity, clearCart, total } = useCart();
    const navigate = useNavigate();

    if (cart.length === 0) {
        return (
            <div className="container text-center mt-5">
                <h2>Your cart is empty</h2>
                <Link to="/shop" className="btn btn-primary mt-1">Start Shopping</Link>
            </div>
        );
    }

    return (
        <div className="cart-page container">
            <h2 className="section-title">Your Shopping Cart</h2>

            <div className="cart-grid">
                <div className="cart-items">
                    {cart.map(item => (
                        <div key={item.id} className="cart-item">
                            <img src={item.image} alt={item.title} className="cart-item-image" />
                            <div className="cart-item-details">
                                <h3>{item.title}</h3>
                                <p className="cart-item-price">₹{item.price.toFixed(2)}</p>
                                <div className="quantity-controls flex items-center">
                                    <button
                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                        disabled={item.quantity <= 1}
                                        className="qty-btn"
                                    >
                                        <FaMinus />
                                    </button>
                                    <span className="qty-value">{item.quantity}</span>
                                    <button
                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        className="qty-btn"
                                    >
                                        <FaPlus />
                                    </button>
                                </div>
                            </div>
                            <div className="cart-item-actions">
                                <p className="item-total">₹{(item.price * item.quantity).toFixed(2)}</p>
                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="remove-btn"
                                >
                                    <FaTrash />
                                </button>
                            </div>
                        </div>
                    ))}
                    <button onClick={clearCart} className="btn btn-outline-danger mt-1">Clear Cart</button>
                </div>

                <div className="cart-summary">
                    <h3>Order Summary</h3>
                    <div className="summary-row flex justify-between">
                        <span>Subtotal</span>
                        <span>₹{total.toFixed(2)}</span>
                    </div>
                    <div className="summary-row flex justify-between">
                        <span>Shipping</span>
                        <span>Free</span>
                    </div>
                    <hr />
                    <div className="summary-row total flex justify-between">
                        <span>Total</span>
                        <span>₹{total.toFixed(2)}</span>
                    </div>
                    <button
                        onClick={() => navigate('/checkout')}
                        className="btn btn-primary w-full mt-1"
                    >
                        Proceed to Checkout
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Cart;
