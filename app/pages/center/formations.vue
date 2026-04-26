<template>
  <div>
    <!-- Header -->
    <div class="flex items-center justify-between mb-6">
      <div>
        <h2 class="font-display text-xl font-bold text-white">Mes formations</h2>
        <p class="text-gray-400 text-sm mt-0.5">{{ formations.length }} formation(s) publiée(s)</p>
      </div>
      <button @click="openModal()" class="btn-primary">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
        Ajouter une formation
      </button>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="flex justify-center py-20">
      <svg class="w-8 h-8 animate-spin text-brand-500" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
      </svg>
    </div>

    <!-- Empty -->
    <div v-else-if="formations.length === 0" class="card text-center py-16">
      <div class="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-4">
        <svg class="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253" />
        </svg>
      </div>
      <h3 class="font-display text-lg font-bold text-white mb-2">Aucune formation</h3>
      <p class="text-gray-400 text-sm mb-6">Ajoutez votre première formation pour apparaître dans l'application.</p>
      <button @click="openModal()" class="btn-primary mx-auto">Ajouter une formation</button>
    </div>

    <!-- Formations grid -->
    <div v-else class="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
      <div v-for="f in formations" :key="f.id" class="card hover:border-white/20 transition-all duration-200">
        <div class="flex items-start justify-between mb-3">
          <span class="badge-green text-xs">{{ f.category }}</span>
          <div class="flex items-center gap-1">
            <button @click="openModal(f)" class="p-1.5 text-gray-500 hover:text-white hover:bg-white/8 rounded-lg transition-colors">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>
            <button @click="confirmDelete(f)" class="p-1.5 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>

        <h3 class="font-display text-lg font-bold text-white mb-1">{{ f.title }}</h3>
        <p class="text-gray-400 text-sm line-clamp-2 mb-4">{{ f.description }}</p>

        <div class="grid grid-cols-3 gap-2 text-center">
          <div class="bg-dark-600 rounded-lg py-2">
            <p class="text-brand-400 font-bold text-sm">{{ formatPrice(f.price) }}</p>
            <p class="text-gray-500 text-xs">Prix</p>
          </div>
          <div class="bg-dark-600 rounded-lg py-2">
            <p class="text-white font-semibold text-sm">{{ f.duration }}</p>
            <p class="text-gray-500 text-xs">Durée</p>
          </div>
          <div class="bg-dark-600 rounded-lg py-2">
            <p class="text-white font-semibold text-sm">{{ f.level }}</p>
            <p class="text-gray-500 text-xs">Niveau</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal -->
    <Teleport to="body">
      <div v-if="showModal" class="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-dark-800 border border-white/10 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
          <div class="flex items-center justify-between p-6 border-b border-white/8">
            <h3 class="font-display text-xl font-bold text-white">
              {{ editingFormation ? 'Modifier la formation' : 'Nouvelle formation' }}
            </h3>
            <button @click="closeModal" class="p-2 text-gray-400 hover:text-white hover:bg-white/8 rounded-lg transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <form @submit.prevent="handleSave" class="p-6 space-y-4">
            <div>
              <label class="field-label">Titre <span class="text-red-400">*</span></label>
              <input v-model="modalForm.title" type="text" class="field-input" placeholder="Ex: Développement Web" required />
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="field-label">Catégorie</label>
                <select v-model="modalForm.category" class="field-select">
                  <option v-for="c in categories" :key="c">{{ c }}</option>
                </select>
              </div>
              <div>
                <label class="field-label">Niveau</label>
                <select v-model="modalForm.level" class="field-select">
                  <option v-for="l in levels" :key="l">{{ l }}</option>
                </select>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="field-label">Prix (Ariary)</label>
                <input v-model="modalForm.price" type="number" class="field-input" placeholder="120000" />
              </div>
              <div>
                <label class="field-label">Durée</label>
                <input v-model="modalForm.duration" type="text" class="field-input" placeholder="Ex: 3 mois" />
              </div>
            </div>

            <div>
              <label class="field-label">Description</label>
              <textarea v-model="modalForm.description" class="field-textarea" rows="3" placeholder="Décrivez cette formation..." />
            </div>

            <div class="flex gap-3 pt-2">
              <button type="button" @click="closeModal" class="btn-secondary flex-1 justify-center">Annuler</button>
              <button type="submit" class="btn-primary flex-1 justify-center" :disabled="saving">
                {{ saving ? 'Enregistrement...' : (editingFormation ? 'Modifier' : 'Créer') }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Teleport>

    <!-- Delete Confirm -->
    <Teleport to="body">
      <div v-if="deleteTarget" class="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-dark-800 border border-white/10 rounded-2xl w-full max-w-sm p-6">
          <h3 class="font-display text-lg font-bold text-white mb-2">Supprimer la formation ?</h3>
          <p class="text-gray-400 text-sm mb-6">Cette action est irréversible. La formation "{{ deleteTarget.title }}" sera définitivement supprimée.</p>
          <div class="flex gap-3">
            <button @click="deleteTarget = null" class="btn-secondary flex-1 justify-center">Annuler</button>
            <button @click="handleDelete" class="flex-1 bg-red-500 hover:bg-red-400 text-white font-semibold px-4 py-2.5 rounded-xl transition-colors">Supprimer</button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
definePageMeta({ layout: 'center', middleware: 'auth' })

const { user } = useAuth()
const { getFormationsByCenter, addFormation, updateFormation, deleteFormation } = useFirestore()

const categories = ['Informatique', 'Langues', 'Gestion', 'Comptabilité', 'Marketing', 'Design', 'Métiers', 'Autre']
const levels = ['Débutant', 'Intermédiaire', 'Avancé', 'Tous niveaux']

const loading = ref(true)
const saving = ref(false)
const formations = ref([])
const showModal = ref(false)
const editingFormation = ref<any>(null)
const deleteTarget = ref<any>(null)

const defaultForm = () => ({ title: '', category: 'Informatique', level: 'Tous niveaux', price: '', duration: '', description: '' })
const modalForm = reactive(defaultForm())

const loadFormations = async () => {
  if (!user.value) return
  try {
    formations.value = await getFormationsByCenter(user.value.uid)
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
}

onMounted(loadFormations)

const openModal = (formation = null) => {
  if (formation) {
    editingFormation.value = formation
    Object.assign(modalForm, { ...formation })
  } else {
    editingFormation.value = null
    Object.assign(modalForm, defaultForm())
  }
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  editingFormation.value = null
}

const handleSave = async () => {
  if (!user.value) return
  saving.value = true
  try {
    if (editingFormation.value) {
      await updateFormation(editingFormation.value.id, { ...modalForm })
    } else {
      await addFormation({ ...modalForm, center_id: user.value.uid })
    }
    await loadFormations()
    closeModal()
  } catch (e) {
    console.error(e)
  } finally {
    saving.value = false
  }
}

const confirmDelete = (f) => { deleteTarget.value = f }

const handleDelete = async () => {
  if (!deleteTarget.value) return
  await deleteFormation(deleteTarget.value.id)
  deleteTarget.value = null
  await loadFormations()
}

const formatPrice = (price) => price ? `${Number(price).toLocaleString('fr-FR')} Ar` : '-'
</script>
