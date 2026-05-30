import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <div className='header'>
      <h2>Meal App</h2>
      <Link to='/'>Home</Link>
      <Link to='/meals'>Meals</Link>
      <Link to='/about'>About</Link>
    </div>
  )
}