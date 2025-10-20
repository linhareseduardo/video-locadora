<template>
  <header class="p-4 bg-gray-800 text-white">
    <nav>
      <router-link to="/">Home</router-link> |
      <router-link to="/login">Login</router-link> |
      <router-link to="/register">Register</router-link>
      <span v-if="authStore.user">
        | <router-link to="/rentals">My Rentals</router-link>
        | Welcome, {{ authStore.user.name }}
      </span>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/stores/auth'
const authStore = useAuthStore()
</script>
