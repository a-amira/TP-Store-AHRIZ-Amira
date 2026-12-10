<template>
  <div class="min-h-screen flex flex-col bg-gray-100 text-gray-800">
    <header class="bg-green-600 text-white shadow">
      <nav class="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <NuxtLink to="/products" class="text-xl font-bold">EveryStore</NuxtLink>
        <NuxtLink to="/" class="hover:underline">Retour a l'accueil</NuxtLink>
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
