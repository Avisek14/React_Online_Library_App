import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addBook } from "../redux/booksSlice";
import "./AddBook.css";

function AddBook() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Form state
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    category: "",
    description: "",
    rating: "",
  });

  // Error state for validation
  const [errors, setErrors] = useState({});

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  // Form validation
  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = "Title is required";
    if (!formData.author.trim()) newErrors.author = "Author is required";
    if (!formData.category) newErrors.category = "Category is required";
    if (!formData.description.trim()) newErrors.description = "Description is required";
    if (!formData.rating) {
      newErrors.rating = "Rating is required";
    } else if (formData.rating < 1 || formData.rating > 5) {
      newErrors.rating = "Rating must be between 1 and 5";
    }
    return newErrors;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();

    if (Object.keys(newErrors).length > 0) {
      // Show errors if validation fails
      setErrors(newErrors);
      return;
    }

    // Create new book object
    const newBook = {
      id: Date.now(), // unique id using timestamp
      title: formData.title,
      author: formData.author,
      category: formData.category,
      description: formData.description,
      rating: parseFloat(formData.rating),
      popular: false,
    };

    // Dispatch addBook action to Redux store
    dispatch(addBook(newBook));

    // Redirect to Browse Books page
    navigate("/books");
  };

  return (
    <div className="add-book">
      <div className="form-container">
        <h1>Add New Book</h1>
        <p className="form-subtitle">Fill in the details to add a book to the library</p>

        <form onSubmit={handleSubmit}>

          {/* Title */}
          <div className="form-group">
            <label>Book Title</label>
            <input
              type="text"
              name="title"
              placeholder="Enter book title"
              value={formData.title}
              onChange={handleChange}
              className={errors.title ? "input-error" : ""}
            />
            {errors.title && <span className="error-msg">{errors.title}</span>}
          </div>

          {/* Author */}
          <div className="form-group">
            <label>Author</label>
            <input
              type="text"
              name="author"
              placeholder="Enter author name"
              value={formData.author}
              onChange={handleChange}
              className={errors.author ? "input-error" : ""}
            />
            {errors.author && <span className="error-msg">{errors.author}</span>}
          </div>

          {/* Category */}
          <div className="form-group">
            <label>Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className={errors.category ? "input-error" : ""}
            >
              <option value="">Select a category</option>
              <option value="Fiction">Fiction</option>
              <option value="Non-Fiction">Non-Fiction</option>
              <option value="Sci-Fi">Sci-Fi</option>
              <option value="Fantasy">Fantasy</option>
              <option value="Mystery">Mystery</option>
            </select>
            {errors.category && <span className="error-msg">{errors.category}</span>}
          </div>

          {/* Description */}
          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              placeholder="Enter book description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              className={errors.description ? "input-error" : ""}
            />
            {errors.description && <span className="error-msg">{errors.description}</span>}
          </div>

          {/* Rating */}
          <div className="form-group">
            <label>Rating (1 - 5)</label>
            <input
              type="number"
              name="rating"
              placeholder="Enter rating (e.g. 4.5)"
              value={formData.rating}
              onChange={handleChange}
              min="1"
              max="5"
              step="0.1"
              className={errors.rating ? "input-error" : ""}
            />
            {errors.rating && <span className="error-msg">{errors.rating}</span>}
          </div>

          {/* Submit Button */}
          <button type="submit" className="submit-btn">
            Add Book
          </button>

        </form>
      </div>
    </div>
  );
}

export default AddBook;