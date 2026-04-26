# Fyanatra - Plateforme SaaS de Formations à Madagascar

Plateforme web complète pour connecter les centres de formation avec les élèves à Madagascar.

## 🎯 Fonctionnalités principales

### 1. Landing Page (Public)
- **Objectif principal** : Maximiser les téléchargements de l'application mobile
- Hero section avec CTA principal "Télécharger l'application"
- Section "Comment ça marche"
- Avantages pour élèves et centres
- CTA secondaire pour inscription des centres

### 2. Espace Centre de Formation
- **Profil** : Gestion des informations du centre
- **Formations** : Créer, modifier, supprimer des formations
- **Leads** : Visualisation des leads (verrouillés avant paiement)
- **Paiement Mvola** : Système de paiement manuel avec validation admin

### 3. Espace Administrateur
- **Vue d'ensemble** : Statistiques globales
- **Centres** : Activation/désactivation des comptes
- **Formations** : Modération de toutes les formations
- **Leads** : Vue globale de tous les leads
- **Validation paiements** : Approuver/rejeter les paiements Mvola (débloque l'accès aux leads)

## 🛠️ Stack Technique

- **Frontend** : Nuxt 3 + Vue 3
- **Styling** : Tailwind CSS
- **Backend** : Firebase (Authentication + Firestore)
- **Fonts** : Plus Jakarta Sans, Syne

## 📦 Installation

### Prérequis
- Node.js 18+ 
- npm ou yarn
- Compte Firebase

### Étapes

1. **Cloner et installer les dépendances**
```bash
cd fyanatra
npm install
```

2. **Configuration Firebase**

Créez un projet Firebase sur [console.firebase.google.com](https://console.firebase.google.com)

Activez :
- Authentication (Email/Password)
- Firestore Database

Créez un fichier `.env` à la racine :

```env
FIREBASE_API_KEY=votre_api_key
FIREBASE_AUTH_DOMAIN=votre_projet.firebaseapp.com
FIREBASE_PROJECT_ID=votre_projet_id
FIREBASE_STORAGE_BUCKET=votre_projet.appspot.com
FIREBASE_MESSAGING_SENDER_ID=123456789
FIREBASE_APP_ID=votre_app_id
```

3. **Créer le compte administrateur**

Dans Firebase Console > Authentication, créez manuellement un utilisateur avec :
- Email : `admin@fyanatra.mg`
- Mot de passe : votre_mot_de_passe_admin

⚠️ **Important** : L'email admin est hardcodé dans `composables/useAuth.ts` (ligne 13). Modifiez si nécessaire.

4. **Règles de sécurité Firestore**

Dans Firebase Console > Firestore Database > Règles, collez :

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Centers collection
    match /centers/{centerId} {
      allow read: if true; // Public read for app
      allow create: if request.auth != null;
      allow update: if request.auth != null && 
        (request.auth.uid == centerId || request.auth.token.email == 'admin@fyanatra.mg');
    }
    
    // Formations collection
    match /formations/{formationId} {
      allow read: if true; // Public read for app
      allow create, update, delete: if request.auth != null;
    }
    
    // Leads collection
    match /leads/{leadId} {
      allow read: if request.auth != null;
      allow create: if true; // From mobile app
      allow update, delete: if request.auth.token.email == 'admin@fyanatra.mg';
    }
    
    // Lead payments
    match /lead_payments/{paymentId} {
      allow read, create: if request.auth != null;
      allow update: if request.auth.token.email == 'admin@fyanatra.mg';
    }
    
    // Center access
    match /center_access/{centerId} {
      allow read: if request.auth != null;
      allow write: if request.auth.token.email == 'admin@fyanatra.mg';
    }
  }
}
```

5. **Lancer le projet**

```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000)

## 🚀 Déploiement

### Build production
```bash
npm run build
```

### Preview build
```bash
npm run preview
```

### Déployer sur Vercel/Netlify
Le projet est prêt pour le déploiement. Configurez les variables d'environnement Firebase sur votre plateforme de déploiement.

## 📊 Structure Firestore

### Collections

**centers**
```javascript
{
  name: string,
  city: string,
  phone: string,
  whatsapp: string,
  description: string,
  email: string,
  is_active: boolean,
  created_at: timestamp
}
```

**formations**
```javascript
{
  title: string,
  category: string, // Informatique, Langues, etc.
  price: number,
  duration: string, // "3 mois"
  level: string, // Débutant, Intermédiaire, Avancé
  description: string,
  center_id: string,
  created_at: timestamp
}
```

**leads**
```javascript
{
  formation_id: string,
  name: string,
  phone: string,
  message: string,
  created_at: timestamp
}
```

**lead_payments**
```javascript
{
  center_id: string,
  amount: number,
  transaction_ref: string,
  status: string, // "pending" | "approved" | "rejected"
  created_at: timestamp
}
```

**center_access**
```javascript
{
  center_id: string,
  has_active_access: boolean,
  updated_at: timestamp
}
```

## 🔐 Comptes de test

### Admin
- Email : `admin@fyanatra.mg`
- Mot de passe : (celui que vous avez créé)

### Centre (à créer via /inscription)
- Créez un compte centre depuis la page d'inscription

## 📱 Flux utilisateur

### Pour les centres
1. Inscription sur `/inscription`
2. Connexion sur `/connexion`
3. Ajout de formations
4. Paiement Mvola (50 000 Ar) via `/centre/paiement`
5. Attente validation admin
6. Accès aux leads débloqué
7. Contact des élèves via WhatsApp

### Pour l'admin
1. Connexion avec `admin@fyanatra.mg`
2. Gestion des centres (activer/désactiver)
3. Modération des formations
4. **Validation des paiements** → débloque l'accès aux leads
5. Vue globale des statistiques

## 🎨 Personnalisation

### Couleurs principales
- Brand (vert) : `#22c55e`
- Dark : `#0a0f0d`

Modifiez dans `tailwind.config.js` et `assets/css/main.css`

### Numéro Mvola
Changez le numéro dans `/pages/centre/paiement.vue` (ligne ~50)

### Email admin
Changez dans `composables/useAuth.ts` (ligne 13)

## ⚠️ Important

- Le système de paiement est **manuel** (validation admin requise)
- Les leads sont **verrouillés** jusqu'à validation du paiement
- L'application mobile n'est pas incluse (cette plateforme est pour la gestion web)

## 📝 Notes de développement

### Middleware
- `auth.ts` : Protection des routes centre et admin

### Layouts
- `default.vue` : Pages publiques
- `center.vue` : Espace centre
- `admin.vue` : Espace admin

### Composables
- `useAuth()` : Gestion authentification
- `useFirestore()` : Opérations CRUD Firestore

## 🤝 Support

Pour toute question ou problème :
1. Vérifiez la configuration Firebase
2. Consultez les règles de sécurité Firestore
3. Vérifiez les variables d'environnement

## 📄 Licence

Projet privé - Tous droits réservés
