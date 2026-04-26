<template>
  <div>
    <div class="mb-6">
      <h2 class="font-display text-xl font-bold text-white">Tous les leads</h2>
      <p class="text-gray-400 text-sm mt-0.5">{{ leads.length }} lead(s) généré(s) au total</p>
    </div>

    <div v-if="loading" class="flex justify-center py-20">
      <svg class="w-8 h-8 animate-spin text-brand-500" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
      </svg>
    </div>

    <div v-else-if="leads.length === 0" class="card text-center py-16">
      <div class="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-4">
        <svg class="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </div>
      <h3 class="font-display text-lg font-bold text-white mb-2">Aucun lead</h3>
      <p class="text-gray-400 text-sm">Les leads générés apparaîtront ici.</p>
    </div>

    <div v-else class="card p-0 overflow-hidden">
      <div class="px-6 py-4 border-b border-white/8 flex items-center justify-between">
        <p class="text-white font-semibold">Liste complète des leads</p>
        <span class="badge-green">{{ leads.length }} total</span>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-dark-700">
            <tr>
              <th class="text-left px-6 py-3.5 text-gray-400 text-xs font-semibold uppercase tracking-wider">Élève</th>
              <th class="text-left px-6 py-3.5 text-gray-400 text-xs font-semibold uppercase tracking-wider">Téléphone</th>
              <th class="text-left px-6 py-3.5 text-gray-400 text-xs font-semibold uppercase tracking-wider">Formation</th>
              <th class="text-left px-6 py-3.5 text-gray-400 text-xs font-semibold uppercase tracking-wider">Message</th>
              <th class="text-left px-6 py-3.5 text-gray-400 text-xs font-semibold uppercase tracking-wider">Date</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/5">
            <tr v-for="lead in leads" :key="lead.id" class="hover:bg-white/2 transition-colors">
              <td class="px-6 py-4">
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                    <span class="text-purple-400 text-xs font-bold">{{ lead.name?.[0]?.toUpperCase() }}</span>
                  </div>
                  <span class="text-white text-sm font-medium">{{ lead.name }}</span>
                </div>
              </td>
              <td class="px-6 py-4">
                <span class="text-gray-300 text-sm font-mono">{{ lead.phone }}</span>
              </td>
              <td class="px-6 py-4">
                <div>
                  <p class="text-white text-sm font-medium">{{ getFormationTitle(lead.formation_id) }}</p>
                  <p class="text-gray-500 text-xs">{{ getCenterName(lead.formation_id) }}</p>
                </div>
              </td>
              <td class="px-6 py-4">
                <span class="text-gray-400 text-sm max-w-xs truncate block">{{ lead.message || '–' }}</span>
              </td>
              <td class="px-6 py-4">
                <span class="text-gray-500 text-sm">{{ formatDate(lead.created_at) }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ layout: 'admin', middleware: 'auth' })

const { getAllLeads, getAllFormations, getAllCenters } = useFirestore()

const loading = ref(true)
const leads = ref([])
const formations = ref([])
const centers = ref([])

onMounted(async () => {
  try {
    const [l, f, c] = await Promise.all([getAllLeads(), getAllFormations(), getAllCenters()])
    leads.value = l
    formations.value = f
    centers.value = c
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
})

const getFormationTitle = (formationId) => {
  const formation = formations.value.find((f) => f.id === formationId)
  return formation?.title || 'Formation inconnue'
}

const getCenterName = (formationId) => {
  const formation = formations.value.find((f) => f.id === formationId)
  if (!formation) return ''
  const center = centers.value.find((c) => c.id === formation.center_id)
  return center?.name || ''
}

const formatDate = (ts) => {
  if (!ts?.seconds) return '–'
  return new Date(ts.seconds * 1000).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })
}
</script>
