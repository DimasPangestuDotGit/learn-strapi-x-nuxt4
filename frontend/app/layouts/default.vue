<template>
  <div>
    <header class="bg-white shadow-sm sticky top-0 z-50">
      <nav
        class="container mx-auto px-4 py-4 flex justify-between items-center"
      >
        <NuxtLink to="/" class="text-xl font-bold text-blue-700">ITPC</NuxtLink>
        <ul class="flex gap-6 text-sm font-medium">
          <li><NuxtLink to="/" class="hover:text-blue-600">Home</NuxtLink></li>
          <li>
            <NuxtLink to="/products" class="hover:text-blue-600"
              >Produk</NuxtLink
            >
          </li>
          <li>
            <NuxtLink to="/news" class="hover:text-blue-600">Berita</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/events" class="hover:text-blue-600">Event</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/contact" class="hover:text-blue-600"
              >Kontak</NuxtLink
            >
          </li>
        </ul>
      </nav>
    </header>

    <main>
      <slot />
    </main>

    <footer class="bg-gray-800 text-white text-center py-6 mt-12">
      <p class="text-sm">© 2025 ITPC. All rights reserved.</p>
    </footer>
  </div>
</template>
