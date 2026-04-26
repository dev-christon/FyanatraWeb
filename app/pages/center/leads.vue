<template>
  <div>
    <div class="mb-6">
      <h2 class="font-display text-xl font-bold text-white">Mes leads</h2>
      <p class="text-gray-400 text-sm mt-0.5">Élèves intéressés par vos formations</p>
    </div>

    <!-- Locked state -->
    <div v-if="!hasAccess" class="card text-center py-16">
      <div class="w-20 h-20 rounded-3xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center mx-auto mb-6">
        <svg class="w-10 h-10 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      </div>
      <h3 class="font-display text-2xl font-bold text-white mb-3">Leads verrouillés</h3>
      <p class="text-gray-400 max-w-md mx-auto mb-8 leading-relaxed">
        Effectuez un paiement Mvola pour débloquer l'accès à vos leads et contacter les élèves intéressés.
      </p>
      <NuxtLink to="/center/paiement" class="btn-primary px-8 py-3.5 text-base mx-auto">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
        </svg>
        Payer via Mvola pour accéder
      </NuxtLink>

      <!-- Blurred preview -->
      <div class="mt-10 relative">
        <div class="absolute inset-0 bg-dark-800/80 backdrop-blur-sm z-10 rounded-2xl flex items-center justify-center">
          <div class="text-center">
            <span class="badge-yellow mb-2">Contenu verrouillé</span>
            <p class="text-gray-400 text-sm">Déverrouillez pour voir vos leads</p>
          </div>
        </div>
        <div class="overflow-x-auto rounded-2xl border border-white/8">
          <table class="w-full">
            <thead class="bg-dark-700">
              <tr>
                <th class="text-left px-4 py-3 text-gray-400 text-xs font-semibold uppercase tracking-wider">Nom</th>
                <th class="text-left px-4 py-3 text-gray-400 text-xs font-semibold uppercase tracking-wider">Téléphone</th>
                <th class="text-left px-4 py-3 text-gray-400 text-xs font-semibold uppercase tracking-wider">Formation</th>
                <th class="text-left px-4 py-3 text-gray-400 text-xs font-semibold uppercase tracking-wider">Date</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="i in 3" :key="i" class="border-t border-white/5">
                <td class="px-4 py-3"><div class="h-4 w-24 bg-dark-600 rounded" /></td>
                <td class="px-4 py-3"><div class="h-4 w-28 bg-dark-600 rounded" /></td>
                <td class="px-4 py-3"><div class="h-4 w-32 bg-dark-600 rounded" /></td>
                <td class="px-4 py-3"><div class="h-4 w-16 bg-dark-600 rounded" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Leads table -->
    <div v-else>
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
        <h3 class="font-display text-lg font-bold text-white mb-2">Aucun lead pour l'instant</h3>
        <p class="text-gray-400 text-sm">Les élèves intéressés apparaîtront ici.</p>
      </div>

      <div v-else class="card p-0 overflow-hidden">
        <!-- Summary bar -->
        <div class="px-6 py-4 border-b border-white/8 flex items-center justify-between">
          <p class="text-white font-semibold">{{ leads.length }} lead(s) au total</p>
          <span class="badge-green">Accès actif</span>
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
                <th class="text-left px-6 py-3.5 text-gray-400 text-xs font-semibold uppercase tracking-wider">Contact</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-white/5">
              <tr v-for="lead in leads" :key="lead.id" class="hover:bg-white/2 transition-colors">
                <td class="px-6 py-4">
                  <div class="flex items-center gap-3">
                    <div class="w-8 h-8 rounded-full bg-brand-500/20 flex items-center justify-center flex-shrink-0">
                      <span class="text-brand-400 text-xs font-bold">{{ lead.name?.[0]?.toUpperCase() }}</span>
                    </div>
                    <span class="text-white text-sm font-medium">{{ lead.name }}</span>
                  </div>
                </td>
                <td class="px-6 py-4">
                  <span class="text-gray-300 text-sm font-mono">{{ lead.phone }}</span>
                </td>
                <td class="px-6 py-4">
                  <span class="badge-green text-xs">{{ lead.formation_title || 'N/A' }}</span>
                </td>
                <td class="px-6 py-4">
                  <span class="text-gray-400 text-sm max-w-xs truncate block">{{ lead.message || '–' }}</span>
                </td>
                <td class="px-6 py-4">
                  <span class="text-gray-500 text-sm">{{ formatDate(lead.created_at) }}</span>
                </td>
                <td class="px-6 py-4">
                  <a
                    :href="`https://wa.me/261${lead.phone?.replace(/\D/g, '').slice(-9)}?text=Bonjour%20${encodeURIComponent(lead.name)}%2C%20je%20vous%20contacte%20suite%20à%20votre%20int%C3%A9r%C3%AAt%20pour%20notre%20formation.`"
                    target="_blank"
                    class="inline-flex items-center gap-1.5 bg-green-500/10 hover:bg-green-500 text-green-400 hover:text-white px-3 py-1.5 rounded-lg border border-green-500/30 hover:border-green-500 transition-all text-xs font-semibold"
                  >
                    <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    WhatsApp
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ layout: 'center', middleware: 'auth' })

const { user } = useAuth()
const { getLeadsByCenter, getCenterAccess } = useFirestore()

const loading = ref(true)
const leads = ref([])
const hasAccess = ref(false)

onMounted(async () => {
  if (!user.value) return
  try {
    const [access, l] = await Promise.all([
      getCenterAccess(user.value.uid),
      getLeadsByCenter(user.value.uid),
    ])
    hasAccess.value = access?.has_active_access ?? false
    leads.value = l
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
})

const formatDate = (ts) => {
  if (!ts?.seconds) return '–'
  return new Date(ts.seconds * 1000).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })
}
</script>
