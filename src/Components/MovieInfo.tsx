import { useLocation } from "react-router-dom"
import "../App.css"
import { useEffect, useState } from "react";
import MovieMetaInfo from "./MovieMetaInfo";
import type { MetaInfo, MovieInformation } from "../Types/movieInfoTypes";

function MovieInfo() {
  const location = useLocation();
  const movie = location.state;

  const movieInfoUrl : string =  movie.url;
  const [movieInfo, setMovieInfo] = useState<MovieInformation>();
  
  useEffect(() => {
    const fetchInfo = async () => {
      const response = await fetch(`/movieInfo${movieInfoUrl}`);
      const text = await response.text();
      const jsonData : MovieInformation = await JSON.parse(text);
      setMovieInfo(jsonData);
    }
    fetchInfo();
  }, [])

  const metaInfo: MetaInfo[] = movieInfo?.details?.metainfo ?? [];
  
  if (!movieInfo) return ("loading")

    const moviePrice : string = movie.labels?.at(0).text;
    const movieDescription : string = movieInfo.details.description ?? "";
    const ageRating : string = metaInfo.at(0)?.text ?? "";
    const fullscreenImageSrc : string = movieInfo.player?.image.src ?? "";
    const movieTitle: string = movieInfo.t.title ?? "";

  return (
    <div className="imageView-background">
        <div className="image-fullscreen" 
             style={{backgroundImage: `url(${fullscreenImageSrc}?width=3200&height=900)`,
                     backgroundSize:'cover',
                     backgroundPosition: 'center',
                     width:"100%"
                    }}>
            <div className="image-fade-bottom"/>
        </div>
        <div className="movieInfoContainer">
          <h1 className="movieTitle">{movieTitle}</h1>
          <div className="movieInfoBox">
            <span className="ageRating">{ ageRating } </span>
            {metaInfo && <MovieMetaInfo metaInfo={metaInfo} />}
          </div><br/>
          {/* <button className="logInButton">Logg inn </button> */}
          <button className="buyButton">Kjøp for {moviePrice}</button>
          <p className="movieDescription">{movieDescription}</p>
        </div>
    </div> 
  )
}

export default MovieInfo
