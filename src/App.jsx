import { useEffect, useState } from "react"
import { useSelector, useDispatch } from "react-redux"
import { fetchJoke } from "./jokesSlice"
import axios from "axios"
import Loading from "./component/Loading"

function App() {
  const [category, setCategory] = useState()
  const [error, setError] = useState("")
  const [categories, setCategories] = useState([])


  const joke = useSelector(function (state) { return state.joke.joke })
  const isLoading = useSelector((state) => state.joke.isLoading)

  const dispatch = useDispatch()

  // fetching categories
  useEffect(() => {
    axios.get("https://api.chucknorris.io/jokes/categories")
      .then((res) => {
        setCategories(res.data)
      })
  }, [])

  function handleChnCategory(event) {
    setCategory(event.target.value)
  }
  function handleFetch() {
    if (!categories.includes(category)) {
      setError(" Invalid category.Please Select the valid one below")
      dispatch({type:"joke/clearJoke"})
      return
    }
    setError("")
    //  category-fetchjoke // 
    dispatch(fetchJoke(category))
  }
  // show loading page
  if (isLoading) {
    return <Loading />
  }

  return (
    <div className="bg-gray-700 min-h-screen p-4 text-center flex items-center justify-center">
      <div className="flex flex-col">
        <div className="space-x-5">
          <input className="border border-black rounded-md bg-white px-6 py-4" placeholder="Enter the Category" onChange={handleChnCategory}></input>
          <button className="border border-white rounded-md bg-blue-700 font-bold text-white px-6 py-4" onClick={handleFetch}>Get Jokes</button>
        </div>
        {error && <p className="text-red-400 mt-3">{error}</p>}
        {error && (
          <div className="text-white mt-4 flex flex-row gap-2">
            <h2 className="font-bold mb-2">Valid Categories:</h2>
            <div>
              {categories.map(function (item, index) {
                return(
                   <span className="px-2 py-1 flex-wrap" key={index}>{item}</span>

                )
               
              })}
            </div>
          </div>
        )}

        <h1 className="text-white font-semibold text-xl mt-5">{joke}</h1>
      </div>

    </div>
  )
}
export default App