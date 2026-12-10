<script setup>
defineProps({
  product: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <div class="bg-white rounded shadow p-4 flex flex-col">
    <img :src="product.image" :alt="product.title" class="h-48 object-contain mb-4" />
    <h2 class="text-sm font-semibold mb-2 line-clamp-2">{{ product.title }}</h2>
    <p class="text-green-600 font-bold mb-4">${{ product.price }}</p>
    <NuxtLink
      :to="`/products/${product.id}`"
      class="mt-auto text-center bg-green-600 text-white text-sm px-4 py-2 rounded hover:bg-green-700"
    >
      View details
    </NuxtLink>
  </div>
</template>
