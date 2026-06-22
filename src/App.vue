<script setup>
import Navbar from './components/Navbar.vue'
</script>

<template>
  <Navbar />

  <main>
    <RouterView />
  </main>

  <footer class="bg-dark text-white py-4 mt-5">
    <div class="container text-center">
      <p class="mb-1 fw-bold">
        <span class="text-warning">DWWM</span> Academy
      </p>
      <p class="mb-0 text-muted small">
        &copy; 2025 DWWM Academy — Centre de Formation Professionnelle. Tous droits réservés.
      </p>
    </div>
  </footer>
</template>
