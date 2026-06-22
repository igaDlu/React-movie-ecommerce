import "./App.css";
import React, { useState } from "react";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import Cart from "./components/Cart";
import AddMovie from "./components/AddMovie"; // zmiana nazwy pliku/komponentu
import Movie from "./components/Movie";       // zmiana nazwy pliku/komponentu
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "./Context/Context";
import UpdateMovie from "./components/UpdateMovie"; // zmiana nazwy pliku/komponentu
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

function App() {
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    console.log("Selected category:", category);
  };

  const addToCart = (movie) => {
    const existingMovie = cart.find((item) => item.id === movie.id);
    if (existingMovie) {
      setCart(
        cart.map((item) =>
          item.id === movie.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...movie, quantity: 1 }]);
    }
  };

  return (
    <AppProvider>
      <BrowserRouter>
        <Navbar onSelectCategory={handleCategorySelect} />
        <Routes>
          <Route
            path="/"
            element={
              <Home addToCart={addToCart} selectedCategory={selectedCategory} />
            }
          />
          {/* Zmienione ścieżki i komponenty */}
          <Route path="/add_movie" element={<AddMovie />} />
          <Route path="/movie" element={<Movie />} />
          <Route path="/movie/:id" element={<Movie />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/movie/update/:id" element={<UpdateMovie />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;