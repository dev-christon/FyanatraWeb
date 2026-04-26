import { initializeApp, getApps, type FirebaseApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { defineNuxtPlugin, useRuntimeConfig } from 'nuxt/app'

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()
    /*apiKey: (String)(config.public.firebaseApiKey),
    authDomain: (String)(config.public.firebaseAuthDomain),
    projectId: (String)(config.public.firebaseProjectId),
    storageBucket: (String)(config.public.firebaseStorageBucket),
    messagingSenderId: (String)(config.public.firebaseMessagingSenderId),
    appId: (String)(config.public.firebaseAppId)*/
  const firebaseConfig = {
    apiKey: "AIzaSyBUKUaQfcYL8tpeB2o4OHEL060z8dNK6Z4",
    authDomain: "fyanatra-ed80b.firebaseapp.com",
    projectId: "fyanatra-ed80b",
    storageBucket: "fyanatra-ed80b.firebasestorage.app",
    messagingSenderId: "105147282050",
    appId: "1:105147282050:web:4e14b7bde135c2b87f7a9b",
    measurementId: "G-7WRHHTRK0M"
  }

  const apps = getApps()
  const app: FirebaseApp = apps.length === 0 
    ? initializeApp(firebaseConfig, "Fyanatra") 
    : apps[0]!
  const auth = getAuth(app)
  const db = getFirestore(app)

  return {
    provide: {
      firebase: app,
      auth,
      db,
    }
  }
})
