<script setup>
import { ref, reactive, computed } from "vue"

const form = reactive({
  nom: "",
  email: "",
  telephone: "",
  sujet: "",
  message: ""
})

const errors = reactive({})
const submitted = ref(false)
const success = ref(false)

function validate() {
  const e = {}

  if (!form.nom.trim() || form.nom.trim().length < 2)
    e.nom = "Le nom doit contenir au moins 2 caracteres."

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
  if (!form.email.trim() || !emailOk)
    e.email = "Adresse email invalide."

  if (form.telephone.trim() && !/^(\+33|0)[1-9](\d{2}){4}$/.test(form.telephone.replace(/\s/g, "")))
    e.telephone = "Numero de telephone invalide (ex: 06 12 34 56 78)."

  if (!form.sujet)
    e.sujet = "Veuillez choisir un sujet."

  if (!form.message.trim() || form.message.trim().length < 20)
    e.message = "Le message doit faire au moins 20 caracteres."

  Object.keys(errors).forEach(k => delete errors[k])
  Object.assign(errors, e)

  return Object.keys(e).length === 0
}

function handleSubmit() {
  submitted.value = true
  if (validate()) {
    success.value = true
    Object.assign(form, { nom: "", email: "", telephone: "", sujet: "", message: "" })
    submitted.value = false
    Object.keys(errors).forEach(k => delete errors[k])
    setTimeout(() => { success.value = false }, 6000)
  }
}

const charCount = computed(() => form.message.length)
</script>

