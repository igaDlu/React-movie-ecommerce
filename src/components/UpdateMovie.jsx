import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const UpdateMovie = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState({});
  const [image, setImage] = useState();
  const [updateMovie, setUpdateMovie] = useState({
    id: null,
    title: "",      
    timeMins: "",   
    genre: "",       
    director: "",     
    description: "",
    price: "",
    movieAvailable: "",
    releaseDate: "", 
  });

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        // Zmienione endpointy na /movie
        const response = await axios.get(
          `http://localhost:8080/app/movie/${id}`
        );

        setMovie(response.data);
        setUpdateMovie(response.data);

        try {
          const responseImage = await axios.get(
            `http://localhost:8080/app/movie/${id}/image`,
            { responseType: "blob" }
          );
          const image = await converUrlToFile(responseImage.data, response.data.imageName);
          setImage(image);
        } catch (imgError) {
          console.log("Brak zdjęcia dla tego filmu lub błąd pobierania");
        }

      } catch (error) {
        console.error("Error fetching movie:", error);
      }
    };

    fetchMovie();
  }, [id]);

  const converUrlToFile = async (blobData, fileName) => {
    const file = new File([blobData], fileName || "movie_image", { type: blobData.type });
    return file;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    
    // Klucze zgodne z @RequestPart w Twoim Springu
    formData.append("image", image);
    formData.append(
      "movie",
      new Blob([JSON.stringify(updateMovie)], { type: "application/json" })
    );

    axios
      .put(`http://localhost:8080/app/movie/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      .then((response) => {
        alert("Movie updated successfully!");
      })
      .catch((error) => {
        console.error("Error updating movie:", error);
        alert("Failed to update movie.");
      });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUpdateMovie({
      ...updateMovie,
      [name]: value,
    });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

return (
    <div className="update-product-container">
      <div className="center-container" style={{ marginTop: "7rem" }}>
        <h1>Update Movie</h1>
        <form className="row g-3 pt-1" onSubmit={handleSubmit}>
          
          {/* TITLE */}
          <div className="col-md-6">
            <label className="form-label"><h6>Movie Title</h6></label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter title"
              name="title"
              value={updateMovie.title}
              onChange={handleChange}
            />
          </div>

          {/* DIRECTOR */}
          <div className="col-md-6">
            <label className="form-label"><h6>Director</h6></label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter director name"
              name="director"
              value={updateMovie.director}
              onChange={handleChange}
            />
          </div>

          {/* DURATION (timeMins) */}
          <div className="col-md-4">
            <label className="form-label"><h6>Duration (mins)</h6></label>
            <input
              type="number"
              className="form-control"
              placeholder="e.g. 120"
              name="timeMins"
              value={updateMovie.timeMins}
              onChange={handleChange}
            />
          </div>

          {/* PRICE */}
          <div className="col-md-4">
            <label className="form-label"><h6>Price</h6></label>
            <input
              type="number"
              step="0.01"
              className="form-control"
              placeholder="Price in $"
              name="price"
              value={updateMovie.price}
              onChange={handleChange}
            />
          </div>

          {/* GENRE (Select) */}
          <div className="col-md-4">
            <label className="form-label"><h6>Genre</h6></label>
            <select
              className="form-select"
              name="genre"
              value={updateMovie.genre}
              onChange={handleChange}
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
              name="releaseDate"
              value={updateMovie.releaseDate}
              onChange={handleChange}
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

          {/* PREVIEW IMAGE */}
          {image && (
            <div className="col-12">
              <img
                src={URL.createObjectURL(image)}
                alt="preview"
                style={{ width: "200px", height: "auto", borderRadius: "8px", marginTop: "10px" }}
              />
            </div>
          )}

          {/* DESCRIPTION */}
          <div className="col-12">
            <label className="form-label"><h6>Description</h6></label>
            <textarea
              className="form-control"
              placeholder="Add movie description"
              name="description"
              value={updateMovie.description}
              onChange={handleChange}
              rows="3"
            />
          </div>

          {/* AVAILABILITY CHECKBOX */}
          <div className="col-12">
            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                name="movieAvailable"
                id="gridCheck"
                checked={updateMovie.movieAvailable}
                onChange={(e) =>
                  setUpdateMovie({ ...updateMovie, movieAvailable: e.target.checked })
                }
              />
              <label className="form-check-label" htmlFor="gridCheck">
                Movie Available
              </label>
            </div>
          </div>

          {/* SUBMIT BUTTON */}
          <div className="col-12">
            <button type="submit" className="btn btn-primary">Update Movie</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateMovie;