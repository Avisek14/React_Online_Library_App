import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import "./BookDetails.css";

function BookDetails() {
  // Get book id from URL params (e.g., /book/1)
  const { id } = useParams();

  // Get books list from Redux store
  const books = useSelector((state) => state.books.booksList);

  // Find the book with matching id
  const book = books.find((b) => b.id === parseInt(id));

  // If book not found
  if (!book) {
    return (
      <div className="not-found">
        <h2>Book not found!</h2>
        <Link to="/books" className="back-btn">Back to Browse</Link>
      </div>
    );
  }

  return (
    <div className="book-details">

      {/* Book Detail Card */}
      <div className="details-card">
        <span className="detail-category">{book.category}</span>
        <h1>{book.title}</h1>
        <p className="detail-author">by {book.author}</p>
        <p className="detail-rating">⭐ {book.rating} / 5</p>
        <p className="detail-description">{book.description}</p>

        {/* Back to Browse Button */}
        <Link to="/books" className="back-btn">
          ← Back to Browse
        </Link>
      </div>

    </div>
  );
}

export default BookDetails;