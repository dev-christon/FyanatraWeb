<template>
  <div class="min-h-screen bg-dark-900 flex items-center justify-center px-4 py-12">
    <div class="absolute inset-0">
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-brand-500/6 rounded-full blur-3xl" />
    </div>

    <div class="relative w-full max-w-lg">
      <div class="text-center mb-8">
        <NuxtLink to="/" class="inline-flex items-center gap-2 mb-6">
          <div class="w-10 h-10 rounded-xl bg-brand-500 flex items-center justify-center">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <span class="font-display font-bold text-white text-2xl">Fyanatra</span>
        </NuxtLink>
        <h1 class="font-display text-3xl font-bold text-white mb-2">Inscrire votre centre</h1>
        <p class="text-gray-400">Commencez à recevoir des élèves qualifiés</p>
      </div>

      <div class="card border-white/10">
        <form @submit.prevent="handleRegister" class="space-y-5">
          <!-- Section: Centre -->
          <div class="pb-4 mb-4 border-b border-white/8">
            <p class="text-brand-400 text-xs font-semibold uppercase tracking-widest mb-4">Informations du centre</p>

            <div class="space-y-4">
              <div>
                <label class="field-label">Nom du centre <span class="text-red-400">*</span></label>
                <input v-model="form.name" type="text" class="field-input" placeholder="Ex: Centre Digit Mada" required />
              </div>

              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="field-label">Ville <span class="text-red-400">*</span></label>
                  <select v-model="form.city" class="field-select" required>
                    <option value="">Sélectionner</option>
                    <option v-for="c in cities" :key="c">{{ c }}</option>
                  </select>
                </div>
                <div>
                  <label class="field-label">Téléphone <span class="text-red-400">*</span></label>
                  <input v-model="form.phone" type="tel" class="field-input" placeholder="034 XX XXX XX" required />
                </div>
              </div>

              <div>
                <label class="field-label">Numéro WhatsApp <span class="text-red-400">*</span></label>
                <input v-model="form.whatsapp" type="tel" class="field-input" placeholder="034 XX XXX XX" required />
              </div>

              <div>
                <label class="field-label">Description</label>
                <textarea v-model="form.description" class="field-textarea" rows="3" placeholder="Décrivez votre centre de formation..." />
              </div>
            </div>
          </div>

          <!-- Section: Compte -->
          <div>
            <p class="text-brand-400 text-xs font-semibold uppercase tracking-widest mb-4">Compte de connexion</p>

            <div class="space-y-4">
              <div>
                <label class="field-label">Adresse email <span class="text-red-400">*</span></label>
                <input v-model="form.email" type="email" class="field-input" placeholder="contact@moncentre.mg" required />
              </div>

              <div>
                <label class="field-label">Mot de passe <span class="text-red-400">*</span></label>
                <input v-model="form.password" type="password" class="field-input" placeholder="Minimum 6 caractères" required minlength="6" />
              </div>
            </div>
          </div>

          <div v-if="error" class="bg-red-500/10 border border-red-500/30 rounded-xl p-3">
            <p class="text-red-400 text-sm">{{ error }}</p>
          </div>

          <button type="submit" class="btn-primary w-full justify-center py-3.5" :disabled="loading">
            <svg v-if="loading" class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            {{ loading ? 'Inscription...' : 'Créer mon compte centre' }}
          </button>
        </form>

        <div class="mt-6 pt-6 border-t border-white/8 text-center">
          <p class="text-gray-400 text-sm">
            Déjà inscrit ?
            <NuxtLink to="/connexion" class="text-brand-400 hover:text-brand-300 font-semibold transition-colors">Se connecter</NuxtLink>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ layout: false })

const { signUp } = useAuth()

const cities = ['Antananarivo', 'Toamasina', 'Antsirabe', 'Fianarantsoa', 'Mahajanga', 'Toliara', 'Antsiranana']

const form = reactive({
  name: '', city: '', phone: '', whatsapp: '', description: '', email: '', password: '',
})
const loading = ref(false)
const error = ref('')

const handleRegister = async () => {
  loading.value = true
  error.value = ''
  try {
    await signUp(form.email, form.password, {
      name: form.name,
      city: form.city,
      phone: form.phone,
      whatsapp: form.whatsapp,
      description: form.description,
    })
    await navigateTo('/center/tableau-de-bord')
  } catch (e) {
    const msgs = {
      'auth/email-already-in-use': 'Cet email est déjà utilisé.',
      'auth/weak-password': 'Le mot de passe doit contenir au moins 6 caractères.',
    }
    error.value = msgs[e.code] || 'Une erreur est survenue. Réessayez.'
  } finally {
    loading.value = false
  }
}
</script>
