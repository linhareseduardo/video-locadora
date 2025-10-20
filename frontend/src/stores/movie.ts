import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Movie, Genre } from '@/types'
import api from '@/services/api'

export const useMovieStore = defineStore('movie', () => {
  const movies = ref<Movie[]>([])
  const genres = ref<Genre[]>([])
  const selectedMovie = ref<Movie | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchMovies(params: any) {
    loading.value = true
    error.value = null
    try {
      const response = await api.get('/movies', { params })
      movies.value = response.data.data
      return response.data.meta
    } catch (err) {
      error.value = 'Failed to fetch movies'
    } finally {
      loading.value = false
    }
  }

  async function fetchMovie(id: number) {
    loading.value = true
    error.value = null
    try {
      const response = await api.get(`/movies/${id}`)
      selectedMovie.value = response.data.data
    } catch (err) {
      error.value = 'Failed to fetch movie details'
    } finally {
      loading.value = false
    }
  }

  async function fetchGenres() {
    loading.value = true
    error.value = null
    try {
      const response = await api.get('/genres')
      genres.value = response.data.data
    } catch (err) {
      error.value = 'Failed to fetch genres'
    } finally {
      loading.value = false
    }
  }

  return { movies, genres, selectedMovie, loading, error, fetchMovies, fetchMovie, fetchGenres }
})
