import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import './Checkout.css';

const Checkout = () => {
    const { cart, total, clearCart } = useCart();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        fullName: '',
        address: '',
        city: '',
        zip: '',
        cardName: '',
        cardNumber: '',
        expiry: '',
        cvv: ''
    });

    if (cart.length === 0) {
        navigate('/shop');
        return null;
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Mock processing
        alert('Order placed successfully! Thank you for your purchase.');
        clearCart();
        navigate('/');
    };

    return (
        <div className="checkout-page container">
            <h2 className="section-title text-center">Checkout</h2>

            <div className="checkout-container">
                <form onSubmit={handleSubmit} className="checkout-form">
                    <div className="form-section">
                        <h3>Shipping Details</h3>
                        <div className="form-group">
                            <label>Full Name</label>
                            <input
                                type="text"
                                name="fullName"
                                required
                                value={formData.fullName}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-group">
                            <label>Address</label>
                            <input
                                type="text"
                                name="address"
                                required
                                value={formData.address}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label>City</label>
                                <input
                                    type="text"
                                    name="city"
                                    required
                                    value={formData.city}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="form-group">
                                <label>ZIP Code</label>
                                <input
                                    type="text"
                                    name="zip"
                                    required
                                    value={formData.zip}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="form-section">
                        <h3>Payment Details</h3>
                        <div className="form-group">
                            <label>Name on Card</label>
                            <input
                                type="text"
                                name="cardName"
                                required
                                value={formData.cardName}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-group">
                            <label>Card Number</label>
                            <input
                                type="text"
                                name="cardNumber"
                                required
                                placeholder="0000 0000 0000 0000"
                                value={formData.cardNumber}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label>Expiry Date</label>
                                <input
                                    type="text"
                                    name="expiry"
                                    required
                                    placeholder="MM/YY"
                                    value={formData.expiry}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="form-group">
                                <label>CVV</label>
                                <input
                                    type="text"
                                    name="cvv"
                                    required
                                    value={formData.cvv}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="order-summary-box">
                        <h3>Total to Pay: ${total.toFixed(2)}</h3>
                        <button type="submit" className="btn btn-primary w-full mt-1">Place Order</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Checkout;
