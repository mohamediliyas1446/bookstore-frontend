import { useEffect, useState, type FormEvent } from "react";
import axios from "axios";
import "../styles/Admin.css";

interface Book {
  id?: number;
  title: string;
  author: string;
  price: number;
  description?: string;
  cover_image?: string;
}

export default function Admin() {
  const [books, setBooks] = useState<Book[]>([]);
  const [form, setForm] = useState<Book>({ title: "", author: "", price: 0, description: "", cover_image: "" });
  const [editingId, setEditingId] = useState<number | null>(null);

  const fetchBooks = () => {
    axios.get("http://localhost:5000/api/books")
      .then(res => setBooks(res.data))
      .catch(err => console.log(err));
  };

  useEffect(() => { fetchBooks(); }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (editingId) {
      axios.put(`http://localhost:5000/api/books/${editingId}`, form)
        .then(() => { fetchBooks(); setEditingId(null); setForm({ title: "", author: "", price: 0, description: "", cover_image: "" }); });
    } else {
      axios.post("http://localhost:5000/api/books", form)
        .then(() => { fetchBooks(); setForm({ title: "", author: "", price: 0, description: "", cover_image: "" }); });
    }
  };

  const handleEdit = (book: Book) => {
    setEditingId(book.id || null);
    setForm(book);
  };

  const handleDelete = (id: number) => {
    axios.delete(`http://localhost:5000/api/books/${id}`)
      .then(fetchBooks);
  };

  return (
    <div className="admin-panel">
      <h1 className="admin-title">Admin Panel</h1>
      <form onSubmit={handleSubmit} className="admin-form">
        <input type="text" placeholder="Title" value={form.title} onChange={e => setForm({...form, title: e.target.value})} required />
        <input type="text" placeholder="Author" value={form.author} onChange={e => setForm({...form, author: e.target.value})} required />
        <input type="number" placeholder="Price" value={form.price} onChange={e => setForm({...form, price: Number(e.target.value)})} required />
        <input type="text" placeholder="Cover Image URL" value={form.cover_image} onChange={e => setForm({...form, cover_image: e.target.value})} />
        <textarea placeholder="Description" value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
        <button type="submit" className="admin-submit">{editingId ? "Update Book" : "Add Book"}</button>
      </form>

      <div className="admin-books-grid">
        {books.map(book => (
          <div className="admin-book-card" key={book.id}>
            {book.cover_image && <img src={book.cover_image} alt={book.title} />}
            <h2>{book.title}</h2>
            <p>Author: {book.author}</p>
            <p>Price: ${book.price}</p>
            {book.description && <p className="admin-desc">{book.description}</p>}
            <div className="admin-actions">
              <button onClick={() => handleEdit(book)}>Edit</button>
              <button onClick={() => book.id && handleDelete(book.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
