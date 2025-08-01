import logo from './logo.svg';
import React, {useState, useEffect} from 'react';
import './App.css';
import MovieCard from './components/MovieCard';

const API_url = 'http://www.omdbapi.com?apikey=78da5f1';

const movie1 = {
    "Title": "The Amazing Spiderman 2 Webb Cut",
    "Year": "2021",
    "imdbID": "tt18351128",
    "Type": "movie",
    "Poster": "https://m.media-amazon.com/images/M/MV5BNzI0MmQyMzYtZDAzNi00ZWZiLWFjMTgtNzQwOTRjYTFlM2Y3XkEyXkFqcGc@._V1_SX300.jpg"
};


const App = () => {

  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState('');




  const search_movie = async (title) => {
    const response = await fetch(`${API_url}&s=${title}`);
    const data = await response.json();

    setMovies(data.Search);
  };

  useEffect( () => {
    search_movie('Batman');
  } , []);

  return (
    <div className="app">
        <h1>CinemaHunt</h1>
        <div className="search">
          <input placeholder='Search Movie' value={search} onChange={(e) => setSearch(e.target.value)}/>
          <img src="/search.svg" alt="search" onClick={() =>  search_movie(search)}/>
        </div>

        {
          movies?.length > 0 ? (
            <div className='container'>
              {/* <MovieCard movie1={movie1}/> */}

              {movies.map((movie) => (
                <MovieCard movie={movie} />
              ))}

            </div>
          ):(
            <div className='empty'>
              <h2>No movies found</h2>
            </div>
          )
        }
    </div>
    
  );
};export default App;
