import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

export default function MealDetails() {
  const [meal, setMeal] = useState(null)
  const { id } = useParams()
  const navigate = useNavigate()

  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then(res => res.json())
      .then(data => setMeal(data.meals[0]))
  }, [id])
  if (!meal) {
    return <h1>Loading...</h1>
  }

  return (
    <div className='page'>
      <button onClick={() => navigate(-1)}>Back</button>
      <h1>{meal.strMeal}</h1>
      <img src={meal.strMealThumb} alt='' className='detail-img' />
      <p>Category : {meal.strCategory}</p>
      <p>Area : {meal.strArea}</p>
      <p>{meal.strInstructions}</p>
    </div>
  )
}