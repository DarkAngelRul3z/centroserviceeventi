import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './lib/firebase';
import { useAuthStore } from './stores/auth';
import { OfflineIndicator } from './components/layout/OfflineIndicator';
import { Dashboard } from './pages/Dashboard';
import { CheckoutPage } from './pages/CheckoutPage';
import { offlineManager } from './lib/offline-manager';

function App() {
  const { user, setUser, isLoading } = useAuthStore();

  useEffect(() => {
    // Initialize offline manager
    offlineManager.init();

    // Listen to auth state changes
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
    });

    return () => unsubscribe();
  }, [setUser]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Caricamento...</p>
        </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          {!user ? (
            <>
              <Route path="/login" element={<LoginPage />} />
              <Route path="*" element={<Navigate to="/login" replace />} />
            </>
          ) : (
            <>
              <Route path="/" element={<Dashboard />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/return" element={<ReturnPage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/containers" element={<ContainersPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </>
          )}
        </Routes>
        
        {user && <OfflineIndicator />}
      </div>
    </BrowserRouter>
  );
}

// Placeholder components
function LoginPage() {
  const setUser = useAuthStore((state) => state.setUser);

  const handleDemoLogin = () => {
    // Mock login per demo - in produzione userebbe Firebase Auth
    const mockUser: any = {
      uid: 'demo-user',
      email: 'mario@warehouse.app',
      displayName: 'Mario Rossi',
    };
    setUser(mockUser);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8 max-w-md w-full mx-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">🏢 Warehouse App</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Sistema di Gestione Magazzino Rental AV
          </p>
        </div>

        <button
          onClick={handleDemoLogin}
          className="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 active:bg-blue-800 transition-colors"
        >
          🚀 Demo Login
        </button>

        <p className="text-xs text-center text-gray-500 mt-4">
          Versione 1.0.0 - MVP
        </p>
      </div>
    </div>
  );
}

function ReturnPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">📥 Rientro Materiali</h1>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <p className="text-gray-600 dark:text-gray-400">
            Pagina in sviluppo...
          </p>
        </div>
      </div>
    </div>
  );
}

function SearchPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">🔍 Cerca Posizione</h1>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <p className="text-gray-600 dark:text-gray-400">
            Pagina in sviluppo...
          </p>
        </div>
      </div>
    </div>
  );
}

function ContainersPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">📦 Gestione Contenitori</h1>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <p className="text-gray-600 dark:text-gray-400">
            Pagina in sviluppo...
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
