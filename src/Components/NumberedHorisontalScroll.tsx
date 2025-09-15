import { Link } from "react-router-dom";
import type { content } from "../Types/movieTypes"
import { getImageSrc, MaxWidthMap, WidthMap } from "./Maps/Maps";
import './style.css'

function NumberedHorisontalScroll({movie, _aspectRatio, index} 
                             : {movie : content, _aspectRatio : string, index : number}) {

    const originalImageSRC: string = movie.image.src;
    const moviePrice: string | undefined = movie.labels?.at(0)?.text;
    
    const maxWidthMap: Record<string, string> = MaxWidthMap;
    const _maxWidth: string = maxWidthMap[_aspectRatio] || "15rem";
    
    const widthMap: Record<string, string> = WidthMap;
    const _width: string = widthMap[_aspectRatio] || "10vw";

    const imageSRC = getImageSrc(originalImageSRC, _maxWidth)

  return (
    <div>
      {imageSRC &&
            ( 
              <div className="numbered-gallery-item">
                <span className="display-number">{Number(index) +1}</span>
                <div className="gallery-item" style={{
                      position: "relative",
                      display: "inline-block",
                      width: _width,
                      maxWidth: _maxWidth
                    }}>
                <Link to={movie.url} state={movie}>
                  <img loading="lazy" src={imageSRC} 
                      className='gallery-image' 
                      style={{aspectRatio: _aspectRatio?.replace(':', '/') || "2/3",
                      width: _width,
                      maxWidth: _maxWidth
                  }}/>
                </Link> 
                {moviePrice && (<div className="gallery-label"> {moviePrice} </div>)}
                </div>
              </div>
            )}
    </div>
  )
}

export default NumberedHorisontalScroll
