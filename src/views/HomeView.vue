<script setup>
import { computed } from 'vue'
import { formations } from '../data/formations.js'
import FormationCard from '../components/FormationCard.vue'

// On affiche les 3 premières formations en vedette sur la page d'accueil
const featured = computed(() => formations.slice(0, 3))
</script>

<template>
  <!-- ===== HERO SECTION ===== -->
  <section class="hero-section text-white">
    <div class="container py-5">
      <div class="row align-items-center gy-5">
        <div class="col-lg-6">
          <span class="badge bg-warning text-dark mb-3 px-3 py-2 rounded-pill fs-6">
            🎓 Centre de Formation Certifié
          </span>
          <h1 class="display-4 fw-bold mb-4 lh-sm">
            Lancez votre carrière dans le <span class="text-warning">numérique</span>
          </h1>
          <p class="lead mb-5 opacity-90">
            DWWM Academy vous propose des formations professionnelles certifiantes dans le développement web,
            la cybersécurité et le design. Des formateurs experts, des cours 100% pratiques.
          </p>
          <div class="d-flex flex-wrap gap-3">
            <RouterLink to="/catalogue" class="btn btn-warning btn-lg fw-bold px-4">
              <i class="bi bi-grid me-2"></i>Voir nos formations
            </RouterLink>
            <RouterLink to="/contact" class="btn btn-outline-light btn-lg px-4">
              <i class="bi bi-chat-dots me-2"></i>Nous contacter
            </RouterLink>
          </div>
        </div>
        <div class="col-lg-6 text-center d-none d-lg-block">
          <img
            src="https://picsum.photos/seed/academy-hero/600/420"
            alt="Étudiants en formation"
            class="img-fluid rounded-4 shadow-lg"
          />
        </div>
      </div>
    </div>
  </section>

  <!-- ===== BANDE DE STATISTIQUES ===== -->
  <section class="stats-section text-white py-4">
    <div class="container">
      <div class="row text-center g-3">
        <div class="col-6 col-md-3">
          <div class="py-2">
            <div class="display-6 fw-bold text-warning">10+</div>
            <div class="small opacity-90">Formations disponibles</div>
          </div>
        </div>
        <div class="col-6 col-md-3">
          <div class="py-2">
            <div class="display-6 fw-bold text-warning">500+</div>
            <div class="small opacity-90">Étudiants formés</div>
          </div>
        </div>
        <div class="col-6 col-md-3">
          <div class="py-2">
            <div class="display-6 fw-bold text-warning">92%</div>
            <div class="small opacity-90">Taux d'emploi</div>
          </div>
        </div>
        <div class="col-6 col-md-3">
          <div class="py-2">
            <div class="display-6 fw-bold text-warning">8</div>
            <div class="small opacity-90">Années d'expérience</div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ===== FORMATIONS VEDETTES ===== -->
  <section class="py-5">
    <div class="container">
      <div class="text-center mb-5">
        <h2 class="fw-bold">Nos formations <span class="text-primary">phares</span></h2>
        <p class="text-muted">Découvrez nos formations les plus demandées par les employeurs</p>
      </div>

      <div class="row g-4">
        <div
          v-for="formation in featured"
          :key="formation.id"
          class="col-md-4"
        >
          <FormationCard :formation="formation" />
        </div>
      </div>

      <div class="text-center mt-5">
        <RouterLink to="/catalogue" class="btn btn-outline-primary btn-lg px-5">
          <i class="bi bi-grid me-2"></i>Voir toutes les formations
        </RouterLink>
      </div>
    </div>
  </section>

  <!-- ===== POURQUOI NOUS CHOISIR ===== -->
  <section class="py-5 bg-white">
    <div class="container">
      <div class="text-center mb-5">
        <h2 class="fw-bold">Pourquoi choisir <span class="text-primary">DWWM Academy</span> ?</h2>
        <p class="text-muted">Des atouts concrets pour votre réussite professionnelle</p>
      </div>

      <div class="row g-4">
        <div class="col-md-4">
          <div class="card border-0 why-card h-100 p-1 shadow-sm">
            <div class="card-body">
              <div class="icon-lg text-primary mb-3">
                <i class="bi bi-award"></i>
              </div>
              <h5 class="fw-bold">Titres reconnus par l'État</h5>
              <p class="text-muted">Nos formations DWWM et CDA sont enregistrées au RNCP et reconnues par tous les employeurs.</p>
            </div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="card border-0 why-card h-100 p-1 shadow-sm">
            <div class="card-body">
              <div class="icon-lg text-primary mb-3">
                <i class="bi bi-laptop"></i>
              </div>
              <h5 class="fw-bold">100% pratique</h5>
              <p class="text-muted">Projets réels, code dès le premier jour. Nos formateurs sont des professionnels en activité.</p>
            </div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="card border-0 why-card h-100 p-1 shadow-sm">
            <div class="card-body">
              <div class="icon-lg text-primary mb-3">
                <i class="bi bi-people"></i>
              </div>
              <h5 class="fw-bold">Suivi personnalisé</h5>
              <p class="text-muted">Groupes de 12 personnes maximum, coaching individuel et accompagnement à l'emploi inclus.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ===== CALL TO ACTION FINAL ===== -->
  <section class="py-5 bg-primary text-white text-center">
    <div class="container">
      <h2 class="fw-bold mb-3">Prêt à changer de carrière ?</h2>
      <p class="lead mb-4 opacity-90">Rejoignez nos prochaines sessions. Places limitées !</p>
      <RouterLink to="/contact" class="btn btn-warning btn-lg fw-bold px-5">
        <i class="bi bi-send me-2"></i>Demander un devis gratuit
      </RouterLink>
    </div>
  </section>
</template>
