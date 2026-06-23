<script setup>
import { computed } from 'vue'
import { useFavoritesStore } from '../stores/favoritesStore'

const props = defineProps({
  formation: {
    type: Object,
    required: true
  }
})

const store = useFavoritesStore()

const niveauConfig = {
  'Débutant':      { class: 'bg-success', icon: 'bi-circle' },
  'Intermédiaire': { class: 'bg-warning text-dark', icon: 'bi-circle-half' },
  'Avancé':        { class: 'bg-danger', icon: 'bi-circle-fill' }
}

const niveau = computed(() => niveauConfig[props.formation.niveau] || { class: 'bg-secondary', icon: 'bi-circle' })
</script>

<template>
  <div class="card h-100 border-0 shadow-sm formation-card">
    <!-- Image avec badge niveau -->
    <div class="position-relative overflow-hidden" style="height: 200px">
      <img
        :src="formation.image"
        :alt="formation.titre"
        class="card-img-top"
        loading="lazy"
        style="width:100%;height:100%;object-fit:cover"
        @error="e => e.target.src = `https://placehold.co/800x500/6c757d/fff?text=${encodeURIComponent(formation.titre)}`"
      />
      <span class="badge position-absolute top-0 end-0 m-2 fs-6 rounded-pill" :class="niveau.class">
        <i :class="`bi ${niveau.icon} me-1`"></i>{{ formation.niveau }}
      </span>
    </div>

    <div class="card-body d-flex flex-column p-3">
      <h5 class="card-title mb-2" style="font-size: 1rem; line-height: 1.4">
        {{ formation.titre }}
      </h5>

      <p class="card-text text-muted small mb-3" style="display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden">
        {{ formation.description }}
      </p>

      <div class="d-flex justify-content-between align-items-center mb-3 mt-auto">
        <span class="text-muted small">
          <i class="bi bi-clock me-1"></i>{{ formation.duree }}
        </span>
        <span class="fw-bold text-primary fs-5">
          {{ formation.prix.toLocaleString('fr-FR') }}&nbsp;€
        </span>
      </div>

      <div class="d-flex gap-2">
        <RouterLink
          :to="`/formation/${formation.id}`"
          class="btn btn-primary flex-grow-1 btn-sm"
        >
          <i class="bi bi-arrow-right-circle me-1"></i>Voir détails
        </RouterLink>

        <button
          @click="store.toggleFavorite(formation)"
          class="btn btn-sm"
          :class="store.isFavorite(formation.id) ? 'btn-warning' : 'btn-outline-warning'"
          :title="store.isFavorite(formation.id) ? 'Retirer des favoris' : 'Ajouter aux favoris'"
        >
          <i :class="`bi ${store.isFavorite(formation.id) ? 'bi-heart-fill' : 'bi-heart'}`"></i>
        </button>
      </div>
    </div>
  </div>
</template>
