import { create } from 'zustand'

export const useFavoriteStore = create((set, get) => ({
  favorites: [],

  addFavorite: (city) => {
    const alreadyExists = get().favorites.some(
      (fav) => fav.name === city.name
    )
    if (alreadyExists) return

    set({ favorites: [...get().favorites, city] })
  },

  removeFavorite: (name) => {
    set({ favorites: get().favorites.filter((fav) => fav.name !== name) })
  },
}))
