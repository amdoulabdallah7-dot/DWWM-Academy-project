<script setup>
import { computed } from "vue"
import { useRoute, useRouter } from "vue-router"
import { formations } from "../data/formations.js"
import { useFavoritesStore } from "../stores/favoritesStore.js"

const route = useRoute()
const router = useRouter()
const store = useFavoritesStore()

const formation = computed(() =>
  formations.find(f => f.id === parseInt(route.params.id))
)

const niveauConfig = {
  "Débutant":      { class: "bg-success", icon: "bi-circle" },
  "Intermédiaire": { class: "bg-warning text-dark", icon: "bi-circle-half" },
  "Avancé":        { class: "bg-danger", icon: "bi-circle-fill" }
}

const niveau = computed(() =>
  niveauConfig[formation.value?.niveau] || { class: "bg-secondary", icon: "bi-circle" }
)

const similaires = computed(() => {
  if (!formation.value) return []
  return formations
    .filter(f => f.niveau === formation.value.niveau && f.id !== formation.value.id)
    .slice(0, 3)
})
</script>

<template>
  <div>
    <div v-if="!formation" class="container py-5 text-center">
      <i class="bi bi-question-circle display-1 text-muted"></i>
      <h2 class="mt-3">Formation introuvable</h2>
      <p class="text-muted">Cette formation n'existe pas ou a été supprimée.</p>
      <RouterLink to="/catalogue" class="btn btn-primary mt-2">Retour au catalogue</RouterLink>
    </div>

    <div v-else>
      <div class="bg-light border-bottom py-2">
        <div class="container">
          <nav aria-label="breadcrumb">
            <ol class="breadcrumb mb-0 small">
              <li class="breadcrumb-item"><RouterLink to="/" class="text-decoration-none">Accueil</RouterLink></li>
              <li class="breadcrumb-item"><RouterLink to="/catalogue" class="text-decoration-none">Catalogue</RouterLink></li>
              <li class="breadcrumb-item active">{{ formation.titre }}</li>
            </ol>
          </nav>
        </div>
      </div>

      <section class="py-5">
        <div class="container">
          <div class="row g-5">
            <div class="col-lg-5">
              <img
                :src="formation.image"
                :alt="formation.titre"
                class="img-fluid rounded-4 shadow mb-4 w-100"
                style="object-fit:cover;max-height:320px"
                @error="e => e.target.src = `https://placehold.co/800x500/6c757d/fff?text=${encodeURIComponent(formation.titre)}`"
              />
              <div class="card border-0 shadow-sm rounded-4">
                <div class="card-body p-4">
                  <h5 class="fw-bold mb-4 text-primary">Résumé de la formation</h5>
                  <ul class="list-unstyled mb-4">
                    <li class="d-flex align-items-center gap-3 mb-3">
                      <i class="bi bi-clock fs-4 text-primary"></i>
                      <div><small class="text-muted d-block">Durée</small><strong>{{ formation.duree }}</strong></div>
                    </li>
                    <li class="d-flex align-items-center gap-3 mb-3">
                      <i class="bi bi-bar-chart fs-4 text-primary"></i>
                      <div>
                        <small class="text-muted d-block">Niveau requis</small>
                        <span class="badge rounded-pill fs-6" :class="niveau.class">
                          <i :class="`bi ${niveau.icon} me-1`"></i>{{ formation.niveau }}
                        </span>
                      </div>
                    </li>
                    <li class="d-flex align-items-center gap-3">
                      <i class="bi bi-tag fs-4 text-primary"></i>
                      <div>
                        <small class="text-muted d-block">Tarif</small>
                        <strong class="fs-4 text-primary">{{ formation.prix.toLocaleString("fr-FR") }}&nbsp;&euro;</strong>
                      </div>
                    </li>
                  </ul>
                  <button @click="store.toggleFavorite(formation)" class="btn w-100 mb-3"
                    :class="store.isFavorite(formation.id) ? 'btn-warning' : 'btn-outline-warning'">
                    <i :class="`bi ${store.isFavorite(formation.id) ? 'bi-heart-fill' : 'bi-heart'} me-2`"></i>
                    {{ store.isFavorite(formation.id) ? "Retirer des favoris" : "Ajouter aux favoris" }}
                  </button>
                  <RouterLink to="/contact" class="btn btn-primary w-100">
                    <i class="bi bi-send me-2"></i>Demander un devis
                  </RouterLink>
                </div>
              </div>
            </div>

            <div class="col-lg-7">
              <span class="badge rounded-pill mb-3 px-3 py-2" :class="niveau.class">
                <i :class="`bi ${niveau.icon} me-1`"></i>{{ formation.niveau }}
              </span>
              <h1 class="fw-bold mb-4">{{ formation.titre }}</h1>
              <p class="lead text-muted mb-4">{{ formation.description }}</p>
              <hr class="my-4" />
              <h4 class="fw-bold mb-3"><i class="bi bi-check2-circle text-success me-2"></i>Ce que vous apprendrez</h4>
              <div class="row g-2 mb-4">
                <div class="col-md-6">
                  <div class="d-flex align-items-center gap-2"><i class="bi bi-check-circle-fill text-success"></i><span>Fondamentaux théoriques</span></div>
                </div>
                <div class="col-md-6">
                  <div class="d-flex align-items-center gap-2"><i class="bi bi-check-circle-fill text-success"></i><span>Projets pratiques réels</span></div>
                </div>
                <div class="col-md-6">
                  <div class="d-flex align-items-center gap-2"><i class="bi bi-check-circle-fill text-success"></i><span>Bonnes pratiques professionnelles</span></div>
                </div>
                <div class="col-md-6">
                  <div class="d-flex align-items-center gap-2"><i class="bi bi-check-circle-fill text-success"></i><span>Travail en équipe et agile</span></div>
                </div>
                <div class="col-md-6">
                  <div class="d-flex align-items-center gap-2"><i class="bi bi-check-circle-fill text-success"></i><span>Préparation à l'emploi</span></div>
                </div>
                <div class="col-md-6">
                  <div class="d-flex align-items-center gap-2"><i class="bi bi-check-circle-fill text-success"></i><span>Certification reconnue</span></div>
                </div>
              </div>
              <button @click="router.back()" class="btn btn-outline-secondary">
                <i class="bi bi-arrow-left me-2"></i>Retour
              </button>
            </div>
          </div>
        </div>
      </section>

      <section v-if="similaires.length > 0" class="py-5 bg-light">
        <div class="container">
          <h3 class="fw-bold mb-4">Formations du même niveau : <span class="text-primary">{{ formation.niveau }}</span></h3>
          <div class="row g-4">
            <div v-for="f in similaires" :key="f.id" class="col-md-4">
              <div class="card h-100 border-0 shadow-sm formation-card">
                <img
                  :src="f.image"
                  :alt="f.titre"
                  class="card-img-top"
                  style="height:160px;object-fit:cover"
                  @error="e => e.target.src = `https://placehold.co/800x500/6c757d/fff?text=${encodeURIComponent(f.titre)}`"
                />
                <div class="card-body">
                  <h6 class="card-title fw-bold">{{ f.titre }}</h6>
                  <p class="text-muted small">{{ f.duree }} &middot; {{ f.prix.toLocaleString("fr-FR") }} &euro;</p>
                  <RouterLink :to="`/formation/${f.id}`" class="btn btn-sm btn-outline-primary">Voir cette formation</RouterLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>
