import { books } from './src/data/books.js';

try {
    console.log("Books loaded successfully. Count:", books.length);
    books.forEach(b => {
        if (!b.id || !b.title) console.error("Invalid book:", b);
    });
} catch (error) {
    console.error("Error loading books:", error);
}
