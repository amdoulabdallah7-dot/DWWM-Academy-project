<script setup>
import { useFavoritesStore } from "../stores/favoritesStore.js"
import FormationCard from "../components/FormationCard.vue"

const store = useFavoritesStore()
</script>

<template>
  <section class="bg-primary text-white py-5">
    <div class="container text-center">
      <h1 class="fw-bold mb-2"><i class="bi bi-heart me-2"></i>Mes Favoris</h1>
      <p class="lead opacity-90 mb-0">
        {{ store.count }} formation(s) dans votre selection
      </p>
    </div>
  </section>

  <section class="py-5">
    <div class="container">
      <!-- Etat vide -->
      <div v-if="store.favorites.length === 0" class="empty-state">
        <i class="bi bi-heart display-1 d-block mb-3"></i>
        <h3 class="fw-bold">Aucun favori pour le moment</h3>
        <p class="text-muted mb-4">
          Naviguez dans le catalogue et cliquez sur le cœur pour sauvegarder vos formations préférées.
        </p>
        <RouterLink to="/catalogue" class="btn btn-primary btn-lg px-5">
          <i class="bi bi-grid me-2"></i>Parcourir le catalogue
        </RouterLink>
      </div>

      <!-- Liste des favoris -->
      <div v-else>
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h5 class="mb-0 text-muted">{{ store.count }} formation(s) sauvegardée(s)</h5>
          <button
            @click="store.favorites.length = 0"
            class="btn btn-sm btn-outline-danger"
          >
            <i class="bi bi-trash me-1"></i>Tout supprimer
          </button>
        </div>

        <div class="row g-4">
          <div
            v-for="formation in store.favorites"
            :key="formation.id"
            class="col-sm-6 col-lg-4"
          >
            <FormationCard :formation="formation" />
          </div>
        </div>

        <div class="text-center mt-5 pt-3 border-top">
          <p class="text-muted mb-3">Intéressé(e) par ces formations ?</p>
          <RouterLink to="/contact" class="btn btn-warning fw-bold px-5">
            <i class="bi bi-send me-2"></i>Demander un devis personnalisé
          </RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>
