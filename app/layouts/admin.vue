<template>
  <div class="min-h-screen bg-dark-900 flex">
    <!-- Sidebar -->
    <aside
      class="fixed inset-y-0 left-0 z-50 w-64 bg-dark-800 border-r border-white/8 flex flex-col transition-transform duration-300"
      :class="sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'"
    >
      <!-- Logo -->
      <div class="h-16 flex items-center justify-between px-6 border-b border-white/8">
        <NuxtLink to="/" class="flex items-center gap-2">
          <div class="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center">
            <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <span class="font-display font-bold text-white">Fyanatra</span>
        </NuxtLink>
        <span class="badge-yellow text-xs">Admin</span>
      </div>

      <!-- Nav -->
      <nav class="flex-1 p-4 space-y-1">
        <NuxtLink to="/admin/tableau-de-bord" class="sidebar-link" activeClass="active" exact>
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          Vue d'ensemble
        </NuxtLink>

        <NuxtLink to="/admin/centres" class="sidebar-link" activeClass="active">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
          Centres
        </NuxtLink>

        <NuxtLink to="/admin/formations" class="sidebar-link" activeClass="active">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
          Formations
        </NuxtLink>

        <NuxtLink to="/admin/leads" class="sidebar-link" activeClass="active">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          Tous les leads
        </NuxtLink>

        <div class="pt-2 mt-2 border-t border-white/8">
          <NuxtLink to="/admin/paiements" class="sidebar-link" activeClass="active">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Valider paiements</span>
            <span v-if="pendingCount > 0" class="ml-auto badge-yellow text-xs">{{ pendingCount }}</span>
          </NuxtLink>
        </div>
      </nav>

      <!-- User -->
      <div class="p-4 border-t border-white/8">
        <div class="flex items-center gap-3 mb-3">
          <div class="w-9 h-9 rounded-full bg-yellow-500/20 border border-yellow-500/40 flex items-center justify-center">
            <svg class="w-4 h-4 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <div>
            <p class="text-white text-sm font-medium">Administrateur</p>
            <p class="text-gray-500 text-xs">Super Admin</p>
          </div>
        </div>
        <button @click="handleSignOut" class="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all text-sm">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Déconnexion
        </button>
      </div>
    </aside>

    <!-- Overlay -->
    <div v-if="sidebarOpen" @click="sidebarOpen = false" class="fixed inset-0 bg-black/60 z-40 md:hidden" />

    <!-- Main -->
    <div class="flex-1 md:ml-64 flex flex-col min-h-screen">
      <header class="h-16 bg-dark-800/50 border-b border-white/8 flex items-center px-4 sm:px-6 gap-4 sticky top-0 z-30 backdrop-blur-xl">
        <button @click="sidebarOpen = !sidebarOpen" class="md:hidden p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/8 transition-colors">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <h1 class="text-white font-semibold flex-1">{{ pageTitle }}</h1>
        <span class="badge-yellow">Panel Admin</span>
      </header>

      <main class="flex-1 p-4 sm:p-6">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ middleware: 'auth' })

const { signOut } = useAuth()
const { getAllPayments } = useFirestore()
const sidebarOpen = ref(false)
const route = useRoute()
const pendingCount = ref(0)

const pageTitle = computed(() => {
  const titles: Record<string, string> = {
    '/admin/tableau-de-bord': 'Vue d\'ensemble',
    '/admin/centres': 'Gestion des centres',
    '/admin/formations': 'Gestion des formations',
    '/admin/leads': 'Tous les leads',
    '/admin/paiements': 'Validation des paiements',
  }
  return titles[route.path] || 'Administration'
})

onMounted(async () => {
  try {
    const payments = await getAllPayments()
    pendingCount.value = payments.filter((p: any) => p.status === 'pending').length
  } catch (e) {}
})

const handleSignOut = async () => {
  await signOut()
}
</script>
