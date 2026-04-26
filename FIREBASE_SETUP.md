# Guide de Configuration Firebase pour Fyanatra

## 📋 Étapes de configuration

### 1. Créer un projet Firebase

1. Allez sur [Firebase Console](https://console.firebase.google.com)
2. Cliquez sur "Ajouter un projet"
3. Nom du projet : `Fyanatra` (ou votre choix)
4. Suivez les étapes (désactivez Google Analytics si non nécessaire)

### 2. Activer Authentication

1. Dans la console Firebase, allez dans **Authentication**
2. Cliquez sur "Commencer"
3. Allez dans l'onglet **Sign-in method**
4. Activez **E-mail/Mot de passe**
5. Cliquez sur "Enregistrer"

### 3. Créer le compte administrateur

1. Restez dans **Authentication**
2. Allez dans l'onglet **Users**
3. Cliquez sur "Ajouter un utilisateur"
4. Email : `admin@fyanatra.mg`
5. Mot de passe : Choisissez un mot de passe sécurisé
6. Cliquez sur "Ajouter un utilisateur"

⚠️ **Important** : Notez bien ce mot de passe, vous en aurez besoin pour vous connecter !

### 4. Créer la base de données Firestore

1. Dans le menu, allez dans **Firestore Database**
2. Cliquez sur "Créer une base de données"
3. Choisissez "Démarrer en mode production"
4. Sélectionnez une région (choisissez la plus proche de Madagascar, par ex. `europe-west`)
5. Cliquez sur "Activer"

### 5. Configurer les règles de sécurité Firestore

1. Dans Firestore Database, allez dans l'onglet **Règles**
2. Copiez tout le contenu du fichier `firestore.rules` de ce projet
3. Collez-le dans l'éditeur de règles
4. Cliquez sur "Publier"

### 6. Récupérer les identifiants Firebase

1. Cliquez sur l'icône **⚙️** (Paramètres) en haut à gauche
2. Cliquez sur **Paramètres du projet**
3. Descendez jusqu'à **Vos applications**
4. Cliquez sur l'icône **</>** (Web)
5. Nom de l'application : `Fyanatra Web`
6. Cliquez sur "Enregistrer l'application"
7. Copiez les valeurs de `firebaseConfig`

### 7. Configurer les variables d'environnement

1. Créez un fichier `.env` à la racine du projet (copiez `.env.example`)
2. Remplissez avec vos valeurs Firebase :

```env
FIREBASE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
FIREBASE_AUTH_DOMAIN=votre-projet.firebaseapp.com
FIREBASE_PROJECT_ID=votre-projet-id
FIREBASE_STORAGE_BUCKET=votre-projet.appspot.com
FIREBASE_MESSAGING_SENDER_ID=123456789012
FIREBASE_APP_ID=1:123456789012:web:abcdef1234567890
```

## 🎯 Structure des collections Firestore

Les collections seront créées automatiquement lors de la première utilisation, mais voici leur structure :

### Collection `centers`
```
centers/
  {centerId}/
    - name: string
    - city: string
    - phone: string
    - whatsapp: string
    - description: string
    - email: string
    - is_active: boolean
    - created_at: timestamp
```

### Collection `formations`
```
formations/
  {formationId}/
    - title: string
    - category: string
    - price: number
    - duration: string
    - level: string
    - description: string
    - center_id: string
    - created_at: timestamp
```

### Collection `leads`
```
leads/
  {leadId}/
    - formation_id: string
    - name: string
    - phone: string
    - message: string
    - created_at: timestamp
```

### Collection `lead_payments`
```
lead_payments/
  {paymentId}/
    - center_id: string
    - amount: number
    - transaction_ref: string
    - status: "pending" | "approved" | "rejected"
    - created_at: timestamp
```

### Collection `center_access`
```
center_access/
  {centerId}/
    - center_id: string
    - has_active_access: boolean
    - updated_at: timestamp
```

## ✅ Vérification

Pour vérifier que tout fonctionne :

1. Lancez le projet : `npm run dev`
2. Allez sur `http://localhost:3000/connexion`
3. Connectez-vous avec `admin@fyanatra.mg` et votre mot de passe admin
4. Vous devriez être redirigé vers `/admin/tableau-de-bord`
5. Si ça fonctionne ✓ Firebase est bien configuré !

## 🔧 Personnalisation

### Changer l'email admin

Si vous voulez utiliser un autre email admin :

1. Modifiez dans `composables/useAuth.ts` ligne 13 :
```typescript
const ADMIN_EMAIL = 'votre-email@exemple.com'
```

2. Créez un utilisateur avec cet email dans Firebase Authentication

3. Mettez à jour les règles Firestore (`firestore.rules`) ligne 9 :
```javascript
function isAdmin() {
  return isAuthenticated() && request.auth.token.email == 'votre-email@exemple.com';
}
```

## 📞 Numéro Mvola

Pour changer le numéro Mvola de réception des paiements :

Modifiez dans `pages/centre/paiement.vue` ligne ~50 :
```vue
<span class="font-mono text-2xl font-bold text-white">034 XX XXX XX</span>
```

Et ligne ~110 dans la fonction `copyNumber()` :
```typescript
const copyNumber = () => {
  navigator.clipboard.writeText('034XXXXXXXX')
}
```

## ⚠️ Points importants

- **Ne committez JAMAIS** le fichier `.env` (il est dans `.gitignore`)
- Gardez vos identifiants Firebase secrets
- Sauvegardez le mot de passe admin dans un endroit sûr
- Les règles Firestore sont critiques pour la sécurité !

## 🚀 Prêt !

Votre backend Firebase est maintenant configuré. Vous pouvez commencer à utiliser la plateforme !
