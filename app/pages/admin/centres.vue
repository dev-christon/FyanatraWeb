<template>
  <div>
    <div class="flex items-center justify-between mb-6">
      <div>
        <h2 class="font-display text-xl font-bold text-white">Gestion des centres</h2>
        <p class="text-gray-400 text-sm mt-0.5">{{ centers.length }} centre(s) inscrit(s)</p>
      </div>
    </div>

    <div v-if="loading" class="flex justify-center py-20">
      <svg class="w-8 h-8 animate-spin text-brand-500" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
      </svg>
    </div>

    <div v-else-if="centers.length === 0" class="card text-center py-16">
      <div class="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-4">
        <svg class="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16" />
        </svg>
      </div>
      <h3 class="font-display text-lg font-bold text-white mb-2">Aucun centre</h3>
      <p class="text-gray-400 text-sm">Les centres inscrits apparaîtront ici.</p>
    </div>

    <div v-else class="card p-0 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-dark-700">
            <tr>
              <th class="text-left px-6 py-3.5 text-gray-400 text-xs font-semibold uppercase tracking-wider">Centre</th>
              <th class="text-left px-6 py-3.5 text-gray-400 text-xs font-semibold uppercase tracking-wider">Ville</th>
              <th class="text-left px-6 py-3.5 text-gray-400 text-xs font-semibold uppercase tracking-wider">Contact</th>
              <th class="text-left px-6 py-3.5 text-gray-400 text-xs font-semibold uppercase tracking-wider">Email</th>
              <th class="text-left px-6 py-3.5 text-gray-400 text-xs font-semibold uppercase tracking-wider">Statut</th>
              <th class="text-left px-6 py-3.5 text-gray-400 text-xs font-semibold uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/5">
            <tr v-for="c in centers" :key="c.id" class="hover:bg-white/2 transition-colors">
              <td class="px-6 py-4">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center flex-shrink-0">
                    <span class="text-blue-400 text-sm font-bold">{{ c.name?.[0]?.toUpperCase() }}</span>
                  </div>
                  <div>
                    <p class="text-white font-medium">{{ c.name }}</p>
                    <p class="text-gray-500 text-xs">{{ c.description?.slice(0, 40) }}...</p>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4">
                <span class="text-gray-300 text-sm">{{ c.city }}</span>
              </td>
              <td class="px-6 py-4">
                <p class="text-gray-300 text-sm font-mono">{{ c.phone }}</p>
                <p class="text-gray-500 text-xs">WhatsApp: {{ c.whatsapp }}</p>
              </td>
              <td class="px-6 py-4">
                <span class="text-gray-400 text-sm">{{ c.email }}</span>
              </td>
              <td class="px-6 py-4">
                <span :class="c.is_active ? 'badge-green' : 'badge-gray'">
                  {{ c.is_active ? 'Actif' : 'Inactif' }}
                </span>
              </td>
              <td class="px-6 py-4">
                <button
                  v-if="c.is_active"
                  @click="toggleStatus(c)"
                  class="btn-danger text-xs py-1.5 px-3"
                >
                  Désactiver
                </button>
                <button
                  v-else
                  @click="toggleStatus(c)"
                  class="btn-success text-xs py-1.5 px-3"
                >
                  Activer
                </button>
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

const { getAllCenters, updateCenter } = useFirestore()

const loading = ref(true)
const centers = ref([])

const loadCenters = async () => {
  try {
    centers.value = await getAllCenters()
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
}

onMounted(loadCenters)

const toggleStatus = async (center) => {
  try {
    await updateCenter(center.id, { is_active: !center.is_active })
    await loadCenters()
  } catch (e) {
    console.error(e)
  }
}
</script>
