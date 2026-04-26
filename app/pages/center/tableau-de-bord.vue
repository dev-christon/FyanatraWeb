<template>
  <div>
    <div v-if="loading" class="flex items-center justify-center py-24">
      <div class="text-center">
        <svg class="w-8 h-8 animate-spin text-brand-500 mx-auto mb-3" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
        <p class="text-gray-400">Chargement...</p>
      </div>
    </div>

    <div v-else>
      <!-- Welcome -->
      <div class="mb-8">
        <h2 class="font-display text-2xl font-bold text-white mb-1">
          Bonjour, {{ userProfile?.name || 'Centre' }} 👋
        </h2>
        <p class="text-gray-400">Voici un aperçu de votre activité</p>
      </div>

      <!-- Access status banner -->
      <div v-if="!hasAccess" class="bg-yellow-500/10 border border-yellow-500/30 rounded-2xl p-4 mb-6 flex items-center gap-4">
        <div class="w-10 h-10 rounded-xl bg-yellow-500/20 flex items-center justify-center flex-shrink-0">
          <svg class="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <div class="flex-1">
          <p class="text-yellow-300 font-semibold">Accès aux leads verrouillé</p>
          <p class="text-yellow-400/70 text-sm">Effectuez un paiement Mvola pour accéder à vos leads.</p>
        </div>
        <NuxtLink to="/centre/paiement" class="btn-primary text-sm py-2 px-4">Payer maintenant</NuxtLink>
      </div>

      <!-- Stats -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div class="card">
          <p class="text-gray-400 text-xs font-medium uppercase tracking-wider mb-2">Formations</p>
          <p class="font-display text-3xl font-bold text-white">{{ formations.length }}</p>
          <p class="text-gray-500 text-xs mt-1">publiées</p>
        </div>
        <div class="card">
          <p class="text-gray-400 text-xs font-medium uppercase tracking-wider mb-2">Leads reçus</p>
          <p class="font-display text-3xl font-bold text-white">{{ leads.length }}</p>
          <p class="text-gray-500 text-xs mt-1">au total</p>
        </div>
        <div class="card">
          <p class="text-gray-400 text-xs font-medium uppercase tracking-wider mb-2">Ce mois</p>
          <p class="font-display text-3xl font-bold text-brand-400">{{ leadsThisMonth }}</p>
          <p class="text-gray-500 text-xs mt-1">nouveaux leads</p>
        </div>
        <div class="card">
          <p class="text-gray-400 text-xs font-medium uppercase tracking-wider mb-2">Statut</p>
          <div v-if="hasAccess" class="flex items-center gap-2 mt-2">
            <span class="w-2.5 h-2.5 rounded-full bg-brand-500" />
            <span class="text-brand-400 font-semibold">Actif</span>
          </div>
          <div v-else class="flex items-center gap-2 mt-2">
            <span class="w-2.5 h-2.5 rounded-full bg-yellow-500" />
            <span class="text-yellow-400 font-semibold">En attente</span>
          </div>
        </div>
      </div>

      <!-- Recent leads + formations -->
      <div class="grid lg:grid-cols-2 gap-6">
        <!-- Recent Leads -->
        <div class="card">
          <div class="flex items-center justify-between mb-5">
            <h3 class="font-display text-lg font-bold text-white">Leads récents</h3>
            <NuxtLink to="/centre/leads" class="text-brand-400 hover:text-brand-300 text-sm font-medium transition-colors">Voir tout →</NuxtLink>
          </div>

          <div v-if="!hasAccess" class="text-center py-8">
            <div class="w-14 h-14 rounded-2xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center mx-auto mb-3">
              <svg class="w-7 h-7 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <p class="text-gray-400 text-sm">Leads verrouillés</p>
            <NuxtLink to="/centre/paiement" class="text-brand-400 text-sm font-medium mt-1 inline-block">Débloquer →</NuxtLink>
          </div>

          <div v-else-if="leads.length === 0" class="text-center py-8">
            <p class="text-gray-500 text-sm">Aucun lead pour l'instant</p>
          </div>

          <div v-else class="space-y-3">
            <div v-for="lead in leads.slice(0, 4)" :key="lead.id" class="flex items-center gap-3 p-3 bg-dark-600 rounded-xl">
              <div class="w-9 h-9 rounded-full bg-brand-500/20 flex items-center justify-center flex-shrink-0">
                <span class="text-brand-400 text-sm font-bold">{{ lead.name?.[0]?.toUpperCase() }}</span>
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-white text-sm font-medium truncate">{{ lead.name }}</p>
                <p class="text-gray-500 text-xs truncate">{{ lead.formation_title }}</p>
              </div>
              <span class="text-gray-600 text-xs">{{ formatDate(lead.created_at) }}</span>
            </div>
          </div>
        </div>

        <!-- My Formations -->
        <div class="card">
          <div class="flex items-center justify-between mb-5">
            <h3 class="font-display text-lg font-bold text-white">Mes formations</h3>
            <NuxtLink to="/centre/formations" class="text-brand-400 hover:text-brand-300 text-sm font-medium transition-colors">Gérer →</NuxtLink>
          </div>

          <div v-if="formations.length === 0" class="text-center py-8">
            <div class="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-3">
              <svg class="w-7 h-7 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <p class="text-gray-500 text-sm mb-3">Aucune formation publiée</p>
            <NuxtLink to="/centre/formations" class="btn-primary text-sm py-2 px-4">Ajouter une formation</NuxtLink>
          </div>

          <div v-else class="space-y-3">
            <div v-for="f in formations.slice(0, 4)" :key="f.id" class="flex items-center gap-3 p-3 bg-dark-600 rounded-xl">
              <div class="w-9 h-9 rounded-lg bg-brand-500/10 border border-brand-500/20 flex items-center justify-center flex-shrink-0">
                <svg class="w-4 h-4 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253" />
                </svg>
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-white text-sm font-medium truncate">{{ f.title }}</p>
                <p class="text-gray-500 text-xs">{{ f.category }} · {{ f.duration }}</p>
              </div>
              <span class="text-brand-400 text-xs font-semibold">{{ formatPrice(f.price) }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ layout: 'center', middleware: 'auth' })

const { userProfile, user } = useAuth()
const { getFormationsByCenter, getLeadsByCenter, getCenterAccess } = useFirestore()

const loading = ref(true)
const formations = ref([])
const leads = ref([])
const hasAccess = ref(false)

onMounted(async () => {
  if (!user.value) return
  try {
    const [f, l, access] = await Promise.all([
      getFormationsByCenter(user.value.uid),
      getLeadsByCenter(user.value.uid),
      getCenterAccess(user.value.uid),
    ])
    formations.value = f
    leads.value = l
    hasAccess.value = access?.has_active_access ?? false
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
})

const leadsThisMonth = computed(() => {
  const now = new Date()
  return leads.value.filter((l) => {
    if (!l.created_at?.seconds) return false
    const d = new Date(l.created_at.seconds * 1000)
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
  }).length
})

const formatDate = (ts) => {
  if (!ts?.seconds) return ''
  return new Date(ts.seconds * 1000).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })
}

const formatPrice = (price) => {
  if (!price) return ''
  return `${Number(price).toLocaleString('fr-FR')} Ar`
}
</script>
