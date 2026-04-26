<template>
  <div class="max-w-2xl">
    <!-- Status card -->
    <div v-if="hasAccess" class="card border-brand-500/30 mb-6">
      <div class="flex items-center gap-4">
        <div class="w-12 h-12 rounded-2xl bg-brand-500/20 border border-brand-500/40 flex items-center justify-center">
          <svg class="w-6 h-6 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        </div>
        <div>
          <p class="text-brand-400 font-bold text-lg">Accès actif ✓</p>
          <p class="text-gray-400 text-sm">Vous avez accès à tous vos leads. Merci pour votre confiance !</p>
        </div>
      </div>
    </div>

    <!-- Payment instructions -->
    <div class="card mb-6">
      <h3 class="font-display text-xl font-bold text-white mb-2">💳 Paiement Mvola</h3>
      <p class="text-gray-400 text-sm mb-6">Pour accéder à vos leads, effectuez un paiement via Mvola puis soumettez la référence de transaction ci-dessous.</p>

      <!-- Steps -->
      <div class="space-y-4 mb-6">
        <div class="flex items-start gap-4 p-4 bg-dark-600 rounded-xl">
          <div class="w-8 h-8 rounded-full bg-brand-500 flex items-center justify-center flex-shrink-0">
            <span class="text-white text-sm font-bold">1</span>
          </div>
          <div>
            <p class="text-white font-semibold mb-1">Envoyez le paiement</p>
            <p class="text-gray-400 text-sm">Envoyez <span class="text-brand-400 font-bold">50 000 Ar</span> au numéro Mvola :</p>
            <div class="flex items-center gap-3 mt-2">
              <span class="font-mono text-2xl font-bold text-white bg-dark-700 px-4 py-2 rounded-xl border border-white/10">034 XX XXX XX</span>
              <button @click="copyNumber" class="p-2 text-gray-400 hover:text-white hover:bg-white/8 rounded-lg transition-colors">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div class="flex items-start gap-4 p-4 bg-dark-600 rounded-xl">
          <div class="w-8 h-8 rounded-full bg-brand-500 flex items-center justify-center flex-shrink-0">
            <span class="text-white text-sm font-bold">2</span>
          </div>
          <div>
            <p class="text-white font-semibold mb-1">Notez la référence de transaction</p>
            <p class="text-gray-400 text-sm">Après le paiement, vous recevrez un SMS avec une référence de transaction (ex: TXN123456789).</p>
          </div>
        </div>

        <div class="flex items-start gap-4 p-4 bg-dark-600 rounded-xl">
          <div class="w-8 h-8 rounded-full bg-brand-500 flex items-center justify-center flex-shrink-0">
            <span class="text-white text-sm font-bold">3</span>
          </div>
          <div>
            <p class="text-white font-semibold mb-1">Soumettez le formulaire</p>
            <p class="text-gray-400 text-sm">Remplissez le formulaire ci-dessous. Notre équipe validera votre paiement sous 24h.</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Payment form -->
    <div class="card">
      <h3 class="font-display text-lg font-bold text-white mb-5">Déclarer mon paiement</h3>

      <!-- Pending payment notice -->
      <div v-if="pendingPayment" class="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 mb-5">
        <div class="flex items-center gap-3">
          <svg class="w-5 h-5 text-yellow-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <div>
            <p class="text-yellow-300 font-semibold text-sm">Paiement en cours de vérification</p>
            <p class="text-yellow-400/70 text-xs">Réf: {{ pendingPayment.transaction_ref }} · Soumis le {{ formatDate(pendingPayment.created_at) }}</p>
          </div>
        </div>
      </div>

      <form @submit.prevent="handleSubmit" class="space-y-4">
        <div>
          <label class="field-label">Référence de transaction <span class="text-red-400">*</span></label>
          <input v-model="form.transaction_ref" type="text" class="field-input font-mono" placeholder="Ex: TXN123456789" required />
          <p class="text-gray-500 text-xs mt-1">Visible dans le SMS de confirmation Mvola</p>
        </div>

        <div>
          <label class="field-label">Montant payé (Ariary) <span class="text-red-400">*</span></label>
          <input v-model="form.amount" type="number" class="field-input" placeholder="50000" required />
        </div>

        <div v-if="success" class="bg-brand-500/10 border border-brand-500/30 rounded-xl p-4">
          <p class="text-brand-400 font-semibold text-sm">✓ Paiement déclaré avec succès !</p>
          <p class="text-gray-400 text-xs mt-1">Notre équipe va vérifier votre paiement sous 24h. Vous serez notifié dès la validation.</p>
        </div>

        <div v-if="error" class="bg-red-500/10 border border-red-500/30 rounded-xl p-3">
          <p class="text-red-400 text-sm">{{ error }}</p>
        </div>

        <button type="submit" class="btn-primary w-full justify-center py-3.5 text-base" :disabled="saving">
          <svg v-if="saving" class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          {{ saving ? 'Envoi...' : 'J\'ai payé – Soumettre la référence' }}
        </button>
      </form>
    </div>

    <!-- Payment history -->
    <div v-if="payments.length > 0" class="card mt-6">
      <h3 class="font-display text-lg font-bold text-white mb-4">Historique des paiements</h3>
      <div class="space-y-3">
        <div v-for="p in payments" :key="p.id" class="flex items-center gap-4 p-3 bg-dark-600 rounded-xl">
          <div class="flex-1">
            <p class="text-white text-sm font-medium font-mono">{{ p.transaction_ref }}</p>
            <p class="text-gray-500 text-xs">{{ formatDate(p.created_at) }} · {{ formatPrice(p.amount) }}</p>
          </div>
          <span :class="{
            'badge-yellow': p.status === 'pending',
            'badge-green': p.status === 'approved',
            'badge-red': p.status === 'rejected',
          }">
            {{ statusLabel(p.status) }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ layout: 'center', middleware: 'auth' })

const { user } = useAuth()
const { getPaymentsByCenter, submitPayment, getCenterAccess } = useFirestore()

const form = reactive({ transaction_ref: '', amount: '' })
const saving = ref(false)
const success = ref(false)
const error = ref('')
const payments = ref([])
const hasAccess = ref(false)

const pendingPayment = computed(() => payments.value.find((p) => p.status === 'pending'))

onMounted(async () => {
  if (!user.value) return
  try {
    const [p, access] = await Promise.all([
      getPaymentsByCenter(user.value.uid),
      getCenterAccess(user.value.uid),
    ])
    payments.value = p
    hasAccess.value = access?.has_active_access ?? false
  } catch (e) { console.error(e) }
})

const handleSubmit = async () => {
  if (!user.value) return
  saving.value = true
  error.value = ''
  success.value = false
  try {
    await submitPayment({
      center_id: user.value.uid,
      transaction_ref: form.transaction_ref,
      amount: Number(form.amount),
    })
    payments.value = await getPaymentsByCenter(user.value.uid)
    form.transaction_ref = ''
    form.amount = ''
    success.value = true
  } catch (e) {
    error.value = 'Erreur lors de l\'envoi. Réessayez.'
  } finally {
    saving.value = false
  }
}

const copyNumber = () => {
  navigator.clipboard.writeText('034 38 342 13')
}

const formatDate = (ts) => {
  if (!ts?.seconds) return '–'
  return new Date(ts.seconds * 1000).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })
}

const formatPrice = (p) => `${Number(p).toLocaleString('fr-FR')} Ar`

const statusLabel = (s) => ({ pending: 'En attente', approved: 'Approuvé', rejected: 'Rejeté' }[s] || s)
</script>
