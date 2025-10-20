<template>
  <div v-if="loading">Loading...</div>
  <div v-if="error">{{ error }}</div>
  <div v-if="movie" class="p-4 movie-details">
    <div class="flex">
      <img :src="movie.cover_image.medium" :alt="movie.title" class="w-1/3 rounded-lg" />
      <div class="pl-4">
        <h1 class="text-4xl font-bold">{{ movie.title }}</h1>
        <p class="mt-2 text-lg">{{ movie.synopsis }}</p>
        <div class="mt-4">
          <p><strong>Director:</strong> {{ movie.director }}</p>
          <p><strong>Release Year:</strong> {{ movie.release_year }}</p>
          <p><strong>Duration:</strong> {{ movie.duration }} minutes</p>
          <p><strong>Rating:</strong> {{ movie.rating }} / 5</p>
        </div>
        <Button class="mt-4">Rent Now for ${{ movie.daily_price }}/day</Button>
      </div>
    </div>
    <div class="mt-8">
      <h2 class="text-2xl font-bold">Reviews</h2>
      <!-- Reviews will go here -->
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useMovieStore } from '@/stores/movie.store'
import { storeToRefs } from 'pinia'
import Button from '@/components/common/Button.vue'

const route = useRoute()
const movieStore = useMovieStore()
const { selectedMovie: movie, loading, error } = storeToRefs(movieStore)

onMounted(() => {
  movieStore.fetchMovie(Number(route.params.id))
})
</script>
