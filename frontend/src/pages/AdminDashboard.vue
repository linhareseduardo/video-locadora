<template>
  <div class="p-4">
    <h1 class="text-3xl font-bold">Admin Dashboard</h1>
    <div v-if="loading">Loading dashboard...</div>
    <div v-if="error">{{ error }}</div>
    <div v-if="metrics" class="grid grid-cols-1 gap-4 mt-4 md:grid-cols-2 lg:grid-cols-3">
      <div class="p-4 bg-white rounded-lg shadow-md">
        <h2 class="text-xl font-bold">Rentals</h2>
        <p>Today: {{ metrics.rentals.today }}</p>
        <p>This Week: {{ metrics.rentals.week }}</p>
        <p>This Month: {{ metrics.rentals.month }}</p>
      </div>
      <div class="p-4 bg-white rounded-lg shadow-md">
        <h2 class="text-xl font-bold">Revenue</h2>
        <p>Today: ${{ metrics.revenue.today.toFixed(2) }}</p>
        <p>This Week: ${{ metrics.revenue.week.toFixed(2) }}</p>
        <p>This Month: ${{ metrics.revenue.month.toFixed(2) }}</p>
      </div>
      <div class="p-4 bg-white rounded-lg shadow-md">
        <h2 class="text-xl font-bold">Users</h2>
        <p>Total: {{ metrics.users.total }}</p>
        <p>New This Month: {{ metrics.users.new_this_month }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import api from '@/services/api'

const metrics = ref<any>(null)
const loading = ref(false)
const error = ref<string | null>(null)

async function fetchDashboardMetrics() {
  loading.value = true
  error.value = null
  try {
    const response = await api.get('/admin/dashboard')
    metrics.value = response.data.data
  } catch (err) {
    error.value = 'Failed to fetch dashboard metrics'
  } finally {
    loading.value = false
  }
}

onMounted(fetchDashboardMetrics)
</script>
