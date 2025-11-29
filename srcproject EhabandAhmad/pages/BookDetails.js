import { useParams } from 'react-router-dom';
import { useState } from 'react';

const books = [
  { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', price: 10.99, description: 'A classic novel about the American Dream.' },
  { id: 2, title: '1984', author: 'George Orwell', price: 12.99, description: 'A dystopian novel about totalitarianism.' },
  { id: 3, title: 'To Kill a Mockingbird', author: 'Harper Lee', price: 9.99, description: 'A story of racial injustice and childhood.' },
  { id: 4, title: 'Pride and Prejudice', author: 'Jane Austen', price: 11.99, description: 'A romantic novel of manners.' },
];

function BookDetails() {
  const { id } = useParams();
  const book = books.find(b => b.id == id);
  const [cart, setCart] = useState([]);

  const addToCart = () => {
    setCart([...cart, book]);
    alert(`${book.title} added to cart!`);
  };

  return (
    <div className="container page-padding">
      {book ? (
        <>
          <h1 className="book-details-title">{book.title}</h1>
          <p>by {book.author}</p>
          <p>${book.price}</p>
          <p>{book.description}</p>
          <button onClick={addToCart} className="book-buy-button">Buy Now</button>
        </>
      ) : (
        <p>Book not found.</p>
      )}
    </div>
  );
}

export default BookDetails;