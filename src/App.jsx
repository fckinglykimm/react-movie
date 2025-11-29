import React, { useState, useEffect } from "react";
import Search from "./components/Search";
import Spinner from "./components/Spinner";

const API_BASE_URL ='https://api.themoviedb.org/3'

const API_KEY = import.meta.env.VITE_TMDB_API_KEY; 

const API_OPTIONS = {
  method: 'GET',
  headers:{
    accept:'application/json',
    Authorization:`Bearer ${API_KEY}`
  }
}

const App = () => {
  const[searchTerm, setSearchTerm] = useState('');
  const[error, setError] = useState(null);
  const[movies, setMovies] = useState([]);
  const[isLoading, setIsLoading] = useState(false);
  const fetchMovies = async ()=>{
      setIsLoading(true);
      setError('');

    try{
      const endpoint =`${API_BASE_URL}/discover/movie?sort_by=popularity.desc&include_adult=false&include_video=false&page=1`;
      const response = await fetch(endpoint, API_OPTIONS);
      if(!response.ok){
        throw new Error ("Network response was not ok");
      }
      const data = await response.json();
      if(data.Response =='False'){
        setError("No movies found.");
        setMovies([]);
        return;
      }
      setMovies(data.results);
      console.log("Fetched movies:", data);

    } catch(error){
      console.error("Error fetching movies:", error);
      setError("Failed to fetch movies. Please try again later.");
    } finally{
      setIsLoading(false);
    }
  }

  useEffect(()=>{
  fetchMovies();
  },[])
  return(
    <main>
      <div className="pattern" />
        <div className="wrapper">
          <header>
            <img src="./hero.png" alt="Hero Banner"></img>
          <h1 className="">
            Find  
            <span className="text-gradient"> Movies </span>
              You'll enjoy 
            </h1>
            
            <Search  searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>

            </header>
            <section className="all-movies">
            <h2 className="mt-[40px]">All Movies</h2>
            {isLoading ? (
              <Spinner />
            ) : error?(<p className="text-red-500">{error}</p>):
            (<ul>
              {movies.map((movie)=>(
                <p key={movie.id} className="text-white">{movie.title}</p>
              ))}
            </ul>
          )}

              
            </section>
        </div>
        <p>asd</p>
    </main>
  )
}
export default App