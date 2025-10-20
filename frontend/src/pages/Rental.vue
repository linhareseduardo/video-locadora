<template>
  <div>
    <h1 class="text-3xl font-bold">My Rentals</h1>
    <div v-if="loading">Loading...</div>
    <div v-if="error">{{ error }}</div>
    <div v-if="rentals.length">
      <!-- Rental list will go here -->
    </div>
    <div v-else>
      You have no rentals.
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import api from '@/services/api'

const rentals = ref([])
const loading = ref(false)
const error = ref<string | null>(null)

async function fetchRentals() {
  loading.value = true
  error.value = null
  try {
    const response = await api.get('/rentals')
    rentals.value = response.data.data
  } catch (err) {
    error.value = 'Failed to fetch rentals'
  } finally {
    loading.value = false
  }
}

onMounted(fetchRentals)
</script>
