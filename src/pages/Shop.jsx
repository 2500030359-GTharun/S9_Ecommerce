import React, { useState } from 'react';
import { books, genres } from '../data/books';
import BookCard from '../components/BookCard';
import './Shop.css';

const Shop = () => {
    const [selectedGenre, setSelectedGenre] = useState('All');

    const filteredBooks = selectedGenre === 'All'
        ? books
        : books.filter(book => book.genre === selectedGenre);

    return (
        <div className="shop-page container">
            <h2 className="section-title text-center">Shop All Books</h2>

            <div className="filters flex justify-center items-center mb-1">
                {genres.map(genre => (
                    <button
                        key={genre}
                        className={`filter-btn ${selectedGenre === genre ? 'active' : ''}`}
                        onClick={() => setSelectedGenre(genre)}
                    >
                        {genre}
                    </button>
                ))}
            </div>

            <div className="grid book-grid">
                {filteredBooks.length > 0 ? (
                    filteredBooks.map(book => (
                        <BookCard key={book.id} book={book} />
                    ))
                ) : (
                    <p className="no-books text-center">No books found in this category.</p>
                )}
            </div>
        </div>
    );
};

export default Shop;
