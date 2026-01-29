# 🏢 Warehouse Rental Management System

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com)
[![React](https://img.shields.io/badge/React-18.2-blue?style=for-the-badge&logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Firebase](https://img.shields.io/badge/Firebase-10.7-orange?style=for-the-badge&logo=firebase)](https://firebase.google.com)
[![PWA](https://img.shields.io/badge/PWA-Ready-success?style=for-the-badge&logo=pwa)](https://web.dev/progressive-web-apps/)

Sistema di gestione magazzino professionale per aziende di noleggio attrezzature Audio/Video.

**Scanner-first • Offline-first • Mobile-first**

---

## ✨ Features

🎯 **Scanner QR/Barcode nativo** - Scansione veloce con feedback visivo/sonoro  
📴 **100% Offline** - Tutte le operazioni funzionano senza connessione  
📱 **PWA Installabile** - App nativa su iOS, Android, Desktop  
⚡ **Real-time Sync** - Aggiornamenti istantanei con Firebase  
🎨 **UI Moderna** - Design pulito e professionale  
🔒 **Sicuro** - Auth Firebase + Security Rules  
🌍 **Multi-role** - Admin, Warehouse, Technician  

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm 9+
- Account Firebase (gratuito)

### Installation

```bash
# Clone repository
git clone https://github.com/YOUR-USERNAME/warehouse-rental-app.git
cd warehouse-rental-app

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env with your Firebase credentials

# Start development server
npm run dev
```

Apri [http://localhost:5173](http://localhost:5173) nel browser.

---

## 📱 Demo

### Login
- Click "🚀 Demo Login" per accedere come utente demo
- Esplora tutte le funzionalità senza configurazione

### Screenshots

**Dashboard**
```
┌─────────────────────────────────────┐
│  🏢 WAREHOUSE APP      👤 Mario     │
├─────────────────────────────────────┤
│  📊 STATO MAGAZZINO                 │
│  ┌──────┬──────┬──────┬──────┐     │
│  │ 152  │  45  │   8  │   3  │     │
│  │ Disp │ Rent │ Damn │ Rep  │     │
│  └──────┴──────┴──────┴──────┘     │
│                                     │
│  📤 USCITA    📥 RIENTRO           │
│  🔍 CERCA     📦 CONTENITORI       │
└─────────────────────────────────────┘
```

---

## 🛠 Tech Stack

### Frontend
- **React 18** - UI Framework
- **TypeScript** - Type safety
- **Vite** - Build tool & dev server
- **Tailwind CSS** - Styling
- **Zustand** - State management
- **React Router** - Navigation

### Backend & Services
- **Firebase Firestore** - Database NoSQL
- **Firebase Auth** - Authentication
- **Firebase Storage** - File storage
- **Firebase Functions** - Serverless backend

### PWA & Offline
- **Vite PWA Plugin** - Service Worker
- **Workbox** - Offline caching
- **IndexedDB** - Local database

### Libraries
- **html5-qrcode** - QR/Barcode scanner
- **lucide-react** - Icons
- **date-fns** - Date utilities
- **idb** - IndexedDB wrapper

---

## 📂 Project Structure

```
warehouse-app/
├── src/
│   ├── components/       # React components
│   │   ├── common/       # Reusable components
│   │   ├── scanner/      # QR Scanner
│   │   ├── checkout/     # Checkout flow
│   │   ├── return/       # Return flow
│   │   └── layout/       # Layout components
│   ├── pages/            # Route pages
│   │   ├── Dashboard.tsx
│   │   ├── CheckoutPage.tsx
│   │   └── ...
│   ├── stores/           # Zustand stores
│   │   ├── auth.ts
│   │   └── checkout.ts
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utilities
│   │   ├── firebase.ts
│   │   └── offline-manager.ts
│   └── types/            # TypeScript types
├── public/               # Static assets
├── vercel.json           # Vercel configuration
└── package.json
```

---

## 🚀 Deployment

### Deploy on Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR-USERNAME/warehouse-rental-app)

1. Click button above
2. Connect GitHub repository
3. Add environment variables (Firebase credentials)
4. Deploy!

**Environment Variables Required:**
```env
VITE_FIREBASE_API_KEY
VITE_FIREBASE_AUTH_DOMAIN
VITE_FIREBASE_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET
VITE_FIREBASE_MESSAGING_SENDER_ID
VITE_FIREBASE_APP_ID
```

See [VERCEL_DEPLOY.md](./VERCEL_DEPLOY.md) for detailed instructions.

### Deploy on Firebase Hosting

```bash
npm run build
firebase deploy --only hosting
```

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for complete Firebase setup.

---

## 🔧 Development

### Available Scripts

```bash
npm run dev       # Start dev server (localhost:5173)
npm run build     # Build for production
npm run preview   # Preview production build
npm run lint      # Run ESLint
```

### Development Workflow

1. Create feature branch
```bash
git checkout -b feature/new-feature
```

2. Make changes and test
```bash
npm run dev
```

3. Build and verify
```bash
npm run build
npm run preview
```

4. Commit and push
```bash
git add .
git commit -m "feat: add new feature"
git push origin feature/new-feature
```

5. Create Pull Request on GitHub

---

## 📖 Documentation

- **[Quick Start Guide](./QUICK_START.md)** - Get started in 5 minutes
- **[Vercel Deploy Guide](./VERCEL_DEPLOY.md)** - Deploy to Vercel + GitHub
- **[Firebase Deploy Guide](./DEPLOYMENT_GUIDE.md)** - Complete Firebase setup
- **[Architecture](./warehouse-rental-architecture.md)** - System architecture
- **[Implementation Examples](./implementation-examples.md)** - Code examples
- **[Diagrams & Wireframes](./diagrams-wireframes.md)** - UI/UX design

---

## 🎯 Roadmap

### ✅ Phase 1 - MVP (Completed)
- [x] Dashboard with stats
- [x] QR/Barcode scanner
- [x] Checkout flow
- [x] Offline mode
- [x] PWA ready
- [x] Firebase integration

### 🚧 Phase 2 - Core Features (In Progress)
- [ ] Return flow with condition check
- [ ] Search material position
- [ ] Container management
- [ ] Repair workflow

### 📋 Phase 3 - Admin Panel
- [ ] Material CRUD
- [ ] Event management
- [ ] User management
- [ ] Reports & analytics

### 🔮 Phase 4 - Advanced
- [ ] Mobile native apps
- [ ] Advanced analytics
- [ ] Email notifications
- [ ] Multi-warehouse support

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

---

## 📄 License

This project is proprietary and confidential.

---

## 🐛 Bug Reports

Found a bug? Please open an issue with:
- Description of the bug
- Steps to reproduce
- Expected behavior
- Screenshots (if applicable)
- Browser/Device info

---

## 💬 Support

- **Documentation**: See `docs/` folder
- **Issues**: [GitHub Issues](https://github.com/YOUR-USERNAME/warehouse-rental-app/issues)
- **Email**: support@yourcompany.com

---

## 🙏 Acknowledgments

- Built with [React](https://react.dev)
- Powered by [Firebase](https://firebase.google.com)
- Deployed on [Vercel](https://vercel.com)
- Icons by [Lucide](https://lucide.dev)

---

## 📊 Stats

![GitHub repo size](https://img.shields.io/github/repo-size/YOUR-USERNAME/warehouse-rental-app)
![GitHub last commit](https://img.shields.io/github/last-commit/YOUR-USERNAME/warehouse-rental-app)
![GitHub issues](https://img.shields.io/github/issues/YOUR-USERNAME/warehouse-rental-app)

---

**Made with ❤️ for the AV rental industry**

*Version 1.0.0 - MVP Ready*
