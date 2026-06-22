<script setup>
import { ref, computed } from 'vue'
import { formations } from '../data/formations.js'
import FormationCard from '../components/FormationCard.vue'

const recherche = ref('')
const niveauFiltre = ref('Tous')

const niveaux = ['Tous', 'Débutant', 'Intermédiaire', 'Avancé']

const formationsFiltrees = computed(() => {
  return formations.filter(f => {
    const matchNiveau = niveauFiltre.value === 'Tous' || f.niveau === niveauFiltre.value
    const matchRecherche = f.titre.toLowerCase().includes(recherche.value.toLowerCase()) ||
                           f.description.toLowerCase().includes(recherche.value.toLowerCase())
    return matchNiveau && matchRecherche
  })
})
</script>

<template>
  <!-- En-tête de page -->
  <section class="bg-primary text-white py-5">
    <div class="container text-center">
      <h1 class="fw-bold mb-2">
        <i class="bi bi-grid me-2"></i>Catalogue des Formations
      </h1>
      <p class="lead opacity-90 mb-0">
        {{ formations.length }} formations disponibles pour booster votre carrière
      </p>
    </div>
  </section>

  <!-- Barre de filtres -->
  <section class="py-4 bg-white shadow-sm sticky-top" style="top: 56px; z-index: 100">
    <div class="container">
      <div class="row g-3 align-items-center">
        <!-- Recherche par mot-clé -->
        <div class="col-md-6">
          <div class="input-group">
            <span class="input-group-text bg-white border-end-0">
              <i class="bi bi-search text-muted"></i>
            </span>
            <input
              v-model="recherche"
              type="text"
              class="form-control border-start-0"
              placeholder="Rechercher une formation..."
            />
            <button
              v-if="recherche"
              @click="recherche = ''"
              class="btn btn-outline-secondary"
              title="Effacer"
            >
              <i class="bi bi-x-lg"></i>
            </button>
          </div>
        </div>

        <!-- Filtre par niveau -->
        <div class="col-md-6">
          <div class="d-flex gap-2 flex-wrap">
            <button
              v-for="niveau in niveaux"
              :key="niveau"
              @click="niveauFiltre = niveau"
              class="btn btn-sm"
              :class="niveauFiltre === niveau ? 'btn-primary' : 'btn-outline-secondary'"
            >
              {{ niveau }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Grille des formations -->
  <section class="py-5">
    <div class="container">
      <!-- Résultats trouvés -->
      <p class="text-muted mb-4">
        <strong>{{ formationsFiltrees.length }}</strong> formation(s) trouvée(s)
        <span v-if="niveauFiltre !== 'Tous'">· Niveau : <strong>{{ niveauFiltre }}</strong></span>
        <span v-if="recherche">· Recherche : "<strong>{{ recherche }}</strong>"</span>
      </p>

      <!-- Grille -->
      <div class="row g-4">
        <div
          v-for="formation in formationsFiltrees"
          :key="formation.id"
          class="col-sm-6 col-lg-4"
        >
          <FormationCard :formation="formation" />
        </div>
      </div>

      <!-- Message si aucun résultat -->
      <div v-if="formationsFiltrees.length === 0" class="text-center py-5">
        <i class="bi bi-search display-3 text-muted"></i>
        <p class="mt-3 text-muted fs-5">Aucune formation ne correspond à votre recherche.</p>
        <button @click="recherche = ''; niveauFiltre = 'Tous'" class="btn btn-primary mt-2">
          Réinitialiser les filtres
        </button>
      </div>
    </div>
  </section>
</template>
