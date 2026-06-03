import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import "./Home.css";

// List of book categories
const categories = ["Fiction", "Non-Fiction", "Sci-Fi", "Fantasy", "Mystery"];

function Home() {
  // Get books list from Redux store
  const books = useSelector((state) => state.books.booksList);

  // Filter only popular books
  const popularBooks = books.filter((book) => book.popular);

  return (
    <div className="home">

      {/* Welcome Section */}
      <section className="hero">
        <h1>Welcome to Online Library 📚</h1>
        <p>Explore thousands of books across multiple categories</p>
        <Link to="/books" className="browse-btn">Browse Books</Link>
      </section>

      {/* Categories Section */}
      <section className="categories">
        <h2>Book Categories</h2>
        <div className="category-list">
          {categories.map((cat) => (
            <Link to={`/books/${cat}`} key={cat} className="category-card">
              {cat}
            </Link>
          ))}
        </div>
      </section>

      {/* Popular Books Section */}
      <section className="popular-books">
        <h2>Popular Books</h2>
        <div className="books-grid">
          {popularBooks.map((book) => (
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
      </section>

    </div>
  );
}

export default Home;