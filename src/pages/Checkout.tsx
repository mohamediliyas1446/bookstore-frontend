import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../styles/Checkout.css";

interface Book {
  id: number;
  title: string;
  author: string;
  price: number;
  cover_image?: string;
}

export default function Checkout() {
  const navigate = useNavigate();
  const location = useLocation();
  const book = location.state as Book;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thank you, ${name}! Your order for "${book.title}" is confirmed.`);
    navigate("/");
  };

  return (
    <div className="checkout-container">
      <h1>Checkout</h1>
      <div className="checkout-details">
        <div className="book-summary">
          {book.cover_image && <img src={book.cover_image} alt={book.title} />}
          <h2>{book.title}</h2>
          <p>Author: {book.author}</p>
          <p>Price: ${book.price}</p>
        </div>
        <form className="checkout-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
          <textarea
            placeholder="Shipping Address"
            value={address}
            onChange={e => setAddress(e.target.value)}
            required
          />
          <button type="submit">Confirm Order</button>
        </form>
      </div>
      <button className="back-button" onClick={() => navigate(-1)}>Go Back</button>
    </div>
  );
}
