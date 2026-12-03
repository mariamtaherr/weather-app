import { useFavoriteStore } from '../store/favoriteStore'

function Favorites({ onSelect }) {
  const favorites = useFavoriteStore((state) => state.favorites)
  const removeFavorite = useFavoriteStore((state) => state.removeFavorite)

  return (
    <div className="rounded-2xl bg-white p-4 shadow dark:bg-gray-800">
      <h3 className="mb-3 text-lg font-semibold">⭐ Favorite Cities</h3>

      {favorites.length === 0 && (
        <p className="text-sm text-gray-500 dark:text-gray-400">
          No favorite cities yet.
        </p>
      )}

      <ul className="space-y-2">
        {favorites.map((city) => (
          <li
            key={city.name}
            className="flex items-center justify-between rounded-lg bg-gray-100 px-3 py-2 dark:bg-gray-700"
          >
            <button onClick={() => onSelect(city.name)} className="text-left">
              {city.name}, {city.country}
            </button>
            <button
              onClick={() => removeFavorite(city.name)}
              className="text-red-500"
              title="Remove"
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Favorites
