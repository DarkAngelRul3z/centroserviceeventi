# 🚀 Deployment Guide

Guida completa per il deployment della Warehouse Rental App.

## 📋 Pre-requisiti

1. Account Firebase (piano Blaze per Cloud Functions)
2. Firebase CLI installato globalmente
3. Node.js 18+ e npm
4. Git

## 🔧 Setup Firebase

### 1. Crea un nuovo progetto Firebase

1. Vai su [Firebase Console](https://console.firebase.google.com/)
2. Clicca "Add Project"
3. Nome progetto: "warehouse-rental-app"
4. Abilita Google Analytics (opzionale)
5. Crea progetto

### 2. Abilita servizi necessari

**Firestore Database:**
1. Nel menu laterale, vai su "Firestore Database"
2. Clicca "Create database"
3. Seleziona modalità "Production"
4. Scegli la location (es. europe-west1)

**Authentication:**
1. Nel menu laterale, vai su "Authentication"
2. Clicca "Get started"
3. Abilita "Email/Password"

**Storage:**
1. Nel menu laterale, vai su "Storage"
2. Clicca "Get started"
3. Usa le regole di default per ora

**Hosting:**
1. Nel menu laterale, vai su "Hosting"
2. Clicca "Get started"

### 3. Ottieni le credenziali

1. Vai su Project Settings (⚙️ in alto a sinistra)
2. Scorri fino a "Your apps"
3. Clicca sull'icona web (</>)
4. Registra l'app: "warehouse-app-web"
5. Copia le credenziali Firebase config

## 🔑 Configurazione Ambiente

### 1. Crea file `.env` nella root del progetto:

```bash
cp .env.example .env
```

### 2. Modifica `.env` con le tue credenziali:

```env
VITE_FIREBASE_API_KEY=AIzaSyC...
VITE_FIREBASE_AUTH_DOMAIN=warehouse-rental-app.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=warehouse-rental-app
VITE_FIREBASE_STORAGE_BUCKET=warehouse-rental-app.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abc123def456
VITE_USE_EMULATORS=false
```

## 📦 Build dell'applicazione

### 1. Installa dipendenze

```bash
npm install
```

### 2. Build production

```bash
npm run build
```

Questo comando:
- Compila TypeScript
- Ottimizza bundle
- Genera Service Worker per PWA
- Crea cartella `dist/`

### 3. Test locale della build

```bash
npm run preview
```

Apri http://localhost:4173 per testare.

## 🔥 Deploy su Firebase

### 1. Login Firebase CLI

```bash
firebase login
```

### 2. Inizializza Firebase nel progetto

```bash
firebase init
```

Seleziona:
- [x] Firestore
- [x] Functions
- [x] Hosting
- [x] Storage

**Configurazione:**

- **Firestore:**
  - File rules: `firestore.rules`
  - File indexes: `firestore.indexes.json`

- **Functions:**
  - Linguaggio: TypeScript
  - ESLint: Sì
  - Installa dipendenze: Sì

- **Hosting:**
  - Public directory: `dist`
  - Single-page app: **Sì**
  - Set up automatic builds: No
  - Sovrascrivi index.html: **No**

- **Storage:**
  - File rules: `storage.rules`

### 3. Configura Firestore Rules

Crea `firestore.rules`:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Helper functions
    function isAuthenticated() {
      return request.auth != null;
    }
    
    function isAdmin() {
      return isAuthenticated() && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    function isWarehouse() {
      return isAuthenticated() && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['admin', 'warehouse'];
    }
    
    // Users
    match /users/{userId} {
      allow read: if isAuthenticated();
      allow write: if isAdmin();
    }
    
    // Materials
    match /materials/{materialId} {
      allow read: if isAuthenticated();
      allow create: if isAdmin();
      allow update: if isWarehouse();
      allow delete: if isAdmin();
    }
    
    // Containers
    match /containers/{containerId} {
      allow read: if isAuthenticated();
      allow create: if isAdmin();
      allow update: if isWarehouse();
      allow delete: if isAdmin();
    }
    
    // Events
    match /events/{eventId} {
      allow read: if isAuthenticated();
      allow create, update: if isWarehouse();
      allow delete: if isAdmin();
    }
    
    // Repairs
    match /repairs/{repairId} {
      allow read: if isAuthenticated();
      allow create, update: if isAuthenticated();
      allow delete: if isAdmin();
    }
    
    // Logs
    match /logs/{logId} {
      allow read: if isAuthenticated();
      allow create: if isAuthenticated();
      allow update, delete: if false;
    }
    
    // Settings
    match /settings/{settingId} {
      allow read: if isAuthenticated();
      allow write: if isAdmin();
    }
  }
}
```

### 4. Deploy tutto

```bash
firebase deploy
```

Oppure deploy specifico:

```bash
# Solo Hosting
firebase deploy --only hosting

# Solo Firestore rules
firebase deploy --only firestore:rules

# Solo Functions
firebase deploy --only functions

# Solo Storage rules
firebase deploy --only storage
```

### 5. Verifica deployment

L'URL della tua app sarà:
```
https://warehouse-rental-app.web.app
```

## 👥 Creazione Primo Utente Admin

### Metodo 1: Firebase Console

1. Vai su Authentication nella Firebase Console
2. Clicca "Add user"
3. Email: `admin@warehouse.app`
4. Password: (scegli una password sicura)
5. Copia l'UID dell'utente

6. Vai su Firestore Database
7. Crea collection `users`
8. Aggiungi document con ID = UID copiato:

```json
{
  "email": "admin@warehouse.app",
  "displayName": "Admin User",
  "role": "admin",
  "permissions": {
    "canCheckout": true,
    "canReturn": true,
    "canRepair": true,
    "canManageInventory": true,
    "canManageEvents": true,
    "canViewReports": true
  },
  "isActive": true,
  "createdAt": [timestamp now],
  "lastLogin": null
}
```

### Metodo 2: Script (Avanzato)

Crea `scripts/create-admin.js`:

```javascript
const admin = require('firebase-admin');
const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

