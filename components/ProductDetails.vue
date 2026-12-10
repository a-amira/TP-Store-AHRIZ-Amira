<script setup>
defineProps({
  product: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <div class="mt-8 bg-white rounded shadow p-6 grid gap-8 md:grid-cols-2">
    <img :src="product.image" :alt="product.title" class="w-full max-h-96 object-contain" />
    <div>
      <h1 class="text-2xl font-bold mb-4">{{ product.title }}</h1>
      <p class="mb-2"><span class="font-semibold">Price :</span> ${{ product.price }}</p>
      <p class="mb-4"><span class="font-semibold">Product category :</span> {{ product.category }}</p>
      <h2 class="font-semibold mb-2">Product description :</h2>
      <p class="text-gray-700">{{ product.description }}</p>
    </div>
  </div>
</template>
