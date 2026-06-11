<template>
  <div class="container mx-auto px-4 py-16 text-center">
    <h1 class="text-4xl font-bold text-blue-700 mb-4">
      Selamat Datang di ITPC
    </h1>
    <p class="text-gray-600 text-lg">Indonesian Trade Promotion Center</p>
    <div class="mt-8 flex gap-4 justify-center">
      <NuxtLink
        to="/products"
        class="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
      >
        Lihat Produk
      </NuxtLink>
      <NuxtLink
        to="/contact"
        class="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50"
      >
        Hubungi Kami
      </NuxtLink>
    </div>
  </div>
</template>
