import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import style from "../styles/Home.module.css";

interface Book {
  id: number;
  title: string;
  author: string;
  price: number;
  description?: string;
  cover_image?: string;
}

export default function Home() {
  const [books, setBooks] = useState<Book[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const booksPerPage = 12;
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:5000/api/books")
      .then(res => setBooks(res.data))
      .catch(err => console.log(err));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  // Filter books based on search term
  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const indexOfLastBook = currentPage * booksPerPage;
  const indexOfFirstBook = indexOfLastBook - booksPerPage;
  const currentBooks = filteredBooks.slice(indexOfFirstBook, indexOfLastBook);
  const totalPages = Math.ceil(filteredBooks.length / booksPerPage);

  return (
    <div className={style.container}>
      <div className={style.header}>
        <h1>Welcome to Bookstore 📚</h1>
        <button className={style.logoutButton} onClick={handleLogout}>Logout</button>
      </div>

      {/* Search Bar */}
      <div className={style.searchBar}>
        <input
          type="text"
          placeholder="Search by title or author..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
      </div>

      <div className={style.booksGrid}>
        {currentBooks.map(book => (
          <div className={style.bookCard} key={book.id}>
            {book.cover_image && <img src={book.cover_image} alt={book.title} />}
            <h2>{book.title}</h2>
            <p>Author: {book.author}</p>
            <p>Price: ${book.price}</p>
            {book.description && <p className={style.bookDesc}>{book.description}</p>}
            <button className={style.buyButton} onClick={() => navigate(`/books/${book.id}`)}>Buy Now</button>
          </div>
        ))}
      </div>

      <div className={style.pagination}>
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            className={currentPage === i + 1 ? style.active : ""}
            onClick={() => setCurrentPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
