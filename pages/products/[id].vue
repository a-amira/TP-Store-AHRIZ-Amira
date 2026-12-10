<script setup>
definePageMeta({ layout: 'product' })

const route = useRoute()
const { data: product, pending, error } = await useFetch(
  `https://fakestoreapi.com/products/${route.params.id}`
)
</script>

<template>
  <div>
    <NuxtLink to="/products" class="text-green-600 hover:underline">&larr; Retour aux produits</NuxtLink>
    <p v-if="pending" class="mt-6">Chargement...</p>
    <p v-else-if="error || !product" class="mt-6 text-red-600">Produit introuvable.</p>
    <ProductDetails v-else :product="product" />
  </div>
</template>
