<template>
  <div class="min-h-screen bg-[#f1f2f6] text-[#1f2230]">
    <nav class="sticky top-0 z-50 border-b border-[#d8d9e4] bg-white/90 backdrop-blur">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="h-16 flex items-center justify-between gap-4">
          <NuxtLink to="/" class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-2xl bg-[#ff6a3d] flex items-center justify-center shadow-md shadow-[#ff6a3d]/30">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <span class="font-display text-2xl font-bold text-[#5f38ca]">Fyanatra</span>
          </NuxtLink>

          <div class="hidden md:flex items-center gap-6 text-sm font-semibold text-[#646b7c]">
            <a href="#decouvrir" class="hover:text-[#5f38ca] transition-colors">Découvrir</a>
            <a href="#categories" class="hover:text-[#5f38ca] transition-colors">Catégories</a>
            <a href="#telecharger" class="hover:text-[#5f38ca] transition-colors">Télécharger</a>
          </div>

          <div class="flex items-center gap-2 sm:gap-3">
            <NuxtLink to="/connexion" class="hidden sm:inline-flex text-sm font-semibold text-[#646b7c] hover:text-[#5f38ca] transition-colors">Connexion</NuxtLink>
            <a href="#telecharger" class="inline-flex items-center gap-2 rounded-xl bg-[#5f38ca] px-4 py-2 text-sm font-semibold text-white hover:bg-[#4b2db5] transition-colors">
              Installer
            </a>
          </div>
        </div>
      </div>
    </nav>

    <main>
      <slot />
    </main>

    <footer class="mt-20 border-t border-[#d8d9e4] bg-white py-10 px-4">
      <div class="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[#6f7484]">
        <p>© 2026 Fyanatra · Formations à Madagascar.</p>
        <div class="flex items-center gap-5">
          <NuxtLink to="/inscription" class="hover:text-[#5f38ca]">Espace Centre</NuxtLink>
          <a href="https://wa.me/261XXXXXXXXX" target="_blank" class="hover:text-[#5f38ca]">WhatsApp</a>
        </div>
      </div>
    </footer>
  </div>
</template>
