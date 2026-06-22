import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import AppContext from "../Context/Context";
import unplugged from "../assets/unplugged.png";

const Home = ({ selectedCategory }) => {
  // Zmiana nazw w destrukturyzacji contextu
  const { data, isError, addToCart, refreshData } = useContext(AppContext);
  const [movies, setMovies] = useState([]); // zamiast products
  const [isDataFetched, setIsDataFetched] = useState(false);

  useEffect(() => {
    if (!isDataFetched) {
      refreshData();
      setIsDataFetched(true);
    }
  }, [refreshData, isDataFetched]);

  useEffect(() => {
    if (data && data.length > 0) {
      const fetchImagesAndUpdateMovies = async () => {
        const updatedMovies = await Promise.all(
          data.map(async (movie) => {
            try {
              // Zmiana endpointu na /api/movie
              const response = await axios.get(
                `http://localhost:8080/app/movie/${movie.id}/image`,
                { responseType: "blob" }
              );
              const imageUrl = URL.createObjectURL(response.data);
              return { ...movie, imageUrl };
            } catch (error) {
              console.error(
                "Error fetching image for movie ID:",
                movie.id,
                error
              );
              return { ...movie, imageUrl: "placeholder-image-url" };
            }
          })
        );
        setMovies(updatedMovies);
      };

      fetchImagesAndUpdateMovies();
    }
  }, [data]);

  // Filtrowanie po gatunku (genre) zamiast kategorii
  const filteredMovies = selectedCategory
    ? movies.filter((movie) => movie.genre === selectedCategory)
    : movies;

  if (isError) {
    return (
      <h2 className="text-center" style={{ padding: "18rem" }}>
        <img src={unplugged} alt="Error" style={{ width: '100px', height: '100px' }}/>
      </h2>
    );
  }

  return (
    <>
      <div
        className="grid"
        style={{
          marginTop: "64px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
          padding: "20px",
        }}
      >
        {filteredMovies.length === 0 ? (
          <h2
            className="text-center"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gridColumn: "1 / -1", // Rozciąga napis na całą szerokość siatki
              marginTop: "5rem"
            }}
          >
            No Movies Available
          </h2>
        ) : (
          filteredMovies.map((movie) => {
            // Destrukturyzacja z nowymi nazwami pól (title, director)
            const { id, director, title, price, movieAvailable, imageUrl } = movie;
            
            return (
              <div
                className="card mb-3"
                style={{
                  width: "250px",
                  height: "380px", // Lekko zwiększyłem wysokość dla spójności
                  boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                  borderRadius: "10px",
                  overflow: "hidden", 
                  backgroundColor: movieAvailable ? "#fff" : "#ccc",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: 'flex-start',
                  alignItems: 'stretch'
                }}
                key={id}
              >
                <Link
                  to={`/movie/${id}`} // Zmiana ścieżki linku
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  <img
                    src={imageUrl}
                    alt={title}
                    style={{
                      width: "100%",
                      height: "180px", 
                      objectFit: "cover",  
                      padding: "5px",
                      borderRadius: "10px", 
                    }}
                  />
                  <div
                    className="card-body"
                    style={{
                      flexGrow: 1,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      padding: "10px",
                    }}
                  >
                    <div>
                      <h5
                        className="card-title"
                        style={{ margin: "0 0 5px 0", fontSize: "1.1rem", fontWeight: "bold" }}
                      >
                        {title ? title.toUpperCase() : "UNTITLED"}
                      </h5>
                      <i
                        className="card-brand"
                        style={{ fontStyle: "italic", fontSize: "0.85rem", color: "#666" }}
                      >
                        {"Dir: " + director}
                      </i>
                    </div>
                    <hr className="hr-line" style={{ margin: "10px 0" }} />
                    <div className="home-cart-price">
                      <h5
                        className="card-text"
                        style={{ fontWeight: "600", fontSize: "1.2rem", marginBottom: '5px' }}
                      >
                        ${price}
                      </h5>
                    </div>
                    <button
                      className="btn btn-primary w-100"
                      style={{ marginTop: '5px' }}
                      onClick={(e) => {
                        e.preventDefault();
                        addToCart(movie);
                        alert("Film dodany do koszyka.");
                      }}
                      disabled={!movieAvailable}
                    >
                      {movieAvailable ? "Add to Cart" : "Not available"}
                    </button> 
                  </div>
                </Link>
              </div>
            );
          })
        )}
      </div>
    </>
  );
};

export default Home;