# 🏢 Warehouse Rental Management System

Sistema di gestione magazzino per aziende di noleggio attrezzature Audio/Video.

## 🚀 Features

- ✅ **Scanner-First**: Scansione QR/Barcode nativa
- ✅ **Offline-First**: Funziona completamente offline con sync automatico
- ✅ **PWA**: Installabile su mobile e desktop
- ✅ **Real-time**: Aggiornamenti in tempo reale con Firebase
- ✅ **Multi-role**: Admin, Warehouse, Technician roles

## 📋 Prerequisites

- Node.js 18+
- npm o yarn
- Account Firebase (per produzione)

## 🛠 Installation

1. Clona il repository:
```bash
git clone <repository-url>
cd warehouse-app
```

2. Installa le dipendenze:
```bash
npm install
```

3. Configura Firebase:
```bash
cp .env.example .env
```

Modifica `.env` con le tue credenziali Firebase.

4. Avvia il development server:
```bash
npm run dev
```

L'app sarà disponibile su `http://localhost:5173`

## 🏗 Project Structure

```
warehouse-app/
├── src/
│   ├── components/       # Componenti React
│   │   ├── common/       # Componenti riusabili
│   │   ├── scanner/      # QR Scanner
│   │   ├── checkout/     # Checkout flow
│   │   ├── return/       # Return flow
│   │   └── layout/       # Layout components
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utilities & helpers
│   │   ├── firebase.ts   # Firebase config
│   │   └── offline-manager.ts
│   ├── stores/           # Zustand stores
│   ├── types/            # TypeScript types
│   ├── pages/            # Route pages
│   └── styles/           # CSS files
├── public/               # Static assets
└── functions/            # Firebase Cloud Functions
```

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Firebase Emulators (Optional)

Per testare localmente con Firebase Emulators:

1. Installa Firebase CLI:
```bash
npm install -g firebase-tools
```

2. Login:
```bash
firebase login
```

3. Inizializza progetto:
```bash
firebase init
```

4. Avvia emulators:
```bash
firebase emulators:start
```

5. Modifica `.env`:
```
VITE_USE_EMULATORS=true
```

## 📱 PWA Installation

L'app è installabile come PWA su:
- 📱 iOS (Safari)
- 🤖 Android (Chrome)
- 💻 Desktop (Chrome, Edge, Safari)

### iOS Installation:
1. Apri l'app in Safari
2. Tap sull'icona Share
3. Seleziona "Add to Home Screen"

### Android Installation:
1. Apri l'app in Chrome
2. Tap sui 3 puntini
3. Seleziona "Install app"

## 🚀 Deployment

### Build Production

```bash
npm run build
```

### Deploy su Firebase Hosting

```bash
firebase deploy --only hosting
```

### Deploy Cloud Functions

```bash
cd functions
npm install
cd ..
firebase deploy --only functions
```

## 📊 Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Router**: React Router v6
- **Scanner**: html5-qrcode
- **Backend**: Firebase
  - Firestore (Database)
  - Cloud Functions (Backend logic)
  - Authentication
  - Storage
- **PWA**: Vite PWA Plugin + Workbox
- **Offline**: IndexedDB (idb)

## 🔒 Security

- Firestore Security Rules configurate
- Autenticazione Firebase
- HTTPS obbligatorio
- Validazione server-side nelle Cloud Functions

## 📖 Documentation

Vedi la cartella `/docs` per:
- Architettura completa
- Schema database
- Flow diagrams
- API documentation

## 🐛 Troubleshooting

### Camera non funziona
- Verifica i permessi del browser
- L'app deve essere servita su HTTPS (o localhost)
- Alcuni browser potrebbero non supportare l'accesso alla camera

### Offline non funziona
- Verifica che IndexedDB sia supportato
- Controlla la console per errori
- Alcuni browser in modalità incognito limitano IndexedDB

### Build fallisce
- Cancella `node_modules` e reinstalla: `rm -rf node_modules && npm install`
- Cancella cache: `rm -rf .vite`
- Verifica versione Node.js: `node --version` (deve essere 18+)

## 🤝 Contributing

1. Fork il progetto
2. Crea un branch per la feature (`git checkout -b feature/AmazingFeature`)
3. Commit le modifiche (`git commit -m 'Add some AmazingFeature'`)
4. Push al branch (`git push origin feature/AmazingFeature`)
5. Apri una Pull Request

## 📝 License

Questo progetto è proprietario.

## 👥 Team

- **Developer**: Sistema creato da Claude AI
- **Architecture**: Based on rental management best practices

## 📞 Support

Per supporto, contatta: support@warehouse.app

---

**Versione**: 1.0.0  
**Status**: MVP Ready  
**Last Update**: Gennaio 2025
