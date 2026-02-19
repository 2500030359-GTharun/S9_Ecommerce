import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { FaShoppingCart, FaUser, FaBookOpen } from 'react-icons/fa';
import './Header.css';

const Header = () => {
    const { user, logout } = useAuth();
    const { cart } = useCart();

    const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <header className="header">
            <div className="container flex justify-between items-center">
                <Link to="/" className="logo flex items-center">
                    <div className="logo-icon-wrapper">
                        <FaBookOpen className="logo-icon" />
                    </div>
                    <span>BookWorld</span>
                </Link>
                <nav>
                    <ul className="flex items-center">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/shop">Shop</Link></li>
                        <li>
                            <Link to="/cart" className="cart-link">
                                <FaShoppingCart />
                                {cartItemCount > 0 && <span className="cart-count">{cartItemCount}</span>}
                            </Link>
                        </li>
                        <li>
                            {user ? (
                                <div className="user-menu flex items-center">
                                    <span className="user-name">Hi, {user.name}</span>
                                    <button onClick={logout} className="btn btn-secondary btn-sm">Logout</button>
                                </div>
                            ) : (
                                <Link to="/login" className="flex items-center">
                                    <FaUser className="mr-1" /> Login
                                </Link>
                            )}
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;
