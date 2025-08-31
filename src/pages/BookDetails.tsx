import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/BookDetails.css";

interface Book {
  id: number;
  title: string;
  author: string;
  price: number;
  description?: string;
  cover_image?: string;
}

export default function BookDetails() {
  const { id } = useParams<{ id: string }>();
  const [book, setBook] = useState<Book | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:5000/api/books/${id}`)
      .then(res => setBook(res.data))
      .catch(err => console.log(err));
  }, [id]);


  if (!book) return <p className="loading">Loading book details...</p>;

  return (
    <div className="book-details-container">
      <div className="book-image">
        {book.cover_image && <img src={book.cover_image} alt={book.title} />}
      </div>
      <div className="book-info">
        <h1>{book.title}</h1>
        <h3>By {book.author}</h3>
        <p className="book-price">${book.price}</p>
        {book.description && <p className="book-description">{book.description}</p>}
        <button className="buy-now-button" onClick={() => navigate("/checkout", { state: book })}>Buy Now</button>
        <button className="back-button" onClick={() => navigate(-1)}>Go Back</button>
      </div>
    </div>
  );
}
