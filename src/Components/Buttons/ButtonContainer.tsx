import type { content } from '../../Types/movieTypes'
import './buttons.css'
function ButtonContainer({content} : {content: content}) {
  return (
    <button className='display-button'>{content.title} </button>
  )
}

export default ButtonContainer
