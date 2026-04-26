export default defineNuxtRouteMiddleware(async (to) => {
  // Only run on client
  if (import.meta.server) return

  const { user, userRole, loading } = useAuth()

  // Wait for auth to initialize
  let waited = 0
  while (loading.value && waited < 3000) {
    await new Promise(r => setTimeout(r, 100))
    waited += 100
  }

  const isAuthenticated = !!user.value
  const role = userRole.value

  // Admin routes
  if (to.path.startsWith('/admin')) {
    if (!isAuthenticated) return navigateTo('/connexion')
    if (role !== 'admin') return navigateTo('/centre/tableau-de-bord')
  }

  // Center routes
  if (to.path.startsWith('/centre')) {
    if (!isAuthenticated) return navigateTo('/connexion')
    if (role !== 'center') return navigateTo('/admin/tableau-de-bord')
  }
})
