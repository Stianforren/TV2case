import { useEffect, useState } from 'react'
import './App.css'
import type { Feeds, v4 } from './Types/movieTypes';
import { Routes, Route, Link } from 'react-router-dom';
import MovieInfo from './Components/MovieInfo';
import MovieGalleryContainer from './Components/MovieGalleryContainer';

function App() {

  const URL : string = "/api"

  const [movies, setMovies] = useState<v4>()
  const feedList : Feeds[] | undefined = movies?.feeds;

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch(URL);
      const jsonData = await response.json();
      setMovies(jsonData);
    }
    fetchData();
  }, [])

  if (!feedList) return "loading";

  return (
    <>
      <Link to="/">Home</Link>
      <Routes>
        <Route path="/" element={feedList && feedList.map((feed) => (
            <MovieGalleryContainer Feed ={feed} />
          ))}/>
        {/* TODO: add posibility to go directly to page from url, without clicking on image? */}
        <Route path="/film/:movieTitle" element={<MovieInfo />} />
      </Routes>
    </>

  )
}

export default App
