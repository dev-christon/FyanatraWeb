<template>
  <div>
    <div class="mb-6">
      <h2 class="font-display text-xl font-bold text-white">Validation des paiements Mvola</h2>
      <p class="text-gray-400 text-sm mt-0.5">{{ pendingPayments.length }} paiement(s) en attente de validation</p>
    </div>

    <!-- Pending Notice -->
    <div v-if="pendingPayments.length > 0" class="bg-yellow-500/10 border border-yellow-500/30 rounded-2xl p-4 mb-6 flex items-center gap-4">
      <div class="w-10 h-10 rounded-xl bg-yellow-500/20 flex items-center justify-center flex-shrink-0">
        <svg class="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      </div>
      <div>
        <p class="text-yellow-300 font-semibold">{{ pendingPayments.length }} paiement(s) en attente</p>
        <p class="text-yellow-400/70 text-sm">Vérifiez les références Mvola et validez ou rejetez les paiements.</p>
      </div>
    </div>

    <div v-if="loading" class="flex justify-center py-20">
      <svg class="w-8 h-8 animate-spin text-brand-500" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
      </svg>
    </div>

    <div v-else-if="payments.length === 0" class="card text-center py-16">
      <div class="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-4">
        <svg class="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      </div>
      <h3 class="font-display text-lg font-bold text-white mb-2">Aucun paiement</h3>
      <p class="text-gray-400 text-sm">Les paiements soumis par les centres apparaîtront ici.</p>
    </div>

    <div v-else>
      <!-- Pending Payments -->
      <div v-if="pendingPayments.length > 0" class="mb-8">
        <h3 class="font-display text-lg font-bold text-white mb-4 flex items-center gap-2">
          <span class="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />
          Paiements en attente ({{ pendingPayments.length }})
        </h3>
        <div class="space-y-4">
          <div v-for="p in pendingPayments" :key="p.id" class="card border-yellow-500/20">
            <div class="flex flex-col lg:flex-row lg:items-center gap-4">
              <!-- Payment info -->
              <div class="flex-1">
                <div class="flex items-center gap-3 mb-3">
                  <div class="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center">
                    <svg class="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16" />
                    </svg>
                  </div>
                  <div>
                    <p class="text-white font-semibold">{{ getCenterName(p.center_id) }}</p>
                    <p class="text-gray-500 text-xs">{{ getCenterCity(p.center_id) }}</p>
                  </div>
                </div>

                <div class="grid grid-cols-2 md:grid-cols-3 gap-3 bg-dark-600 rounded-xl p-3">
                  <div>
                    <p class="text-gray-500 text-xs mb-0.5">Référence Mvola</p>
                    <p class="text-white font-mono text-sm font-semibold">{{ p.transaction_ref }}</p>
                  </div>
                  <div>
                    <p class="text-gray-500 text-xs mb-0.5">Montant</p>
                    <p class="text-brand-400 font-bold text-sm">{{ formatPrice(p.amount) }}</p>
                  </div>
                  <div>
                    <p class="text-gray-500 text-xs mb-0.5">Date soumission</p>
                    <p class="text-gray-300 text-sm">{{ formatDate(p.created_at) }}</p>
                  </div>
                </div>
              </div>

              <!-- Actions -->
              <div class="flex lg:flex-col gap-2 lg:w-36">
                <button
                  @click="handleApprove(p)"
                  class="flex-1 lg:flex-none flex items-center justify-center gap-2 bg-brand-500/10 hover:bg-brand-500 text-brand-400 hover:text-white px-4 py-2.5 rounded-xl border border-brand-500/30 hover:border-brand-500 transition-all font-semibold text-sm"
                  :disabled="processing"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Approuver
                </button>
                <button
                  @click="handleReject(p)"
                  class="flex-1 lg:flex-none flex items-center justify-center gap-2 bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white px-4 py-2.5 rounded-xl border border-red-500/30 hover:border-red-500 transition-all font-semibold text-sm"
                  :disabled="processing"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Rejeter
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- All Payments History -->
      <div>
        <h3 class="font-display text-lg font-bold text-white mb-4">Historique complet</h3>
        <div class="card p-0 overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full">
              <thead class="bg-dark-700">
                <tr>
                  <th class="text-left px-6 py-3.5 text-gray-400 text-xs font-semibold uppercase tracking-wider">Centre</th>
                  <th class="text-left px-6 py-3.5 text-gray-400 text-xs font-semibold uppercase tracking-wider">Référence</th>
                  <th class="text-left px-6 py-3.5 text-gray-400 text-xs font-semibold uppercase tracking-wider">Montant</th>
                  <th class="text-left px-6 py-3.5 text-gray-400 text-xs font-semibold uppercase tracking-wider">Date</th>
                  <th class="text-left px-6 py-3.5 text-gray-400 text-xs font-semibold uppercase tracking-wider">Statut</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-white/5">
                <tr v-for="p in payments" :key="p.id" class="hover:bg-white/2 transition-colors">
                  <td class="px-6 py-4">
                    <div>
                      <p class="text-white font-medium text-sm">{{ getCenterName(p.center_id) }}</p>
                      <p class="text-gray-500 text-xs">{{ getCenterCity(p.center_id) }}</p>
                    </div>
                  </td>
                  <td class="px-6 py-4">
                    <span class="text-gray-300 font-mono text-sm">{{ p.transaction_ref }}</span>
                  </td>
                  <td class="px-6 py-4">
                    <span class="text-brand-400 font-semibold text-sm">{{ formatPrice(p.amount) }}</span>
                  </td>
                  <td class="px-6 py-4">
                    <span class="text-gray-500 text-sm">{{ formatDate(p.created_at) }}</span>
                  </td>
                  <td class="px-6 py-4">
                    <span :class="{
                      'badge-yellow': p.status === 'pending',
                      'badge-green': p.status === 'approved',
                      'badge-red': p.status === 'rejected',
                    }">
                      {{ statusLabel(p.status) }}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>

    <!-- Success Toast -->
    <Teleport to="body">
      <div v-if="successMessage" class="fixed bottom-6 right-6 z-50 animate-fade-in">
        <div class="bg-brand-500 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 min-w-[320px]">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span class="font-semibold">{{ successMessage }}</span>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
