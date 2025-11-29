import { useState } from 'react';
import { Link } from 'react-router-dom';

const books = [
  { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', price: 10.00 },
  { id: 2, title: '1984', author: 'George Orwell', price: 12.00 },
  { id: 3, title: 'To Kill a Mockingbird', author: 'Harper Lee', price: 9.00 },
  { id: 4, title: 'Pride and Prejudice', author: 'Jane Austen', price: 11.00 },
];

function Home() {
  const [search, setSearch] = useState('');
  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(search.toLowerCase()) ||
    book.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container page-padding">
      <h1 className="page-title">Welcome to Our Online Bookstore</h1>
      <input
        type="text"
        placeholder="Search books by title or author..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />
      <div className="book-grid">
        {filteredBooks.map(book => (
          <div key={book.id} className="book-card">
            <h2 className="book-title">{book.title}</h2>
            <p>by {book.author}</p>
            <p>${book.price}</p>
            <Link to={`/book/${book.id}`} className="book-link">View Details</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;