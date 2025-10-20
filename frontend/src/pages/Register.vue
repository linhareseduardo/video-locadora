<template>
  <form @submit="onSubmit">
    <Field name="name" type="text" placeholder="Name" as="Input" />
    <ErrorMessage name="name" />
    <Field name="email" type="email" placeholder="Email" as="Input" />
    <ErrorMessage name="email" />
    <Field name="password" type="password" placeholder="Password" as="Input" />
    <ErrorMessage name="password" />
    <Field name="password_confirmation" type="password" placeholder="Confirm Password" as="Input" />
    <ErrorMessage name="password_confirmation" />
    <Field name="phone" type="text" placeholder="Phone" as="Input" />
    <ErrorMessage name="phone" />
    <Field name="cpf" type="text" placeholder="CPF" as="Input" />
    <ErrorMessage name="cpf" />
    <Field name="address" type="text" placeholder="Address" as="Input" />
    <ErrorMessage name="address" />
    <Field name="city" type="text" placeholder="City" as="Input" />
    <ErrorMessage name="city" />
    <Field name="state" type="text" placeholder="State" as="Input" />
    <ErrorMessage name="state" />
    <Field name="zip_code" type="text" placeholder="Zip Code" as="Input" />
    <ErrorMessage name="zip_code" />
    <Button type="submit">Register</Button>
  </form>
</template>

<script setup lang="ts">
import { useForm, Field, ErrorMessage } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import * as z from 'zod'
import { useAuthStore } from '@/stores/auth'
import api from '@/services/api'
import { useRouter } from 'vue-router'
import Button from '@/components/common/Button.vue'
import Input from '@/components/common/Input.vue'

const validationSchema = toTypedSchema(
  z.object({
    name: z.string().min(1, 'Name is required'),
    email: z.string().min(1, 'Email is required').email(),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    password_confirmation: z.string(),
    phone: z.string().min(1, 'Phone is required'),
    cpf: z.string().min(1, 'CPF is required'),
    address: z.string().min(1, 'Address is required'),
    city: z.string().min(1, 'City is required'),
    state: z.string().min(1, 'State is required'),
    zip_code: z.string().min(1, 'Zip code is required'),
  }).refine(data => data.password === data.password_confirmation, {
    message: "Passwords don't match",
    path: ["password_confirmation"],
  })
)

const { handleSubmit } = useForm({
  validationSchema,
})

const authStore = useAuthStore()
const router = useRouter()

const onSubmit = handleSubmit(async values => {
  try {
    const response = await api.post('/auth/register', values)
    authStore.setToken(response.data.data.token)
    authStore.setUser(response.data.data.user)
    router.push('/')
  } catch (error) {
    console.error('Registration failed:', error)
  }
})
</script>
