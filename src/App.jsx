import { useState, useEffect } from 'react'
import SearchBar from './components/SearchBar'
import WeatherCard from './components/WeatherCard'
import Favorites from './components/Favorites'
import ThemeToggle from './components/ThemeToggle'

// Public Open-Meteo endpoints. Fallbacks are required for GitHub Pages,
// where local .env files and Vercel environment variables are not available.
const GEO_URL = import.meta.env.VITE_GEO_URL || 'https://geocoding-api.open-meteo.com/v1'
const WEATHER_URL = import.meta.env.VITE_WEATHER_URL || 'https://api.open-meteo.com/v1'

function App() {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function fetchWeather(cityName) {
    setLoading(true)
    setError() 

    try {
      const geoResponse = await fetch(
        `${GEO_URL}/search?name=${encodeURIComponent(cityName)}&count=1`
      )
      if (!geoResponse.ok) throw new Error('Geocoding request failed')
      const geoData = await geoResponse.json()

      if (!geoData.results) {
        setWeather(null)
        setError('City not found!')
        return 
      }

      const { name, country, latitude, longitude } = geoData.results[0]

      const weatherResponse = await fetch(
        `${WEATHER_URL}/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`
      )
      if (!weatherResponse.ok) throw new Error('Weather request failed')
      const weatherData = await weatherResponse.json()

      if (!weatherData.current) {
        setWeather(null)
        setError('Weather data is not available.')
        return
      }

      const current = weatherData.current
      setWeather({
        name: name,
        country: country,
        temperature: current.temperature_2m,
        humidity: current.relative_humidity_2m,
        wind: current.wind_speed_10m,
        code: current.weather_code,
      })
    } catch (err) {
      setWeather(null)
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchWeather('Cairo')
  }, [])

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 dark:bg-gray-900 dark:text-white">
      <div className="mx-auto max-w-md p-4 sm:p-6">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Weather App</h1>
          <ThemeToggle />
        </div>

        <SearchBar onSearch={fetchWeather} />

        {loading && <p className="mb-6 text-center">Loading...</p>}
        {error && <p className="mb-6 text-center text-red-500">{error}</p>}
        {!loading && weather && <WeatherCard weather={weather} />}

        <Favorites onSelect={fetchWeather} />
      </div>
    </div>
  )
}

export default App
