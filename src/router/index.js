import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import CatalogView from '../views/CatalogView.vue'
import FormationDetailView from '../views/FormationDetailView.vue'
import FavoritesView from '../views/FavoritesView.vue'
import ContactView from '../views/ContactView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/catalogue', name: 'catalog', component: CatalogView },
  { path: '/formation/:id', name: 'formation-detail', component: FormationDetailView },
  { path: '/favoris', name: 'favorites', component: FavoritesView },
  { path: '/contact', name: 'contact', component: ContactView }
]

const router = createRouter({
  history: createWebHashHistory(),
  base:import.meta.env.BASE_URL,
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
