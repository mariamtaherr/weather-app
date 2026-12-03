import { useState } from 'react'

function SearchBar({ onSearch }) {
  const [city, setCity] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault() 

    if (city.trim() === '') {
      setMessage('Please enter a city name.')
      return
    }

    setMessage('')
    onSearch(city.trim())
  }

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="flex gap-2">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter a city name"
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
        />
        <button
          type="submit"
          className="rounded-lg bg-yellow-500 px-4 py-2 text-white hover:bg-yellow-600"
        >
          Search
        </button>
      </div>
      {message && <p className="mt-2 text-sm text-red-500">{message}</p>}
    </form>
  )
}

export default SearchBar
