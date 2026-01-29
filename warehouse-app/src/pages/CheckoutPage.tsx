import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, XCircle, Package, Container } from 'lucide-react';
import { QRScanner } from '@/components/scanner/QRScanner';
import { useCheckoutStore } from '@/stores/checkout';
import { useAuthStore } from '@/stores/auth';

type Step = 'scan-event' | 'scan-materials' | 'confirm';

export function CheckoutPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>('scan-event');
  const [manualCode, setManualCode] = useState('');
  
  const {
    currentEvent,
    scannedItems,
    setEvent,
    addItem,
    removeItem,
    reset,
    setError,
    error
  } = useCheckoutStore();
  
  const userData = useAuthStore((state) => state.userData);

  const handleEventScan = async (code: string) => {
    if (!code.startsWith('EVT-')) {
      setError('Codice evento non valido');
      return;
    }

    // Mock event data - in produzione sarebbe una query Firestore
    const mockEvent = {
      id: 'event-001',
      eventCode: code,
      qrCode: code,
      clientName: 'Studio Recording XYZ',
      startDate: new Date(),
      endDate: new Date(),
      status: 'confirmed' as const,
      materialIds: ['MAT-001234', 'MAT-001235', 'MAT-002156'],
      containerIds: ['CNT-000045'],
      checkedOutMaterials: {},
      returnedMaterials: {},
      isComplete: false,
      totalRentals: 0,
      createdAt: new Date(),
      createdBy: userData?.id || '',
      updatedAt: new Date(),
      updatedBy: userData?.id || '',
    };

    setEvent(mockEvent as any);
    setStep('scan-materials');
  };

  const handleMaterialScan = async (code: string) => {
    // Simula ricerca materiale/contenitore
    if (code.startsWith('MAT-')) {
      addItem({
        id: code,
        type: 'material',
        name: `Materiale ${code}`,
        qrCode: code,
      });
    } else if (code.startsWith('CNT-')) {
      addItem({
        id: code,
        type: 'container',
        name: `Contenitore ${code}`,
        qrCode: code,
        materialCount: 15,
      });
    } else {
      setError('Codice non riconosciuto');
    }
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 'scan-event') {
      handleEventScan(manualCode);
    } else if (step === 'scan-materials') {
      handleMaterialScan(manualCode);
    }
    setManualCode('');
  };

  const handleConfirm = async () => {
    // In produzione, qui chiameremmo la Cloud Function
    console.log('Checkout confermato', {
      event: currentEvent,
      items: scannedItems,
    });
    
    alert('✅ Checkout completato con successo!');
    reset();
    navigate('/');
  };

  const handleBack = () => {
    if (step === 'scan-materials') {
      setStep('scan-event');
      reset();
    } else {
      navigate('/');
    }
  };

  if (step === 'scan-event') {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="bg-white dark:bg-gray-800 border-b px-4 py-4">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
          >
            <ArrowLeft size={20} />
            <span className="font-semibold">Indietro</span>
          </button>
        </div>

        <div className="max-w-2xl mx-auto p-4">
          <h1 className="text-2xl font-bold mb-6">📤 Uscita Materiali</h1>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold mb-4">1. Scansiona QR Evento</h2>
            <QRScanner onScan={handleEventScan} />

            <div className="mt-6">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                o inserisci il codice manualmente:
              </p>
              <form onSubmit={handleManualSubmit} className="flex gap-2">
                <input
                  type="text"
                  value={manualCode}
                  onChange={(e) => setManualCode(e.target.value)}
                  placeholder="EVT-"
                  className="flex-1 px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
                />
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  OK
                </button>
              </form>
            </div>

            {error && (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded text-red-600 text-sm">
                {error}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (step === 'scan-materials') {
    const expected = currentEvent?.materialIds.length || 0;
    const scanned = scannedItems.length;

    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
        <div className="bg-white dark:bg-gray-800 border-b px-4 py-4">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 text-blue-600 mb-2"
          >
            <ArrowLeft size={20} />
            <span className="text-sm">Cambia evento</span>
          </button>

          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
            <h2 className="font-semibold text-lg">{currentEvent?.eventCode}</h2>
            <p className="text-gray-600 dark:text-gray-400">{currentEvent?.clientName}</p>
            <p className="text-sm text-gray-500 dark:text-gray-500">
              {currentEvent?.startDate.toLocaleDateString()} - {currentEvent?.endDate.toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="max-w-2xl mx-auto p-4 space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">2. Scansiona Materiali</h2>
              <span className="text-sm bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full font-medium">
                {scanned}/{expected}
              </span>
            </div>

            <QRScanner onScan={handleMaterialScan} continuous isActive={true} />

            <div className="mt-6">
              <form onSubmit={handleManualSubmit} className="flex gap-2">
                <input
                  type="text"
                  value={manualCode}
                  onChange={(e) => setManualCode(e.target.value)}
                  placeholder="MAT- o CNT-"
                  className="flex-1 px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
                />
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Aggiungi
                </button>
              </form>
            </div>
          </div>

          {scannedItems.length > 0 && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <h3 className="font-semibold mb-4">Materiali Scansionati ({scanned})</h3>

              <div className="space-y-2">
                {scannedItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      {item.type === 'container' ? (
                        <Container size={20} className="text-green-600" />
                      ) : (
                        <Package size={20} className="text-green-600" />
                      )}
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{item.qrCode}</p>
                        {item.type === 'container' && item.materialCount && (
                          <p className="text-xs text-gray-500">
                            {item.materialCount} items interni
                          </p>
                        )}
                      </div>
                    </div>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded"
                    >
                      <XCircle size={20} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-600">
              {error}
            </div>
          )}

          <button
            onClick={handleConfirm}
            disabled={scannedItems.length === 0}
            className="w-full py-4 bg-green-600 text-white rounded-lg font-semibold text-lg disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-green-700 active:bg-green-800 transition-colors flex items-center justify-center gap-2"
          >
            <CheckCircle size={24} />
            Conferma Uscita
          </button>
        </div>
      </div>
    );
  }

  return null;
}
