import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { books } from '../data/books';
import { useCart } from '../context/CartContext';
import { FaArrowLeft, FaCartPlus } from 'react-icons/fa';
import './Product.css';

const Product = () => {
    const { id } = useParams();
    const book = books.find(b => b.id === parseInt(id));
    const { addToCart } = useCart();

    if (!book) {
        return <div className="container text-center mt-custom">Book not found</div>;
    }

    const relatedBooks = books
        .filter(b => b.genre === book.genre && b.id !== book.id)
        .slice(0, 3);

    const handleAddToCart = (e) => {
        addToCart(book);
        const btn = e.currentTarget;
        const originalText = btn.innerHTML;
        btn.innerHTML = '<span class="mr-2">✓</span> Added to Cart';
        btn.style.backgroundColor = '#10b981'; // Success color
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.backgroundColor = '';
        }, 1500);
    };

    return (
        <div className="product-page container">
            <Link to="/shop" className="back-link flex items-center mb-1">
                <FaArrowLeft className="mr-1" /> Back to Shop
            </Link>

            <div className="product-layout grid">
                <div className="product-image-section">
                    <div className="product-image-container">
                        <img
                            src={book.image}
                            alt={book.title}
                            className="product-image"
                            onError={(e) => { e.target.onerror = null; e.target.src = `https://placehold.co/300x450?text=${encodeURIComponent(book.title)}`; }}
                        />
                    </div>
                </div>

                <div className="product-details">
                    <div className="product-header">
                        <span className="product-genre">{book.genre}</span>
                        <h1 className="product-title">{book.title}</h1>
                        <h3 className="product-author">by {book.author}</h3>
                    </div>

                    <div className="product-body">
                        <p className="product-description">{book.description}</p>

                        <div className="product-meta">
                            <div className="meta-item">
                                <span className="label">Format</span>
                                <span className="value">Hardcover</span>
                            </div>
                            <div className="meta-item">
                                <span className="label">Language</span>
                                <span className="value">English</span>
                            </div>
                        </div>
                    </div>

                    <div className="product-price-section">
                        <span className="product-price">₹{book.price.toFixed(2)}</span>
                        <button
                            className="btn btn-primary btn-lg flex items-center"
                            onClick={handleAddToCart}
                        >
                            <FaCartPlus className="mr-2" /> Add to Cart
                        </button>
                    </div>
                </div>
            </div>

            {relatedBooks.length > 0 && (
                <div className="related-products">
                    <h2 className="section-title">You Might Also Like</h2>
                    <div className="grid book-grid">
                        {relatedBooks.map(related => (
                            <div key={related.id} className="related-book-card">
                                <Link to={`/product/${related.id}`}>
                                    <img src={related.image} alt={related.title} />
                                    <div className="related-info">
                                        <h4>{related.title}</h4>
                                        <span className="price">₹{related.price.toFixed(2)}</span>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Product;
