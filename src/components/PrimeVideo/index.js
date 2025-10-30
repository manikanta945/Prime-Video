// Write your code here
import MoviesSlider from '../MoviesSlider'
import './index.css'

const PrimeVideo = props => {
  const {moviesList} = props
  const actionList = moviesList.filter(each => each.categoryId === 'ACTION')
  const comedyList = moviesList.filter(each => each.categoryId === 'COMEDY')

  return (
    <div className='div'>
      <img
        src='https://assets.ccbp.in/frontend/react-js/prime-video-img.png'
        alt='prime video'
        className='width'
      />
      <h1>Action Movies</h1>
      <MoviesSlider moviesList={actionList} />
      <h1>Comedy Movies</h1>
      <MoviesSlider moviesList={comedyList} />
    </div>
  )
}

export default PrimeVideo