async function createAdmin() {
  try {
    const userRecord = await admin.auth().createUser({
      email: 'admin@warehouse.app',
      password: 'ChangeThisPassword123!',
      displayName: 'Admin User',
    });

    await db.collection('users').doc(userRecord.uid).set({
      email: 'admin@warehouse.app',
      displayName: 'Admin User',
      role: 'admin',
      permissions: {
        canCheckout: true,
        canReturn: true,
        canRepair: true,
        canManageInventory: true,
        canManageEvents: true,
        canViewReports: true
      },
      isActive: true,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      lastLogin: null
    });

    console.log('✅ Admin user created successfully!');
    console.log('UID:', userRecord.uid);
  } catch (error) {
    console.error('Error:', error);
  }
}

createAdmin();
```

Esegui:
```bash
node scripts/create-admin.js
```

## 📱 PWA Configuration

Il file `vite.config.ts` è già configurato per PWA.

### Verifica PWA

1. Apri Chrome DevTools
2. Vai su "Lighthouse"
3. Seleziona "Progressive Web App"
4. Clicca "Generate report"

Target: Score > 90

### Test PWA locale

1. Build production: `npm run build`
2. Serve: `npm run preview`
3. Apri in Chrome
4. DevTools > Application > Service Workers
5. Verifica che il SW sia registrato

## 🔍 Monitoring e Logs

### Firebase Console

1. **Performance Monitoring:**
   - Vai su Performance in Firebase Console
   - Monitora caricamenti pagina
   - Identifica bottleneck

2. **Crashlytics (opzionale):**
   - Abilita in Firebase Console
   - Aggiungi SDK al progetto

3. **Cloud Functions Logs:**
   ```bash
   firebase functions:log
   ```

### Analytics

Se hai abilitato Google Analytics:
- Vai su Analytics in Firebase Console
- Monitora eventi personalizzati
- Analizza comportamento utenti

## 🔄 CI/CD Setup (Opzionale)

### GitHub Actions

Crea `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Firebase

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Build
      run: npm run build
      env:
        VITE_FIREBASE_API_KEY: ${{ secrets.VITE_FIREBASE_API_KEY }}
        VITE_FIREBASE_AUTH_DOMAIN: ${{ secrets.VITE_FIREBASE_AUTH_DOMAIN }}
        VITE_FIREBASE_PROJECT_ID: ${{ secrets.VITE_FIREBASE_PROJECT_ID }}
        VITE_FIREBASE_STORAGE_BUCKET: ${{ secrets.VITE_FIREBASE_STORAGE_BUCKET }}
        VITE_FIREBASE_MESSAGING_SENDER_ID: ${{ secrets.VITE_FIREBASE_MESSAGING_SENDER_ID }}
        VITE_FIREBASE_APP_ID: ${{ secrets.VITE_FIREBASE_APP_ID }}
    
    - name: Deploy to Firebase
      uses: w9jds/firebase-action@master
      with:
        args: deploy --only hosting
      env:
        FIREBASE_TOKEN: ${{ secrets.FIREBASE_TOKEN }}
```

**Setup secrets:**
1. Ottieni token: `firebase login:ci`
2. Vai su GitHub > Settings > Secrets
3. Aggiungi `FIREBASE_TOKEN` e tutte le variabili `VITE_*`

## 🔧 Troubleshooting Deployment

### Build fallisce

```bash
# Pulisci e reinstalla
rm -rf node_modules dist .vite
npm install
npm run build
```

### Firebase deploy fallisce

```bash
# Verifica login
firebase login --reauth

# Verifica progetto
firebase use --add

# Riprova deploy
firebase deploy
```

### PWA non si installa

- Verifica HTTPS (obbligatorio per PWA)
- Controlla manifest.json
- Verifica Service Worker in DevTools
- Cache svuotata e reload forzato (Ctrl+Shift+R)

### Firestore permission denied

- Verifica le Security Rules
- Controlla che l'utente sia autenticato
- Verifica il ruolo dell'utente nel document users/{uid}

## 📊 Post-Deployment Checklist

- [ ] App caricata correttamente all'URL Firebase
- [ ] Login funziona
- [ ] Dashboard mostra dati corretti
- [ ] Scanner funziona (richiede HTTPS!)
- [ ] Offline mode funziona
- [ ] PWA installabile su mobile
- [ ] Firestore rules attive
- [ ] Primo utente admin creato
- [ ] Performance Lighthouse > 90
- [ ] Monitoraggio attivo

## 🎯 Next Steps

1. **Configura Custom Domain** (opzionale)
   ```bash
   firebase hosting:channel:deploy production
   ```

2. **Setup Backup automatici Firestore**
   - Vai su Firestore > Backup
   - Configura schedule giornaliero

3. **Abilita email notifications**
   - Configura SendGrid o simili
   - Aggiungi nelle Cloud Functions

4. **Test carico**
   - Usa Lighthouse
   - Usa Firebase Performance Monitoring

---

✅ **Deployment completato!**

La tua app è ora live e pronta per l'uso!
