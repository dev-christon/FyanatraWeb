<template>
  <div class="min-h-screen bg-dark-900 flex items-center justify-center px-4">
    <!-- Background -->
    <div class="absolute inset-0">
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-brand-500/6 rounded-full blur-3xl" />
    </div>

    <div class="relative w-full max-w-md">
      <!-- Logo -->
      <div class="text-center mb-8">
        <NuxtLink to="/" class="inline-flex items-center gap-2 mb-6">
          <div class="w-10 h-10 rounded-xl bg-brand-500 flex items-center justify-center">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <span class="font-display font-bold text-white text-2xl">Fyanatra</span>
        </NuxtLink>
        <h1 class="font-display text-3xl font-bold text-white mb-2">Connexion</h1>
        <p class="text-gray-400">Accédez à votre espace centre ou administration</p>
      </div>

      <!-- Card -->
      <div class="card border-white/10">
        <form @submit.prevent="handleLogin" class="space-y-5">
          <div>
            <label class="field-label">Adresse email</label>
            <input v-model="form.email" type="email" class="field-input" placeholder="centre@exemple.mg" required />
          </div>

          <div>
            <label class="field-label">Mot de passe</label>
            <input v-model="form.password" type="password" class="field-input" placeholder="••••••••" required />
          </div>

          <div v-if="error" class="bg-red-500/10 border border-red-500/30 rounded-xl p-3">
            <p class="text-red-400 text-sm">{{ error }}</p>
          </div>

          <button type="submit" class="btn-primary w-full justify-center py-3.5" :disabled="loading">
            <svg v-if="loading" class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            {{ loading ? 'Connexion...' : 'Se connecter' }}
          </button>
        </form>

        <div class="mt-6 pt-6 border-t border-white/8 text-center">
          <p class="text-gray-400 text-sm">
            Pas encore inscrit ?
            <NuxtLink to="/inscription" class="text-brand-400 hover:text-brand-300 font-semibold transition-colors">
              Créer un compte centre
            </NuxtLink>
          </p>
        </div>
      </div>

      <p class="text-center text-gray-600 text-sm mt-6">
        <NuxtLink to="/" class="hover:text-gray-400 transition-colors">← Retour à l'accueil</NuxtLink>
      </p>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ layout: false })

const { signIn, userRole } = useAuth()

const form = reactive({ email: '', password: '' })
const loading = ref(false)
const error = ref('')

const handleLogin = async () => {
  loading.value = true
  error.value = ''
  try {
    await signIn(form.email, form.password)
    // Wait for role
    await new Promise(r => setTimeout(r, 1000))
    if (userRole.value === 'admin') {
      await navigateTo('/admin/tableau-de-bord')
    } else {
      await navigateTo('/center/tableau-de-bord')
    }
  } catch (e) {
    const msgs = {
      'auth/invalid-credential': 'Email ou mot de passe incorrect.',
      'auth/user-not-found': 'Aucun compte trouvé avec cet email.',
      'auth/wrong-password': 'Mot de passe incorrect.',
    }
    error.value = msgs[e.code] || 'Une erreur est survenue. Réessayez.'
  } finally {
    loading.value = false
  }
}
</script>