definePageMeta({ layout: 'admin', middleware: 'auth' })

const { getAllPayments, approvePayment, rejectPayment, getAllCenters } = useFirestore()

const loading = ref(true)
const processing = ref(false)
const payments = ref([])
const centers = ref([])
const successMessage = ref('')

const loadData = async () => {
  try {
    const [p, c] = await Promise.all([getAllPayments(), getAllCenters()])
    payments.value = p.sort((a, b) => {
      // Sort: pending first, then by date desc
      if (a.status === 'pending' && b.status !== 'pending') return -1
      if (a.status !== 'pending' && b.status === 'pending') return 1
      return (b.created_at?.seconds || 0) - (a.created_at?.seconds || 0)
    })
    centers.value = c
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
}

onMounted(loadData)

const pendingPayments = computed(() => payments.value.filter((p) => p.status === 'pending'))

const getCenterName = (centerId) => {
  const c = centers.value.find((center) => center.id === centerId)
  return c?.name || 'Centre inconnu'
}

const getCenterCity = (centerId) => {
  const c = centers.value.find((center) => center.id === centerId)
  return c?.city || ''
}

const handleApprove = async (payment) => {
  if (!confirm(`Confirmer l'approbation du paiement de ${getCenterName(payment.center_id)} ?\n\nCela déverrouillera l'accès aux leads pour ce centre.`)) return
  processing.value = true
  try {
    await approvePayment(payment.id, payment.center_id)
    showSuccess('✓ Paiement approuvé ! Accès aux leads débloqué.')
    await loadData()
  } catch (e) {
    alert('Erreur lors de l\'approbation.')
  } finally {
    processing.value = false
  }
}

const handleReject = async (payment) => {
  if (!confirm(`Confirmer le rejet du paiement de ${getCenterName(payment.center_id)} ?\n\nLe centre devra soumettre un nouveau paiement.`)) return
  processing.value = true
  try {
    await rejectPayment(payment.id)
    showSuccess('Paiement rejeté.')
    await loadData()
  } catch (e) {
    alert('Erreur lors du rejet.')
  } finally {
    processing.value = false
  }
}

const showSuccess = (msg) => {
  successMessage.value = msg
  setTimeout(() => successMessage.value = '', 4000)
}

const formatDate = (ts) => {
  if (!ts?.seconds) return '–'
  return new Date(ts.seconds * 1000).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
}

const formatPrice = (p) => `${Number(p).toLocaleString('fr-FR')} Ar`

const statusLabel = (s) => ({ pending: 'En attente', approved: 'Approuvé', rejected: 'Rejeté' }[s] || s)
</script>
