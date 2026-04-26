import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  type User,
  type Auth
} from 'firebase/auth'
import { doc, getDoc, setDoc, serverTimestamp, type Firestore } from 'firebase/firestore'
import {  navigateTo, useNuxtApp, useState } from 'nuxt/app'

export const useAuth = () => {
  const { $auth, $db } = useNuxtApp() as { $auth: Auth; $db: Firestore };
  const user = useState<User | null>('auth_user', () => null)
  const userRole = useState<string | null>('auth_role', () => null)
  const userProfile = useState<any>('auth_profile', () => null)
  const loading = useState<boolean>('auth_loading', () => true)

  // Admin email (configure as needed)
  const ADMIN_EMAIL = 'admin@fyanatra.mg'

  const initAuth = () => {
    onAuthStateChanged($auth, async (firebaseUser) => {
      user.value = firebaseUser
      if (firebaseUser) {
        if (firebaseUser.email === ADMIN_EMAIL) {
          userRole.value = 'admin'
          userProfile.value = { email: firebaseUser.email, name: 'Administrateur' }
        } else {
          userRole.value = 'center'
          try {
            const centerDoc = await getDoc(doc($db, 'centers', firebaseUser.uid))
            if (centerDoc.exists()) {
              userProfile.value = { id: centerDoc.id, ...centerDoc.data() }
            }
          } catch (e) {
            console.error('Profile fetch error:', e)
          }
        }
      } else {
        userRole.value = null
        userProfile.value = null
      }
      loading.value = false
    })
  }

  const signIn = async (email: string, password: string) => {
    const cred = await signInWithEmailAndPassword($auth, email, password)
    return cred
  }

  const signUp = async (email: string, password: string, centerData: any) => {
    const cred = await createUserWithEmailAndPassword($auth, email, password)
    await setDoc(doc($db, 'centers', cred.user.uid), {
      ...centerData,
      email,
      is_active: true,
      created_at: serverTimestamp(),
    })
    return cred
  }

  const signOut = async () => {
    await firebaseSignOut($auth)
    await navigateTo('/')
  }

  return {
    user,
    userRole,
    userProfile,
    loading,
    initAuth,
    signIn,
    signUp,
    signOut,
  }
}
