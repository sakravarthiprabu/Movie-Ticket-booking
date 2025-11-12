import React, { useState } from "react";
  import { useNavigate } from "react-router-dom";
  import theaterData from './Admin/TheaterList';
  import "./MovieList.css";
  import { useEffect } from "react";

    const movieData = [
      {
        id: 1,
        title: "Avatar 2",
        poster: "https://th.bing.com/th?id=OIP.nwsaXiHUDBS-pLpNTZq-IQHaLH",
        rating: "8.5",
        price: 120
      },
      {
        id: 2,
        title: "Inception",
        poster: "https://th.bing.com/th?id=OIP.A3_WcDNvtDi-1ipVm8kTmgHaKy",
        rating: "9.0",
        price: 150
      },
      {
        id: 3,
        title: "Interstellar",
        poster: "https://th.bing.com/th?id=OIP.OVBZB-nCsE9miV7jJa0DwAHaKe",
        rating: "8.6",
        price: 200
      },
      {
        id: 4,
        title: "Beauty And The Beast",
        poster: "https://m.media-amazon.com/images/M/MV5BMTUwNjUxMTM4NV5BMl5BanBnXkFtZTgwODExMDQzMTI@._V1_.jpg",
        rating: "6.5",
        price: 150
      },
      {
        id: 5,
        title: "UnderWorld",
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiMW2C18Qdsn0iClpdwD4S1963Opr_I5dj1g",
        rating: "10.0",
        price: 160
      },
      {
        id: 6,
        title: "MaleFicent",
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaB0eVAncY_6vwp8HpnvEyday02ESnEoiq5Q",
        rating: "7.6",
        price: 180
      },
      {
        id: 7,
        title: "X-Man",
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKw3kYXIYzVOwx-HlWGTlomer7BMrx7FZePg",
        rating: "9.8",
        price: 120

      },
      {
        id: 8,
        title: "Pirate Of The Caribbean",
        poster: "https://rukminim2.flixcart.com/image/850/1000/jn3hocw0/poster/j/s/q/medium-hollywood-movie-wall-poster-pirates-of-the-caribbean-dead-original-imaf9uv7zzgp6wvg.jpeg?q=90&crop=false",
        rating: "9.8",
        price: 120
      },  {
        id: 9,
        title: "Marco",
        poster: "data:image/jpeg;base64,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",
        rating: "9.8",
        price: 210
      },
      {
        id: 10,
        title: "The Escasty Of The Gold",
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRm4HKNQe8hKjA4xALSriucn-NdehfgBIKOPPqXK0_4PDbkYDLZG1w33Q&s=0",
        rating: "9.8",
        price: 320
      }

    ];

  const MovieList = ({ onSelectMovie }) => {


    const navigate = useNavigate();

    const storedMovies=JSON.parse(localStorage.getItem('storedMovies'))||[]

    const [movies, setMovies] = useState(movieData);
    const [showForm, setShowForm] = useState(false);
    const [newMovie, setNewMovie] = useState({
      title: "",
      poster: "",
      rating: "",
      price: "",
    });

    
    const handleMovieClick = (movie) => {
      const theaters = theaterData[movie.title] || [];
      onSelectMovie?.(movie);
      navigate("/theaters", { state: { movie, theaters } });
    };


    const handleInputChange = (e) => {
      const { name, value } = e.target;
      setNewMovie((prev) => ({ ...prev, [name]: value }));
    };

    const handleAddMovie = (e) => {
      e.preventDefault();
      const { title, poster, rating, price } = newMovie;
      if (!title || !poster || !rating || !price) {
        alert("Please fill in all fields.");
        return;
      }

      const newId = movies.length ? Math.max(...movies.map(m => m.id)) + 1 : 1;
      const addedMovie = {
        id: newId,
        title,
        poster, 
        rating: parseFloat(rating),
        price: parseFloat(price),
      };

      setMovies([...movies, addedMovie]);
      setNewMovie({ title: "", poster: "", rating: "", price: "" });
      setShowForm(false);
    };

    return (
      <div className="movie-list">
        <div className="movie-list-header">
          <h2>Select a Movie</h2>
          {/* <button className="add-movie-button" onClick={() => setShowForm(!showForm)}>
            + Add Movie
          </button> */}
        </div>

        {showForm && (
          <form className="add-movie-form" onSubmit={handleAddMovie}>
            <input
              type="text"
              name="title"
              placeholder="Movie Title"
              value={newMovie.title}
              onChange={handleInputChange}
            />
            <input
              type="text"
              name="poster"
              placeholder="Poster URL"
              value={newMovie.poster}
              onChange={handleInputChange}
            />
            <input
              type="number"
              step="0.1"
              name="rating"
              placeholder="Rating"
              value={newMovie.rating}
              onChange={handleInputChange}
            />
            <input
              type="number"
              step="1"
              name="price"
              placeholder="Price"
              value={newMovie.price}
              onChange={handleInputChange}
            />
          </form>
        )}

        <div className="movie-grid">
          {movies.map((movie,index) => (
            <div key={index} className="movie-item" onClick={() => handleMovieClick(movie)}>
              <img src={movie.poster} alt={movie.title} />
              <h3>{movie.title}</h3>
              <p>⭐ {movie.rating}</p>
              <p>💰 Price: {movie.price  }</p>
            </div>
          ))}
        </div>
      </div>
    );
  };

  export default MovieList;
