<template>
  <form @submit="onSubmit">
    <div class="mb-4">
      <label for="email" class="block mb-2 text-sm font-bold text-gray-700">Email</label>
      <Field name="email" type="email" class="w-full px-3 py-2 leading-tight text-gray-700 border rounded shadow appearance-none focus:outline-none focus:shadow-outline" />
      <ErrorMessage name="email" class="text-xs italic text-red-500" />
    </div>
    <div class="mb-6">
      <label for="password" class="block mb-2 text-sm font-bold text-gray-700">Password</label>
      <Field name="password" type="password" class="w-full px-3 py-2 mb-3 leading-tight text-gray-700 border rounded shadow appearance-none focus:outline-none focus:shadow-outline" />
      <ErrorMessage name="password" class="text-xs italic text-red-500" />
    </div>
    <Button type="submit">Login</Button>
  </form>
</template>

<script setup lang="ts">
import { useForm, Field, ErrorMessage } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import * as z from 'zod'
import { useAuthStore } from '@/stores/auth.store'
import api from '@/services/api'
import { useRouter } from 'vue-router'
import Button from '@/components/common/Button.vue'

const validationSchema = toTypedSchema(
  z.object({
    email: z.string().min(1, 'Email is required').email(),
    password: z.string().min(1, 'Password is required'),
  })
)

const { handleSubmit } = useForm({
  validationSchema,
})

const authStore = useAuthStore()
const router = useRouter()

const onSubmit = handleSubmit(async values => {
  try {
    const response = await api.post('/auth/login', values)
    authStore.setToken(response.data.data.token)
    authStore.setUser(response.data.data.user)
    router.push('/')
  } catch (error) {
    console.error('Login failed:', error)
  }
})
</script>