<template>
  <section class="bg-primary text-white py-5">
    <div class="container text-center">
      <h1 class="fw-bold mb-2"><i class="bi bi-envelope me-2"></i>Contactez-nous</h1>
      <p class="lead opacity-90 mb-0">
        Notre equipe vous repond sous 24h ouvrables
      </p>
    </div>
  </section>

  <section class="py-5">
    <div class="container">
      <div class="row justify-content-center g-5">

        <!-- Formulaire -->
        <div class="col-lg-7">
          <div class="card border-0 shadow-sm rounded-4 p-4">

            <!-- Message de succes -->
            <div v-if="success" class="alert alert-success d-flex align-items-center mb-4" role="alert">
              <i class="bi bi-check-circle-fill me-2 fs-5"></i>
              <div>
                <strong>Message envoye !</strong><br>
                Nous vous repondrons dans les plus brefs delais. Merci !
              </div>
            </div>

            <h4 class="fw-bold mb-4">Envoyez-nous un message</h4>

            <form @submit.prevent="handleSubmit" novalidate>
              <!-- Nom et Email -->
              <div class="row g-3">
                <div class="col-md-6">
                  <label class="form-label fw-semibold">Nom complet <span class="text-danger">*</span></label>
                  <input
                    v-model="form.nom"
                    type="text"
                    class="form-control"
                    :class="submitted && errors.nom ? 'is-invalid' : submitted && !errors.nom && form.nom ? 'is-valid' : ''"
                    placeholder="Jean Dupont"
                  />
                  <div class="invalid-feedback">{{ errors.nom }}</div>
                </div>
                <div class="col-md-6">
                  <label class="form-label fw-semibold">Email <span class="text-danger">*</span></label>
                  <input
                    v-model="form.email"
                    type="email"
                    class="form-control"
                    :class="submitted && errors.email ? 'is-invalid' : submitted && !errors.email && form.email ? 'is-valid' : ''"
                    placeholder="jean@exemple.fr"
                  />
                  <div class="invalid-feedback">{{ errors.email }}</div>
                </div>
              </div>

              <!-- Telephone et Sujet -->
              <div class="row g-3 mt-1">
                <div class="col-md-6">
                  <label class="form-label fw-semibold">Telephone <span class="text-muted small">(optionnel)</span></label>
                  <input
                    v-model="form.telephone"
                    type="tel"
                    class="form-control"
                    :class="submitted && errors.telephone ? 'is-invalid' : ''"
                    placeholder="06 12 34 56 78"
                  />
                  <div class="invalid-feedback">{{ errors.telephone }}</div>
                </div>
                <div class="col-md-6">
                  <label class="form-label fw-semibold">Sujet <span class="text-danger">*</span></label>
                  <select
                    v-model="form.sujet"
                    class="form-select"
                    :class="submitted && errors.sujet ? 'is-invalid' : submitted && !errors.sujet && form.sujet ? 'is-valid' : ''"
                  >
                    <option value="">-- Choisir un sujet --</option>
                    <option>Demande de renseignements</option>
                    <option>Demande de devis</option>
                    <option>Inscription a une formation</option>
                    <option>Financement CPF / OPCO</option>
                    <option>Autre</option>
                  </select>
                  <div class="invalid-feedback">{{ errors.sujet }}</div>
                </div>
              </div>

              <!-- Message -->
              <div class="mt-3">
                <label class="form-label fw-semibold">
                  Message <span class="text-danger">*</span>
                  <span class="text-muted small ms-2">({{ charCount }}/500 caracteres)</span>
                </label>
                <textarea
                  v-model="form.message"
                  class="form-control"
                  :class="submitted && errors.message ? 'is-invalid' : submitted && !errors.message && form.message ? 'is-valid' : ''"
                  rows="5"
                  maxlength="500"
                  placeholder="Decrivez votre demande en detail..."
                ></textarea>
                <div class="invalid-feedback">{{ errors.message }}</div>
              </div>

              <!-- Bouton envoi -->
              <div class="mt-4 d-flex gap-3 align-items-center">
                <button type="submit" class="btn btn-primary btn-lg px-5 fw-semibold">
                  <i class="bi bi-send me-2"></i>Envoyer le message
                </button>
                <small class="text-muted">
                  <i class="bi bi-shield-check me-1 text-success"></i>Vos donnees sont protegees
                </small>
              </div>
            </form>
          </div>
        </div>

        <!-- Informations de contact -->
        <div class="col-lg-4">
          <h4 class="fw-bold mb-4">Nos coordonnees</h4>

          <div class="card border-0 shadow-sm rounded-4 mb-3">
            <div class="card-body d-flex align-items-center gap-3 p-3">
              <div class="bg-primary bg-opacity-10 text-primary rounded-3 p-2">
                <i class="bi bi-geo-alt fs-4"></i>
              </div>
              <div>
                <div class="fw-semibold">Adresse</div>
                <div class="text-muted small">12 Rue du Code, 75001 Paris</div>
              </div>
            </div>
          </div>

          <div class="card border-0 shadow-sm rounded-4 mb-3">
            <div class="card-body d-flex align-items-center gap-3 p-3">
              <div class="bg-primary bg-opacity-10 text-primary rounded-3 p-2">
                <i class="bi bi-telephone fs-4"></i>
              </div>
              <div>
                <div class="fw-semibold">Telephone</div>
                <div class="text-muted small">01 23 45 67 89</div>
              </div>
            </div>
          </div>

          <div class="card border-0 shadow-sm rounded-4 mb-3">
            <div class="card-body d-flex align-items-center gap-3 p-3">
              <div class="bg-primary bg-opacity-10 text-primary rounded-3 p-2">
                <i class="bi bi-envelope fs-4"></i>
              </div>
              <div>
                <div class="fw-semibold">Email</div>
                <div class="text-muted small">contact@dwwm-academy.fr</div>
              </div>
            </div>
          </div>

          <div class="card border-0 shadow-sm rounded-4">
            <div class="card-body d-flex align-items-center gap-3 p-3">
              <div class="bg-primary bg-opacity-10 text-primary rounded-3 p-2">
                <i class="bi bi-clock fs-4"></i>
              </div>
              <div>
                <div class="fw-semibold">Horaires</div>
                <div class="text-muted small">Lun-Ven : 9h - 18h</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
