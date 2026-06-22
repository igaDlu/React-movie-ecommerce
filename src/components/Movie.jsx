import { useNavigate, useParams } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import AppContext from "../Context/Context";
import axios from "../axios";

const Movie = () => {
  const { id } = useParams();
  const { addToCart, removeFromCart, refreshData } = useContext(AppContext);
  const [movie, setMovie] = useState(null);
  const [imageUrl, setImageUrl] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const response = await axios.get(
          `http://localhost:8080/app/movie/${id}`
        );
        setMovie(response.data);
        if (response.data.imageName) {
          fetchImage();
        }
      } catch (error) {
        console.error("Error fetching movie:", error);
      }
    };

    const fetchImage = async () => {
      try {
        const response = await axios.get(
          `http://localhost:8080/app/movie/${id}/image`,
          { responseType: "blob" }
        );
        setImageUrl(URL.createObjectURL(response.data));
      } catch (error) {
        console.error("Error fetching image:", error);
      }
    };

    fetchMovie();
  }, [id]);

  const deleteMovie = async () => {
    if (window.confirm("Are you sure you want to delete this movie?")) {
      try {
        await axios.delete(`http://localhost:8080/app/movie/${id}`);
        removeFromCart(id);
        alert("Movie deleted successfully");
        refreshData();
        navigate("/");
      } catch (error) {
        console.error("Error deleting movie:", error);
      }
    }
  };

  const handleEditClick = () => {
    navigate(`/movie/update/${id}`);
  };

  const handleAddToCart = () => {
    addToCart(movie);
    alert("Movie added to cart");
  };

  if (!movie) {
    return (
      <h2 className="text-center" style={{ padding: "10rem" }}>
        Loading...
      </h2>
    );
  }

  return (
    <>
      <div className="containers" style={{ display: "flex", padding: "2rem" }}>
        <img
          className="left-column-img"
          src={imageUrl}
          alt={movie.imageName}
          style={{ width: "50%", height: "auto", borderRadius: "8px" }}
        />

        <div className="right-column" style={{ width: "50%", paddingLeft: "2rem" }}>
          <div className="product-description">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: "1.2rem", fontWeight: 'lighter', textTransform: 'uppercase' }}>
                {movie.genre}
              </span>
              <div className="release-date" style={{ marginBottom: "2rem" }}>
                <h6>Listed: <span><i>{movie.releaseDate ? new Date(movie.releaseDate).toLocaleDateString() : "N/A"}</i></span></h6>
              </div>
            </div>

            <h1 style={{ fontSize: "2.5rem", marginBottom: "0.5rem", textTransform: 'capitalize', letterSpacing: '1px' }}>
              {movie.title}
            </h1>
            <h4 style={{ marginBottom: "1.5rem", color: "#555" }}>Directed by: <i>{movie.director}</i></h4>
            
            <p style={{ fontWeight: 'bold', fontSize: '1rem', margin: '10px 0px 5px' }}>MOVIE DESCRIPTION:</p>
            <p style={{ marginBottom: "1rem" }}>{movie.description || "No description available."}</p>
            
            <p><strong>Duration:</strong> {movie.timeMins} mins</p>
          </div>

          <div className="product-price" style={{ margin: "2rem 0" }}>
            <span style={{ fontSize: "2.5rem", fontWeight: "bold", display: "block", marginBottom: "1rem" }}>
              {"$" + movie.price}
            </span>
            <button
              className={`btn ${!movie.movieAvailable ? "btn-secondary disabled" : "btn-primary"}`}
              onClick={handleAddToCart}
              disabled={!movie.movieAvailable}
              style={{
                padding: "1rem 2rem",
                fontSize: "1.1rem",
                borderRadius: "5px",
                cursor: "pointer",
                width: "100%",
                maxWidth: "300px"
              }}
            >
              {movie.movieAvailable ? "Add to cart" : "Out of Stock"}
            </button>
            <h6 style={{ marginTop: "1rem" }}>
              Stock Available:{" "}
              <i style={{ color: movie.stockQuantity > 0 ? "green" : "red", fontWeight: "bold" }}>
                {movie.stockQuantity}
              </i>
            </h6>
          </div>

          <div className="update-button" style={{ display: "flex", gap: "1rem" }}>
            <button
              className="btn btn-outline-primary"
              type="button"
              onClick={handleEditClick}
              style={{ flex: 1, padding: "0.8rem" }}
            >
              Update
            </button>
            <button
              className="btn btn-outline-danger"
              type="button"
              onClick={deleteMovie}
              style={{ flex: 1, padding: "0.8rem" }}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Movie;