import type { content, Feeds } from '../Types/movieTypes';
import ButtonContainer from './Buttons/ButtonContainer';
import MovieGalleryComponent from './MovieGalleryComponent';
import NumberedHorisontalScroll from './NumberedHorisontalScroll';

function MovieGalleryContainer({Feed} : {Feed : Feeds}) {

  const _title: string = Feed.title;
  const _contents: content[] = Feed.content;
  const _aspectRatio: string = Feed.styles.layout.aspect;
  const _layout: string = Feed.styles.layout.name;

  if (!_contents) return "loading";
  
  return (
    <>
      <h2 className="gallery-header">{_title}</h2>
      <div className='gallery-container'>
        {/* based on the layout choose component -- do the maping in the respective components? */}
        {_contents && _contents.map((movie, i) => (
          <>
            {/* create context to avoid propdrilling? */}
            {(_layout === "top10") && <NumberedHorisontalScroll movie={movie} _aspectRatio={_aspectRatio} index={i} />}
            {(_layout.includes("list")) && <MovieGalleryComponent movie={movie} _aspectRatio={_aspectRatio}/>}
            {(_layout === "buttons") && <ButtonContainer content={movie}/> }
          </>
        ))}
      </div>
    </>
  )
}

export default MovieGalleryContainer
