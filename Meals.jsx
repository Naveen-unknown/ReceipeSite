import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function Meals() {

  const [meals, setMeals] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    if (search.trim() === '') {
      setMeals([])
      return
    }
    async function fetchMeals() {
      let data = null
      let res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`
      )
      data = await res.json()
      if (data.meals) {
        setMeals(data.meals)
        return
      }
      res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?c=${search}`
      )
      data = await res.json()
      if (data.meals) {
        setMeals(data.meals)
        return
      }
      res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?a=${search}`
      )
      data = await res.json()
      if (data.meals) {
        setMeals(data.meals)
        return
      }
      if (search.length === 1) {
        res = await fetch(
          `https://www.themealdb.com/api/json/v1/1/search.php?f=${search}`
        )
        data = await res.json()
        if (data.meals) {
          setMeals(data.meals)
          return
        }
      }
      setMeals([])
    }
    fetchMeals()
  }, [search])

  return (
    <div className='page'>
      <h1>Meals</h1>
      <input
        type='text'
        placeholder='Search meal...'
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className='meal-box'>
        {
          meals.length > 0 ?
            meals.map((meal) => (
              <div className='card' key={meal.idMeal}>
                <Link to={`/meal/${meal.idMeal}`}>
                  <img src={meal.strMealThumb} alt='' />
                  <h3>{meal.strMeal}</h3>
                </Link>
                {
                  meal.strCategory &&
                  <p>Category : {meal.strCategory}</p>
                }
                {
                  meal.strArea &&
                  <p>Area : {meal.strArea}</p>
                }
              </div>
            ))
            :
            <h2>No Meals Found</h2>
        }
      </div>

    </div>
  )
}