<template>
  <div class="overflow-hidden bg-white rounded-lg shadow-lg">
    <router-link :to="{ name: 'movie-details', params: { id: movie.id } }">
      <img :src="movie.cover_image.thumbnail" :alt="movie.title" class="object-cover w-full h-64" />
      <div class="p-4">
        <h3 class="text-lg font-bold">{{ movie.title }}</h3>
        <p class="text-gray-600">{{ movie.genre.name }}</p>
      </div>
    </router-link>
  </div>
</template>

<script setup lang="ts">
import type { Movie } from '@/types'

defineProps<{
  movie: Movie
}>()
</script>
