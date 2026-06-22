import React, { useState } from "react";
import axios from "axios";

const AddMovie = () => {
  const [movie, setMovie] = useState({
    title: "",
    director: "",
    genre: "",
    timeMins: "", // Dodane zgodnie z modelem Java
    description: "",
    releaseDate: "",
    price: "",
    movieAvailable: false,
  });
  const [image, setImage] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setMovie({ ...movie, [name]: value });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const submitHandler = (event) => {
    event.preventDefault();
    const formData = new FormData();
    
    // Klucze zgodne z @RequestPart w Twoim MovieController
    formData.append("image", image);
    formData.append(
      "movie", 
      new Blob([JSON.stringify(movie)], { type: "application/json" })
    );

    axios
      .post("http://localhost:8080/app/movie", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      .then((response) => {
        console.log("Movie added successfully:", response.data);
        alert("Movie added successfully");
      })
      .catch((error) => {
        console.error("Error adding movie:", error);
        alert("Error adding movie");
      });
  };

  return (
    <div className="container">
      <div className="center-container">
        <form className="row g-3 pt-5" onSubmit={submitHandler}>
          {/* TITLE */}
          <div className="col-md-6">
            <label className="form-label"><h6>Movie Title</h6></label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter title"
              onChange={handleInputChange}
              value={movie.title}
              name="title"
            />
          </div>

          {/* DIRECTOR */}
          <div className="col-md-6">
            <label className="form-label"><h6>Director</h6></label>
            <input
              type="text"
              name="director"
              className="form-control"
              placeholder="Enter director name"
              value={movie.director}
              onChange={handleInputChange}
            />
          </div>

          {/* DURATION (timeMins) */}
          <div className="col-md-4">
            <label className="form-label"><h6>Duration (mins)</h6></label>
            <input
              type="number"
              className="form-control"
              placeholder="e.g. 120"
              onChange={handleInputChange}
              value={movie.timeMins}
              name="timeMins"
            />
          </div>

          {/* PRICE */}
          <div className="col-md-4">
            <label className="form-label"><h6>Price</h6></label>
            <input
              type="number"
              className="form-control"
              placeholder="Price in $"
              onChange={handleInputChange}
              value={movie.price}
              name="price"
            />
          </div>

          {/* GENRE */}
          <div className="col-md-4">
            <label className="form-label"><h6>Genre</h6></label>
            <select
              className="form-select"
              value={movie.genre}
              onChange={handleInputChange}
              name="genre"
            >
              <option value="">Select genre</option>
              <option value="Action">Action</option>
              <option value="Drama">Drama</option>
              <option value="Comedy">Comedy</option>
              <option value="Sci-Fi">Sci-Fi</option>
              <option value="Horror">Horror</option>
              <option value="Thriller">Thriller</option>
              <option value="Animation">Animation</option>
            </select>
          </div>

          {/* RELEASE DATE */}
          <div className="col-md-6">
            <label className="form-label"><h6>Release Date</h6></label>
            <input
              type="date"
              className="form-control"
              value={movie.releaseDate}
              name="releaseDate"
              onChange={handleInputChange}
            />
          </div>

          {/* IMAGE */}
          <div className="col-md-6">
            <label className="form-label"><h6>Poster Image</h6></label>
            <input
              className="form-control"
              type="file"
              onChange={handleImageChange}
            />
          </div>
                    <div className="col-12">

            <label className="form-label">

              <h6>Description</h6>

            </label>

            <textarea

              className="form-control"

              placeholder="Add movie description"

              value={movie.description}

              name="description"

              onChange={handleInputChange}

              rows="3"

            />
            
          </div>
<div className="col-12">
  <div className="form-check">
    <input
      className="form-check-input"
      type="checkbox"
      name="movieAvailable"
      id="gridCheck"
      // 1. Sprawdź czy używasz 'movie' czy 'product'
      checked={movie.movieAvailable} 
      onChange={(e) =>
        setMovie({ ...movie, movieAvailable: e.target.checked })
      }
    />
    <label className="form-check-label" htmlFor="gridCheck">Movie Available</label>
  </div>
</div>

          <div className="col-12">
            <button type="submit" className="btn btn-primary">
              Add Movie
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddMovie;