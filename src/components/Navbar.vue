<script setup>
import { computed } from 'vue'
import { useFavoritesStore } from '../stores/favoritesStore'

const store = useFavoritesStore()
const favCount = computed(() => store.count)
</script>

<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-primary sticky-top shadow">
    <div class="container">
      <RouterLink class="navbar-brand fw-bold fs-4" to="/">
        <i class="bi bi-mortarboard-fill me-2 text-warning"></i>
        <span class="text-warning">DWWM</span> Academy
      </RouterLink>

      <button
        class="navbar-toggler border-0"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#mainNav"
        aria-controls="mainNav"
        aria-expanded="false"
        aria-label="Ouvrir le menu"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="mainNav">
        <ul class="navbar-nav ms-auto gap-1 align-items-lg-center">
          <li class="nav-item">
            <RouterLink class="nav-link px-3 rounded" to="/" exact-active-class="active bg-white bg-opacity-25">
              <i class="bi bi-house me-1"></i>Accueil
            </RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink class="nav-link px-3 rounded" to="/catalogue" active-class="active bg-white bg-opacity-25">
              <i class="bi bi-grid me-1"></i>Catalogue
            </RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink class="nav-link px-3 rounded position-relative" to="/favoris" active-class="active bg-white bg-opacity-25">
              <i class="bi bi-heart me-1"></i>Favoris
              <span v-if="favCount > 0" class="badge bg-warning text-dark ms-1 rounded-pill">
                {{ favCount }}
              </span>
            </RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink class="btn btn-warning text-dark fw-semibold px-3 ms-lg-2" to="/contact">
              <i class="bi bi-envelope me-1"></i>Contactez-nous
            </RouterLink>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>
