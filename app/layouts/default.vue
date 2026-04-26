<template>
  <div class="min-h-screen bg-dark-900">
    <!-- Navbar -->
    <nav class="fixed top-0 left-0 right-0 z-50 border-b border-white/5 backdrop-blur-xl bg-dark-900/80">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <!-- Logo -->
          <NuxtLink to="/" class="flex items-center gap-2">
            <div class="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center">
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <span class="font-display font-bold text-white text-xl">Fyanatra</span>
          </NuxtLink>

          <!-- Nav Links -->
          <div class="hidden md:flex items-center gap-6">
            <a href="#comment-ca-marche" class="text-gray-400 hover:text-white text-sm font-medium transition-colors">Comment ça marche</a>
            <a href="#avantages" class="text-gray-400 hover:text-white text-sm font-medium transition-colors">Avantages</a>
            <NuxtLink to="/centres" class="text-gray-400 hover:text-white text-sm font-medium transition-colors">Centres</NuxtLink>
          </div>

          <!-- CTA -->
          <div class="flex items-center gap-3">
            <NuxtLink to="/connexion" class="text-gray-400 hover:text-white text-sm font-medium transition-colors hidden sm:block">Connexion</NuxtLink>
            <a href="#telecharger" class="btn-primary text-sm py-2 px-4">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Télécharger
            </a>
          </div>
        </div>
      </div>
    </nav>

    <!-- Page Content -->
    <main>
      <slot />
    </main>

    <!-- Footer -->
    <footer class="border-t border-white/8 mt-24 py-12 px-4">
      <div class="max-w-7xl mx-auto">
        <div class="flex flex-col md:flex-row items-center justify-between gap-6">
          <div class="flex items-center gap-2">
            <div class="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center">
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <span class="font-display font-bold text-white text-xl">Fyanatra</span>
          </div>
          <p class="text-gray-500 text-sm">© 2024 Fyanatra. Tous droits réservés. Madagascar.</p>
          <div class="flex items-center gap-4">
            <NuxtLink to="/connexion" class="text-gray-500 hover:text-gray-300 text-sm transition-colors">Connexion Centre</NuxtLink>
            <NuxtLink to="/inscription" class="text-gray-500 hover:text-gray-300 text-sm transition-colors">Inscription</NuxtLink>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>
