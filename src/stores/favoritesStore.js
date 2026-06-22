import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useFavoritesStore = defineStore('favorites', () => {
  const favorites = ref([])

  const isFavorite = computed(() => (id) => favorites.value.some(f => f.id === id))

  const count = computed(() => favorites.value.length)

  function toggleFavorite(formation) {
    const index = favorites.value.findIndex(f => f.id === formation.id)
    if (index === -1) {
      favorites.value.push(formation)
    } else {
      favorites.value.splice(index, 1)
    }
  }

  function removeFavorite(id) {
    favorites.value = favorites.value.filter(f => f.id !== id)
  }

  return { favorites, isFavorite, count, toggleFavorite, removeFavorite }
})
