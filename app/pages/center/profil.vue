<template>
  <div class="max-w-2xl">
    <div v-if="loading" class="flex items-center justify-center py-24">
      <svg class="w-8 h-8 animate-spin text-brand-500" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
      </svg>
    </div>

    <div v-else>
      <div class="card mb-6">
        <div class="flex items-center gap-4 mb-6 pb-6 border-b border-white/8">
          <div class="w-16 h-16 rounded-2xl bg-brand-500/20 border border-brand-500/40 flex items-center justify-center">
            <span class="font-display text-2xl font-bold text-brand-400">{{ initials }}</span>
          </div>
          <div>
            <h2 class="font-display text-xl font-bold text-white">{{ form.name || 'Mon Centre' }}</h2>
            <p class="text-gray-400 text-sm">{{ form.city }}</p>
          </div>
        </div>

        <form @submit.prevent="handleSave" class="space-y-5">
          <div>
            <label class="field-label">Nom du centre</label>
            <input v-model="form.name" type="text" class="field-input" placeholder="Nom de votre centre" />
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="field-label">Ville</label>
              <select v-model="form.city" class="field-select">
                <option value="">Sélectionner</option>
                <option v-for="c in cities" :key="c">{{ c }}</option>
              </select>
            </div>
            <div>
              <label class="field-label">Téléphone</label>
              <input v-model="form.phone" type="tel" class="field-input" placeholder="034 XX XXX XX" />
            </div>
          </div>

          <div>
            <label class="field-label">Numéro WhatsApp</label>
            <input v-model="form.whatsapp" type="tel" class="field-input" placeholder="034 XX XXX XX" />
          </div>

          <div>
            <label class="field-label">Description</label>
            <textarea v-model="form.description" class="field-textarea" rows="4" placeholder="Décrivez votre centre..." />
          </div>

          <div v-if="success" class="bg-brand-500/10 border border-brand-500/30 rounded-xl p-3">
            <p class="text-brand-400 text-sm">✓ Profil mis à jour avec succès</p>
          </div>

          <div v-if="error" class="bg-red-500/10 border border-red-500/30 rounded-xl p-3">
            <p class="text-red-400 text-sm">{{ error }}</p>
          </div>

          <div class="flex justify-end">
            <button type="submit" class="btn-primary" :disabled="saving">
              <svg v-if="saving" class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              {{ saving ? 'Enregistrement...' : 'Enregistrer les modifications' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ layout: 'center', middleware: 'auth' })

const { user, userProfile } = useAuth()
const { updateCenter } = useFirestore()

const cities = ['Antananarivo', 'Toamasina', 'Antsirabe', 'Fianarantsoa', 'Mahajanga', 'Toliara', 'Antsiranana']
const loading = ref(false)
const saving = ref(false)
const success = ref(false)
const error = ref('')

const form = reactive({
  name: '', city: '', phone: '', whatsapp: '', description: '',
})

onMounted(() => {
  if (userProfile.value) {
    Object.assign(form, {
      name: userProfile.value.name || '',
      city: userProfile.value.city || '',
      phone: userProfile.value.phone || '',
      whatsapp: userProfile.value.whatsapp || '',
      description: userProfile.value.description || '',
    })
  }
})

const initials = computed(() => {
  return (form.name || 'C').split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()
})

const handleSave = async () => {
  if (!user.value) return
  saving.value = true
  error.value = ''
  success.value = false
  try {
    await updateCenter(user.value.uid, { ...form })
    success.value = true
    setTimeout(() => success.value = false, 3000)
  } catch (e) {
    error.value = 'Erreur lors de la sauvegarde.'
  } finally {
    saving.value = false
  }
}
</script>
