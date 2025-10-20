<template>
  <div>
    <h1 class="text-3xl font-bold">Featured Movies</h1>
    <div v-if="loading">Loading...</div>
    <div v-if="error">{{ error }}</div>
    <div v-if="movies.length" class="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      <MovieCard v-for="movie in movies" :key="movie.id" :movie="movie" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useMovieStore } from '@/stores/movie.store'
import { storeToRefs } from 'pinia'
import MovieCard from '@/components/features/MovieCard.vue'

const movieStore = useMovieStore()
const { movies, loading, error } = storeToRefs(movieStore)

onMounted(() => {
  movieStore.fetchMovies({ featured: true })
})
</script>
