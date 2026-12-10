<script setup>
definePageMeta({ layout: 'product' })

const { data: products, pending, error } = await useFetch('https://fakestoreapi.com/products')
</script>

<template>
  <div>
    <h1 class="text-3xl font-bold mb-8">Nos produits</h1>
    <p v-if="pending">Chargement...</p>
    <p v-else-if="error" class="text-red-600">Erreur lors du chargement des produits.</p>
    <div v-else class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <ProductCard v-for="product in products" :key="product.id" :product="product" />
    </div>
  </div>
</template>
