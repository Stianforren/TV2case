import type { MetaInfo } from '../Types/movieInfoTypes'

function MovieMetaInfo({metaInfo} : {metaInfo : MetaInfo[]}) {
  return (
    <>
    {metaInfo.slice(1,5).map((info) => (
        <span key={info.text} className="metaInfo"> {info.text}</span>
    ))}
    </>    
  )
}

export default MovieMetaInfo
