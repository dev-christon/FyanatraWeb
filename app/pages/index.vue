<template>
  <div>
    <section id="decouvrir" class="relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-br from-[#5f38ca] via-[#7a56d7] to-[#e55d4a]" />
      <div class="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#f1f2f6] to-transparent" />

      <div class="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-28">
        <div class="flex flex-col lg:flex-row gap-10 lg:gap-12">
          <div class="flex-1 text-white">
            <div class="flex items-center gap-3 mb-8">
              <div class="w-14 h-14 rounded-2xl bg-[#ff6a3d] flex items-center justify-center shadow-lg shadow-[#ff6a3d]/35">
                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <p class="font-display text-4xl font-bold">Fyanatra</p>
            </div>

            <h1 class="text-4xl md:text-6xl font-bold leading-tight max-w-3xl">
              Trouvez la formation ou le cours idéal pour vous
            </h1>
            <p class="mt-4 text-white/85 text-lg max-w-2xl">
              Une expérience web inspirée de votre application mobile : plus simple, plus rapide, plus claire.
            </p>

            <div class="mt-8 bg-white rounded-[1.75rem] border-2 border-[#1013231a] shadow-xl shadow-[#5f38ca]/15 px-5 py-4 flex items-center gap-3 max-w-3xl">
              <svg class="w-7 h-7 text-[#6b7280]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-4.35-4.35m1.35-5.65a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                class="w-full bg-transparent text-[#485064] font-semibold text-lg placeholder:text-[#7b8292] focus:outline-none"
                placeholder="Rechercher une formation, un centre, un métier..."
              />
            </div>

            <div class="mt-6 flex flex-wrap items-center gap-3">
              <span v-for="filter in quickFilters" :key="filter" class="rounded-full bg-white/20 border border-white/30 px-4 py-2 text-sm font-semibold backdrop-blur-sm">{{ filter }}</span>
            </div>
          </div>

          <div class="w-full lg:w-[360px] self-end">
            <div class="rounded-3xl bg-white/95 p-4 shadow-2xl">
              <p class="text-[#646b7c] text-sm font-semibold mb-3">Aperçu mobile</p>
              <img :src="mobilePreview" alt="Interface mobile Fyanatra" class="w-full rounded-2xl border border-[#e6e7ef]" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="categories" class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-14 relative z-10">
      <div class="rounded-[2rem] bg-[#eceef4] p-5 md:p-7 border border-[#dbddea]">
        <div class="flex flex-wrap gap-3 mb-8">
          <button
            v-for="category in categories"
            :key="category"
            class="rounded-full px-5 py-3 font-semibold text-lg transition-colors"
            :class="category === 'Toutes' ? 'bg-[#5f38ca] text-white' : 'bg-white text-[#646b7c] border border-[#d9dbe7] hover:border-[#b4b8ca]'"
          >
            {{ category }}
          </button>
        </div>

        <p class="text-2xl font-bold text-[#5a6072] mb-6">{{ formations.length }} formations disponibles</p>

        <div class="space-y-4">
          <article
            v-for="formation in formations"
            :key="formation.title"
            class="bg-white border border-[#d8dbe7] rounded-3xl p-4 md:p-6 flex flex-col md:flex-row md:items-center gap-4"
          >
            <div class="flex-1 min-w-0">
              <div class="flex flex-wrap items-center gap-2 md:gap-3 mb-3">
                <span class="rounded-full bg-[#ffe9e2] px-4 py-1.5 text-[#ff5f2b] font-semibold text-base">{{ formation.category }}</span>
                <span class="text-[#232535] font-semibold text-2xl leading-none">•</span>
                <span class="text-[#2d3243] font-semibold text-2xl">{{ formation.location }}</span>
              </div>

              <h3 class="text-2xl md:text-4xl font-bold text-[#1f2230] leading-tight mb-2">{{ formation.title }}</h3>

              <div class="flex flex-wrap items-center gap-x-5 gap-y-2 text-[#6b7280] text-xl font-semibold">
                <span>{{ formation.duration }}</span>
                <span>{{ formation.level }}</span>
                <span v-if="formation.price" class="text-[#5f38ca]">{{ formation.price }}</span>
              </div>
            </div>

            <div class="w-full md:w-44 h-40 rounded-2xl bg-gradient-to-br from-[#f2f3f7] via-[#d6d8e0] to-[#9aa0b0] border border-[#d3d6e3]" />
          </article>
        </div>
      </div>
    </section>

    <section id="telecharger" class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div class="rounded-3xl bg-white border border-[#d9dbe8] p-8 md:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div>
          <p class="text-[#5f38ca] uppercase font-bold tracking-wider text-sm mb-2">Fyanatra App</p>
          <h2 class="text-3xl md:text-4xl font-bold text-[#1f2230] mb-3">Continuez sur mobile</h2>
          <p class="text-[#666f81] text-lg max-w-2xl">Retrouvez la même interface sur Android et contactez directement les centres depuis WhatsApp.</p>
        </div>
        <div class="flex flex-wrap gap-3">
          <a href="/fyanatra.apk" download class="inline-flex items-center rounded-xl bg-[#5f38ca] px-6 py-3 font-semibold text-white hover:bg-[#4b2db5] transition-colors">Télécharger l'APK</a>
          <a :href="whatsappLink" target="_blank" class="inline-flex items-center rounded-xl bg-[#ff6a3d] px-6 py-3 font-semibold text-white hover:bg-[#ec5830] transition-colors">Contact WhatsApp</a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import mobilePreview from '~/assets/images/Screenshot_20260426-165031.png'

definePageMeta({ layout: 'default' })

const quickFilters = ['Toutes', 'Business', 'Commerciale', 'Comptabilité']

const categories = ['Toutes', 'Business', 'Commerciale', 'Comptabilité', 'Data Science']

const formations = [
  { title: 'SAGE PAIE ET RH - NIVEAU III', category: 'Gestion', location: 'Antananarivo', duration: '5 jours', level: 'Niveau III', price: '' },
  { title: 'Excel Fondamentaux & Analyse des Données', category: 'Data Science', location: 'Antananarivo', duration: '21 heures', level: 'Niveau I', price: '400 000 Ar' },
  { title: 'SAGE PAIE ET RH - NIVEAU II', category: 'Comptabilité', location: 'Antananarivo', duration: '5 jours', level: 'Niveau II', price: '' },
]

const whatsappLink = 'https://wa.me/261XXXXXXXXX?text=Bonjour%2C%20je%20veux%20la%20version%20mobile%20de%20Fyanatra'
</script>
