import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import "./BrowseBooks.css";

function BrowseBooks() {
  // Get category from URL params (e.g., /books/Fiction)
  const { category } = useParams();

  // Get books list from Redux store
  const books = useSelector((state) => state.books.booksList);

  // Search state
  const [search, setSearch] = useState("");

  // Filter books by category if category param exists
  const categoryFiltered = category
    ? books.filter((book) => book.category === category)
    : books;

  // Further filter by search (title or author)
  const filteredBooks = categoryFiltered.filter(
    (book) =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="browse">

      <h1>{category ? `${category} Books` : "All Books"}</h1>

      {/* Search Bar */}
      <input
        type="text"
        className="search-bar"
        placeholder="Search by title or author..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Category Filter Links */}
      <div className="category-filters">
        <Link to="/books" className={!category ? "active-cat" : ""}>All</Link>
        {["Fiction", "Non-Fiction", "Sci-Fi", "Fantasy", "Mystery"].map((cat) => (
          <Link
            to={`/books/${cat}`}
            key={cat}
            className={category === cat ? "active-cat" : ""}
          >
            {cat}
          </Link>
        ))}
      </div>

      {/* Books Grid */}
      {filteredBooks.length === 0 ? (
        <p className="no-books">No books found.</p>
      ) : (
        <div className="books-grid">
          {filteredBooks.map((book) => (
            <div className="book-card" key={book.id}>
              <h3>{book.title}</h3>
              <p className="author">by {book.author}</p>
              <p className="category">{book.category}</p>
              <p className="rating">⭐ {book.rating}</p>
              <Link to={`/book/${book.id}`} className="details-btn">
                View Details
              </Link>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

export default BrowseBooks;