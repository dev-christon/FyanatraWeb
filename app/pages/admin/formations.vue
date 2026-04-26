<template>
  <div>
    <div class="mb-6">
      <h2 class="font-display text-xl font-bold text-white">Toutes les formations</h2>
      <p class="text-gray-400 text-sm mt-0.5">{{ formations.length }} formation(s) publiée(s)</p>
    </div>

    <div v-if="loading" class="flex justify-center py-20">
      <svg class="w-8 h-8 animate-spin text-brand-500" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
      </svg>
    </div>

    <div v-else-if="formations.length === 0" class="card text-center py-16">
      <div class="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-4">
        <svg class="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13" />
        </svg>
      </div>
      <h3 class="font-display text-lg font-bold text-white mb-2">Aucune formation</h3>
      <p class="text-gray-400 text-sm">Les formations publiées par les centres apparaîtront ici.</p>
    </div>

    <div v-else class="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
      <div v-for="f in formations" :key="f.id" class="card hover:border-white/20 transition-all duration-200">
        <div class="flex items-start justify-between mb-3">
          <div class="flex items-center gap-2">
            <span class="badge-green text-xs">{{ f.category }}</span>
            <span class="badge-gray text-xs">{{ f.level }}</span>
          </div>
        </div>

        <h3 class="font-display text-lg font-bold text-white mb-1">{{ f.title }}</h3>
        <p class="text-gray-400 text-sm line-clamp-2 mb-4">{{ f.description }}</p>

        <div class="pt-3 border-t border-white/8">
          <div class="flex items-center justify-between text-sm mb-2">
            <span class="text-gray-500">Centre:</span>
            <span class="text-white font-medium">{{ getCenterName(f.center_id) }}</span>
          </div>
          <div class="flex items-center justify-between text-sm mb-2">
            <span class="text-gray-500">Prix:</span>
            <span class="text-brand-400 font-semibold">{{ formatPrice(f.price) }}</span>
          </div>
          <div class="flex items-center justify-between text-sm">
            <span class="text-gray-500">Durée:</span>
            <span class="text-white">{{ f.duration }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ layout: 'admin', middleware: 'auth' })

const { getAllFormations, getAllCenters } = useFirestore()

const loading = ref(true)
const formations = ref([])
const centers = ref([])

onMounted(async () => {
  try {
    const [f, c] = await Promise.all([getAllFormations(), getAllCenters()])
    formations.value = f
    centers.value = c
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
})

const getCenterName = (centerId) => {
  const center = centers.value.find((c) => c.id === centerId)
  return center?.name || 'Centre inconnu'
}

const formatPrice = (price) => price ? `${Number(price).toLocaleString('fr-FR')} Ar` : '-'
</script>
