import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Meals from './pages/Meals'
import About from './pages/About'
import MealDetails from './pages/MealDetails'

export default function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/meals' element={<Meals />} />
        <Route path='/about' element={<About />} />
        <Route path='/meal/:id' element={<MealDetails />} />
      </Routes>

      <Footer />
    </div>
  )
}