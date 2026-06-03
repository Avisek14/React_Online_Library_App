import { useLocation, Link } from "react-router-dom";
import "./NotFound.css";

// 404 Page - No Navbar as per requirement
function NotFound() {
  // Get the invalid URL the user tried to visit
  const location = useLocation();

  return (
    <div className="not-found-page">
      <div className="not-found-container">
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <p>The page you are looking for does not exist:</p>

        {/* Display the invalid route URL */}
        <p className="invalid-url">{location.pathname}</p>

        {/* Link back to Home */}
        <Link to="/" className="home-btn">
          Go Back to Home
        </Link>
      </div>
    </div>
  );
}

export default NotFound;