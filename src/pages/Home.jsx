import React from 'react';
import { books } from '../data/books';
import BookCard from '../components/BookCard';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
    const featuredBooks = books.slice(0, 4);

    return (
        <div className="home-page">
            <section className="hero-section text-center">
                <div className="container hero-content">
                    <div className="hero-text">
                        <h1 className="hero-title">Discover Your Next <br /><span className="highlight">Magical Adventure</span></h1>
                        <p className="hero-subtitle">From Hogwarts to history, find the perfect book for your journey.</p>
                        <div className="hero-buttons">
                            <Link to="/shop" className="btn btn-primary btn-lg">Explore Shop</Link>
                            <a href="#featured" className="btn btn-secondary btn-lg">View Featured</a>
                        </div>
                    </div>
                </div>
                <div className="hero-shape"></div>
            </section>

            <section className="categories-section container">
                <h2 className="section-title text-center">Browse by Genre</h2>
                <div className="categories-grid">
                    <Link to="/shop" className="category-card cat-fantasy">
                        <h3>Fantasy</h3>
                        <p>Escape to new worlds</p>
                    </Link>
                    <Link to="/shop" className="category-card cat-history">
                        <h3>Indian History</h3>
                        <p>Discover our past</p>
                    </Link>
                    <Link to="/shop" className="category-card cat-fiction">
                        <h3>Fiction</h3>
                        <p>Compelling stories</p>
                    </Link>
                    <Link to="/shop" className="category-card cat-exams">
                        <h3>Exams</h3>
                        <p>Prepare for success</p>
                    </Link>
                </div>
            </section>

            <section id="featured" className="featured-section container">
                <h2 className="section-title text-center">Trending Books</h2>
                <div className="grid book-grid">
                    {featuredBooks.map(book => (
                        <BookCard key={book.id} book={book} />
                    ))}
                </div>
                <div className="text-center mt-2">
                    <Link to="/shop" className="btn btn-secondary">View All Collection</Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
