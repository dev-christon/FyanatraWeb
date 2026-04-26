<template>
  <div>
    <!-- ═══════════════════════ HERO ═══════════════════════ -->
    <section class="relative min-h-screen flex items-center overflow-hidden pt-16">
      <!-- Background -->
      <div class="absolute inset-0 bg-dark-900">
        <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-brand-500/8 rounded-full blur-3xl" />
        <div class="absolute bottom-0 right-0 w-[400px] h-[400px] bg-brand-700/10 rounded-full blur-3xl" />
        <!-- Grid -->
        <div class="absolute inset-0 opacity-[0.03]" style="background-image: linear-gradient(#22c55e 1px, transparent 1px), linear-gradient(90deg, #22c55e 1px, transparent 1px); background-size: 60px 60px;" />
      </div>

      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div class="grid lg:grid-cols-2 gap-16 items-center">
          <!-- Left -->
          <div class="text-center lg:text-left">
            <div class="inline-flex items-center gap-2 bg-brand-500/10 border border-brand-500/30 rounded-full px-4 py-1.5 mb-8 animate-fade-up">
              <span class="w-2 h-2 rounded-full bg-brand-500 animate-pulse-slow" />
              <span class="text-brand-400 text-sm font-medium">Disponible à Madagascar</span>
            </div>

            <h1 class="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-6 animate-fade-up animate-delay-100">
              Trouvez la<br />
              <span class="gradient-text">formation</span><br />
              qu'il vous faut
            </h1>

            <p class="text-gray-400 text-xl leading-relaxed mb-10 animate-fade-up animate-delay-200 max-w-xl mx-auto lg:mx-0">
              Informatique, langues, métiers… toutes les formations en un seul endroit à Madagascar.
            </p>

            <!-- CTAs -->
            <div class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-up animate-delay-300">
              <a href="/fyanatra.apk" download class="btn-primary text-base px-8 py-4 text-lg">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Télécharger l'application
              </a>
              <NuxtLink to="/inscription" class="btn-secondary text-base px-8 py-4 text-lg">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                Ajouter votre centre
              </NuxtLink>
            </div>

            <!-- Stats -->
            <div class="flex items-center gap-8 mt-12 justify-center lg:justify-start animate-fade-up animate-delay-400">
              <div>
                <p class="font-display text-3xl font-bold text-white">50+</p>
                <p class="text-gray-500 text-sm">Centres inscrits</p>
              </div>
              <div class="w-px h-10 bg-white/10" />
              <div>
                <p class="font-display text-3xl font-bold text-white">200+</p>
                <p class="text-gray-500 text-sm">Formations</p>
              </div>
              <div class="w-px h-10 bg-white/10" />
              <div>
                <p class="font-display text-3xl font-bold text-white">Gratuit</p>
                <p class="text-gray-500 text-sm">Pour les élèves</p>
              </div>
            </div>
          </div>

          <!-- Right: Phone mockup -->
          <div class="flex justify-center lg:justify-end animate-fade-up animate-delay-200">
            <div class="relative">
              <!-- Glow -->
              <div class="absolute inset-0 bg-brand-500/20 blur-3xl rounded-full scale-75" />
              <!-- Phone -->
              <div class="relative w-72 h-[580px] bg-dark-800 rounded-[3rem] border-4 border-dark-600 shadow-2xl overflow-hidden">
                <!-- Status bar -->
                <div class="h-10 bg-dark-700 flex items-center justify-between px-6">
                  <span class="text-white text-xs font-medium">9:41</span>
                  <div class="w-24 h-5 bg-dark-600 rounded-full" />
                  <div class="flex gap-1">
                    <div class="w-4 h-2.5 bg-white/40 rounded-sm" />
                    <div class="w-1.5 h-2.5 bg-brand-500 rounded-sm" />
                  </div>
                </div>

                <!-- App header -->
                <div class="bg-dark-700 px-4 py-3">
                  <div class="flex items-center gap-2 mb-3">
                    <div class="w-6 h-6 bg-brand-500 rounded-md" />
                    <span class="text-white font-bold font-display text-sm">Fyanatra</span>
                  </div>
                  <!-- Search bar -->
                  <div class="bg-dark-600 rounded-xl px-3 py-2 flex items-center gap-2">
                    <svg class="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0" />
                    </svg>
                    <span class="text-gray-500 text-xs">Rechercher une formation...</span>
                  </div>
                </div>

                <!-- Formations list -->
                <div class="p-3 space-y-2 overflow-hidden">
                  <p class="text-gray-400 text-xs font-medium px-1">Formations populaires</p>
                  <div v-for="item in mockFormations" :key="item.title" class="bg-dark-700 rounded-xl p-3 border border-white/5">
                    <div class="flex items-start justify-between mb-1">
                      <span class="text-white text-xs font-semibold">{{ item.title }}</span>
                      <span class="text-brand-400 text-xs font-bold">{{ item.price }}</span>
                    </div>
                    <p class="text-gray-500 text-xs">{{ item.center }}</p>
                    <div class="flex items-center gap-2 mt-2">
                      <span class="bg-brand-500/15 text-brand-400 text-xs px-2 py-0.5 rounded-full">{{ item.category }}</span>
                      <span class="text-gray-600 text-xs">{{ item.duration }}</span>
                    </div>
                  </div>

                  <!-- Contact button -->
                  <div class="bg-brand-500 rounded-xl p-3 flex items-center justify-center gap-2 mt-3">
                    <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    <span class="text-white text-xs font-semibold">Contacter via WhatsApp</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════════════════ HOW IT WORKS ═══════════════════════ -->
    <section id="comment-ca-marche" class="py-24 px-4">
      <div class="max-w-7xl mx-auto">
        <div class="text-center mb-16">
          <p class="text-brand-400 font-semibold text-sm uppercase tracking-widest mb-3">Simple et rapide</p>
          <h2 class="section-title mb-4">Comment ça marche ?</h2>
          <p class="section-subtitle max-w-xl mx-auto">En 3 étapes, trouvez la formation parfaite pour votre avenir.</p>
        </div>

        <div class="grid md:grid-cols-3 gap-6">
          <div v-for="(step, i) in steps" :key="i" class="card text-center group hover:border-brand-500/30 transition-all duration-300">
            <div class="w-16 h-16 rounded-2xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center mx-auto mb-6 group-hover:bg-brand-500/20 transition-colors">
              <span class="font-display text-2xl font-bold text-brand-400">{{ i + 1 }}</span>
            </div>
            <h3 class="font-display text-xl font-bold text-white mb-3">{{ step.title }}</h3>
            <p class="text-gray-400 leading-relaxed">{{ step.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════════════════ BENEFITS ═══════════════════════ -->
    <section id="avantages" class="py-24 px-4 bg-dark-800/50 border-y border-white/5">
      <div class="max-w-7xl mx-auto">
        <div class="text-center mb-16">
          <p class="text-brand-400 font-semibold text-sm uppercase tracking-widest mb-3">Pourquoi Fyanatra ?</p>
          <h2 class="section-title mb-4">Des avantages pour tous</h2>
        </div>

        <div class="grid md:grid-cols-2 gap-12 items-start">
          <!-- For students -->
          <div>
            <div class="flex items-center gap-3 mb-6">
              <div class="w-10 h-10 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center">
                <svg class="w-5 h-5 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                </svg>
              </div>
              <h3 class="font-display text-2xl font-bold text-white">Pour les élèves</h3>
            </div>
            <div class="space-y-4">
              <div v-for="b in studentBenefits" :key="b.title" class="flex items-start gap-4">
                <div class="w-8 h-8 rounded-lg bg-brand-500/10 border border-brand-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg class="w-4 h-4 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p class="text-white font-semibold mb-1">{{ b.title }}</p>
                  <p class="text-gray-400 text-sm">{{ b.desc }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- For centers -->
          <div>
            <div class="flex items-center gap-3 mb-6">
              <div class="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                <svg class="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5" />
                </svg>
              </div>
              <h3 class="font-display text-2xl font-bold text-white">Pour les centres</h3>
            </div>
            <div class="space-y-4">
              <div v-for="b in centerBenefits" :key="b.title" class="flex items-start gap-4">
                <div class="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg class="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p class="text-white font-semibold mb-1">{{ b.title }}</p>
                  <p class="text-gray-400 text-sm">{{ b.desc }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════════════════ DOWNLOAD CTA ═══════════════════════ -->
    <section id="telecharger" class="py-24 px-4">
      <div class="max-w-4xl mx-auto text-center">
        <div class="relative">
          <div class="absolute inset-0 bg-brand-500/10 rounded-3xl blur-3xl" />
          <div class="relative card border-brand-500/20 py-16 px-8">
            <div class="w-20 h-20 rounded-3xl bg-brand-500 flex items-center justify-center mx-auto mb-8">
              <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </div>
            <h2 class="section-title mb-4">Téléchargez Fyanatra maintenant</h2>
            <p class="section-subtitle mb-10 max-w-xl mx-auto">Rejoignez des milliers d'élèves malgaches qui trouvent leur formation idéale avec Fyanatra.</p>

            <div class="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <a href="/fyanatra.apk" download class="btn-primary text-lg px-10 py-4">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Télécharger l'APK
              </a>
              <a :href="whatsappLink" target="_blank" class="btn-secondary text-lg px-10 py-4">
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Recevoir le lien via WhatsApp
              </a>
            </div>

            <p class="text-gray-500 text-sm">Android 6.0+ requis · Gratuit pour les élèves</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════════════════ CENTER CTA ═══════════════════════ -->
    <section class="py-20 px-4 bg-dark-800/50 border-t border-white/5">
      <div class="max-w-4xl mx-auto text-center">
        <div class="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 rounded-full px-4 py-1.5 mb-6">
          <svg class="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16" />
          </svg>
          <span class="text-blue-400 text-sm font-medium">Pour les centres de formation</span>
        </div>
        <h2 class="section-title mb-4">Vous êtes un centre de formation ?</h2>
        <p class="section-subtitle mb-8 max-w-xl mx-auto">
          Inscrivez votre centre sur Fyanatra et recevez des élèves qualifiés directement sur votre WhatsApp.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <NuxtLink to="/inscription" class="btn-primary text-lg px-10 py-4">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
            Recevoir des élèves
          </NuxtLink>
          <NuxtLink to="/connexion" class="btn-secondary text-lg px-10 py-4">
            Déjà inscrit ? Connexion
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
definePageMeta({ layout: 'default' })

const mockFormations = [
  { title: 'Développement Web', center: 'Centre Digit Mada', price: '120 000 Ar', category: 'Informatique', duration: '3 mois' },
  { title: 'Français Intensif', center: 'Alliance Française', price: '80 000 Ar', category: 'Langues', duration: '2 mois' },
  { title: 'Comptabilité', center: 'ISCAM Formation', price: '95 000 Ar', category: 'Gestion', duration: '4 mois' },
]

const steps = [
  { title: 'Recherchez', desc: 'Cherchez une formation par catégorie, ville ou mot-clé depuis l\'application mobile.' },
  { title: 'Comparez', desc: 'Comparez les centres, les prix, les durées et les niveaux pour faire le bon choix.' },
  { title: 'Contactez', desc: 'Envoyez un message direct au centre via WhatsApp en un seul clic.' },
]

const studentBenefits = [
  { title: 'Accès centralisé', desc: 'Toutes les formations de Madagascar en un seul endroit.' },
  { title: 'Trouvez rapidement', desc: 'Filtres par ville, catégorie, prix et niveau.' },
  { title: 'Contact direct', desc: 'Contactez les centres directement par WhatsApp.' },
  { title: 'Gratuit', desc: 'L\'application est totalement gratuite pour les élèves.' },
]

const centerBenefits = [
  { title: 'Recevez des leads qualifiés', desc: 'Des élèves intéressés vous contactent directement sur WhatsApp.' },
  { title: 'Gagnez en visibilité', desc: 'Votre centre visible par tous les utilisateurs de l\'application.' },
  { title: 'Gérez facilement', desc: 'Dashboard simple pour gérer vos formations et leads.' },
  { title: 'Paiement sécurisé', desc: 'Paiement via Mvola, validé par notre équipe.' },
]

const whatsappLink = 'https://wa.me/261XXXXXXXXX?text=Bonjour%2C%20je%20voudrais%20recevoir%20le%20lien%20de%20t%C3%A9l%C3%A9chargement%20de%20Fyanatra'
</script>
