import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FaCartPlus } from 'react-icons/fa';
import './BookCard.css';

const BookCard = ({ book }) => {
    const { addToCart } = useCart();

    const handleAddToCart = (e) => {
        e.preventDefault(); // Prevent link navigation if inside a link, though button is separate usually
        addToCart(book);
        // Simple visual feedback could be improved with a real toast library
        // For now, let's rely on the cart count updating in the header
        const btn = e.currentTarget;
        const originalText = btn.innerHTML;
        btn.innerHTML = '<span class="mr-1">✓</span> Added';
        btn.classList.add('btn-success');
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.classList.remove('btn-success');
        }, 1500);
    };

    return (
        <div className="book-card">
            <Link to={`/product/${book.id}`}>
                <img
                    src={book.image}
                    alt={book.title}
                    className="book-image"
                    onError={(e) => { e.target.onerror = null; e.target.src = `https://placehold.co/300x450?text=${encodeURIComponent(book.title)}`; }}
                />
            </Link>
            <div className="book-info">
                <span className="book-genre">{book.genre}</span>
                <Link to={`/product/${book.id}`}>
                    <h3 className="book-title">{book.title}</h3>
                </Link>
                <p className="book-author">{book.author}</p>
                <div className="book-footer flex justify-between items-center">
                    <span className="book-price">₹{book.price.toFixed(2)}</span>
                    <button
                        className="btn btn-primary btn-sm flex items-center"
                        onClick={handleAddToCart}
                    >
                        <FaCartPlus className="mr-1" /> Add
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BookCard;
