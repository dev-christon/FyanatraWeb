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
          Vue d'ensemble 📊
        </h2>
        <p class="text-gray-400">Statistiques globales de la plateforme</p>
      </div>

      <!-- Stats Grid -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div class="card">
          <div class="flex items-center gap-3 mb-3">
            <div class="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
              <svg class="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5" />
              </svg>
            </div>
            <div>
              <p class="text-gray-400 text-xs font-medium uppercase tracking-wider">Centres</p>
              <p class="font-display text-2xl font-bold text-white">{{ centers.length }}</p>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <span class="badge-green text-xs">{{ activeCenters }} actifs</span>
          </div>
        </div>

        <div class="card">
          <div class="flex items-center gap-3 mb-3">
            <div class="w-10 h-10 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center">
              <svg class="w-5 h-5 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253" />
              </svg>
            </div>
            <div>
              <p class="text-gray-400 text-xs font-medium uppercase tracking-wider">Formations</p>
              <p class="font-display text-2xl font-bold text-white">{{ formations.length }}</p>
            </div>
          </div>
          <p class="text-gray-500 text-xs">Toutes catégories</p>
        </div>

        <div class="card">
          <div class="flex items-center gap-3 mb-3">
            <div class="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
              <svg class="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <p class="text-gray-400 text-xs font-medium uppercase tracking-wider">Leads</p>
              <p class="font-display text-2xl font-bold text-white">{{ leads.length }}</p>
            </div>
          </div>
          <p class="text-gray-500 text-xs">Total généré</p>
        </div>

        <div class="card">
          <div class="flex items-center gap-3 mb-3">
            <div class="w-10 h-10 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center">
              <svg class="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
              </svg>
            </div>
            <div>
              <p class="text-gray-400 text-xs font-medium uppercase tracking-wider">Paiements</p>
              <p class="font-display text-2xl font-bold text-white">{{ pendingPaymentsCount }}</p>
            </div>
          </div>
          <NuxtLink to="/admin/paiements" class="text-yellow-400 hover:text-yellow-300 text-xs font-medium transition-colors">
            En attente →
          </NuxtLink>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="grid lg:grid-cols-3 gap-6 mb-8">
        <NuxtLink to="/admin/centres" class="card-hover group">
          <div class="flex items-center gap-4">
            <div class="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
              <svg class="w-7 h-7 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16" />
              </svg>
            </div>
            <div>
              <p class="text-white font-semibold">Gérer les centres</p>
              <p class="text-gray-400 text-sm">Activer / désactiver</p>
            </div>
          </div>
        </NuxtLink>

        <NuxtLink to="/admin/formations" class="card-hover group">
          <div class="flex items-center gap-4">
            <div class="w-14 h-14 rounded-2xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center group-hover:bg-brand-500/20 transition-colors">
              <svg class="w-7 h-7 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253" />
              </svg>
            </div>
            <div>
              <p class="text-white font-semibold">Modérer formations</p>
              <p class="text-gray-400 text-sm">Contrôle qualité</p>
            </div>
          </div>
        </NuxtLink>

        <NuxtLink to="/admin/paiements" class="card-hover group border-yellow-500/20">
          <div class="flex items-center gap-4">
            <div class="w-14 h-14 rounded-2xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center group-hover:bg-yellow-500/20 transition-colors">
              <svg class="w-7 h-7 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <p class="text-white font-semibold">Valider paiements</p>
              <p class="text-yellow-400 text-sm font-semibold">{{ pendingPaymentsCount }} en attente</p>
            </div>
          </div>
        </NuxtLink>
      </div>

      <!-- Recent Activity -->
      <div class="grid lg:grid-cols-2 gap-6">
        <!-- Recent Centers -->
        <div class="card">
          <div class="flex items-center justify-between mb-5">
            <h3 class="font-display text-lg font-bold text-white">Derniers centres inscrits</h3>
            <NuxtLink to="/admin/centres" class="text-brand-400 hover:text-brand-300 text-sm font-medium transition-colors">Voir tout →</NuxtLink>
          </div>

          <div v-if="centers.length === 0" class="text-center py-8">
            <p class="text-gray-500 text-sm">Aucun centre inscrit</p>
          </div>

          <div v-else class="space-y-3">
            <div v-for="c in centers.slice(0, 5)" :key="c.id" class="flex items-center gap-3 p-3 bg-dark-600 rounded-xl">
              <div class="w-9 h-9 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                <span class="text-blue-400 text-sm font-bold">{{ c.name?.[0]?.toUpperCase() }}</span>
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-white text-sm font-medium truncate">{{ c.name }}</p>
                <p class="text-gray-500 text-xs">{{ c.city }}</p>
              </div>
              <span :class="c.is_active ? 'badge-green' : 'badge-gray'">
                {{ c.is_active ? 'Actif' : 'Inactif' }}
              </span>
            </div>
          </div>
        </div>

        <!-- Recent Leads -->
        <div class="card">
          <div class="flex items-center justify-between mb-5">
            <h3 class="font-display text-lg font-bold text-white">Derniers leads générés</h3>
            <NuxtLink to="/admin/leads" class="text-brand-400 hover:text-brand-300 text-sm font-medium transition-colors">Voir tout →</NuxtLink>
          </div>

          <div v-if="leads.length === 0" class="text-center py-8">
            <p class="text-gray-500 text-sm">Aucun lead pour l'instant</p>
          </div>

          <div v-else class="space-y-3">
            <div v-for="l in leads.slice(0, 5)" :key="l.id" class="flex items-center gap-3 p-3 bg-dark-600 rounded-xl">
              <div class="w-9 h-9 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                <span class="text-purple-400 text-sm font-bold">{{ l.name?.[0]?.toUpperCase() }}</span>
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-white text-sm font-medium truncate">{{ l.name }}</p>
                <p class="text-gray-500 text-xs truncate">{{ l.phone }}</p>
              </div>
              <span class="text-gray-600 text-xs">{{ formatDate(l.created_at) }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ layout: 'admin', middleware: 'auth' })

const { getAllCenters, getAllFormations, getAllLeads, getAllPayments } = useFirestore()

const loading = ref(true)
const centers = ref([])
const formations = ref([])
const leads = ref([])
const payments = ref([])

onMounted(async () => {
  try {
    const [c, f, l, p] = await Promise.all([
      getAllCenters(),
      getAllFormations(),
      getAllLeads(),
      getAllPayments(),
    ])
    centers.value = c
    formations.value = f
    leads.value = l
    payments.value = p
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
})

const activeCenters = computed(() => centers.value.filter((c) => c.is_active).length)
const pendingPaymentsCount = computed(() => payments.value.filter((p) => p.status === 'pending').length)

const formatDate = (ts) => {
  if (!ts?.seconds) return ''
  return new Date(ts.seconds * 1000).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })
}
</script>
