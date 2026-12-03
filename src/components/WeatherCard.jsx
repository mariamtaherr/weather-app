import { useFavoriteStore } from '../store/favoriteStore'

function getWeatherEmoji(code) {
  if (code === 0) return '☀️'
  if (code >= 1 && code <= 3) return '⛅'
  if (code === 45 || code === 48) return '🌫️'
  if (code >= 51 && code <= 67) return '🌧️'
  if (code >= 71 && code <= 77) return '❄️'
  if (code >= 80 && code <= 82) return '🌦️'
  if (code >= 95 && code <= 99) return '⛈️'
  return '❓'
}

function WeatherCard({ weather }) {
  const addFavorite = useFavoriteStore((state) => state.addFavorite)

  return (
    <div className="mb-6 rounded-2xl bg-white p-6 text-center shadow dark:bg-gray-800">
      <div className="flex items-center justify-between">
        <div className="text-left">
          <h2 className="text-2xl font-bold">{weather.name}</h2>
          <p className="text-gray-500 dark:text-gray-400">{weather.country}</p>
        </div>
        <button
          onClick={() =>
            addFavorite({ name: weather.name, country: weather.country })
          }
          className="text-2xl"
          title="Add to favorites"
        >
          ⭐
        </button>
      </div>

      <div className="my-4 text-6xl">{getWeatherEmoji(weather.code)}</div>
      <p className="text-4xl font-semibold">{weather.temperature}°C</p>

      <div className="mt-4 flex justify-around text-sm text-gray-600 dark:text-gray-300">
        <p>💧 Humidity: {weather.humidity}%</p>
        <p>💨 Wind: {weather.wind} km/h</p>
      </div>
    </div>
  )
}

export default WeatherCard
