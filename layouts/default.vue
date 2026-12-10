<template>
  <div class="min-h-screen flex flex-col bg-gray-50 text-gray-800">
    <header class="bg-white shadow">
      <nav class="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <NuxtLink to="/" class="text-xl font-bold text-green-600">EveryStore</NuxtLink>
        <ul class="flex gap-6">
          <li><NuxtLink to="/" class="hover:text-green-600">Accueil</NuxtLink></li>
          <li><NuxtLink to="/products" class="hover:text-green-600">Produits</NuxtLink></li>
          <li><NuxtLink to="/about" class="hover:text-green-600">A propos</NuxtLink></li>
        </ul>
      </nav>
    </header>
    <main class="flex-1 max-w-6xl w-full mx-auto px-6 py-10">
      <slot />
    </main>
    <footer class="bg-white border-t text-center text-sm text-gray-500 py-4">
      Made by Amira
    </footer>
  </div>
</template>
