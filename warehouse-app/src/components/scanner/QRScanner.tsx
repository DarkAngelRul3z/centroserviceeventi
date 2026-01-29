import { useEffect, useRef, useState } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import { Camera, AlertCircle, X } from 'lucide-react';

interface QRScannerProps {
  onScan: (code: string) => void;
  onError?: (error: string) => void;
  continuous?: boolean;
  isActive?: boolean;
}

export function QRScanner({ 
  onScan, 
  onError, 
  continuous = false,
  isActive = true 
}: QRScannerProps) {
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState<string>('');
  const [lastScanned, setLastScanned] = useState<string>('');
  const lastScanTimeRef = useRef<number>(0);

  useEffect(() => {
    if (isActive) {
      scannerRef.current = new Html5Qrcode('qr-reader');
    }
    
    return () => {
      if (scannerRef.current?.isScanning) {
        scannerRef.current.stop().catch(console.error);
      }
    };
  }, [isActive]);

  const startScanning = async () => {
    if (!scannerRef.current) return;
    
    try {
      setError('');
      setIsScanning(true);
      
      await scannerRef.current.start(
        { facingMode: 'environment' },
        {
          fps: 10,
          qrbox: { width: 250, height: 250 },
        },
        (decodedText) => {
          const now = Date.now();
          
          // Prevent duplicate scans within 1 second
          if (decodedText === lastScanned && now - lastScanTimeRef.current < 1000) {
            return;
          }
          
          // Vibrate on successful scan
          if ('vibrate' in navigator) {
            navigator.vibrate(200);
          }
          
          // Audio feedback
          playBeep();
          
          setLastScanned(decodedText);
          lastScanTimeRef.current = now;
          onScan(decodedText);
          
          if (!continuous) {
            stopScanning();
          }
        },
        () => {
          // Ignore scan failures (happens frequently)
        }
      );
    } catch (err: any) {
      const errorMsg = err.message || 'Impossibile avviare la camera. Verifica i permessi.';
      setError(errorMsg);
      onError?.(errorMsg);
      setIsScanning(false);
    }
  };

  const stopScanning = async () => {
    if (scannerRef.current?.isScanning) {
      await scannerRef.current.stop();
    }
    setIsScanning(false);
  };

  const playBeep = () => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
  };

  if (!isActive) {
    return null;
  }

  return (
    <div className="relative w-full">
      <div 
        id="qr-reader" 
        className={`rounded-lg overflow-hidden ${isScanning ? 'block' : 'hidden'}`}
        style={{ maxWidth: '100%' }}
      />
      
      {!isScanning && (
        <div className="flex flex-col items-center justify-center p-12 bg-gray-100 dark:bg-gray-800 rounded-lg">
          <Camera size={64} className="text-gray-400 mb-4" />
          <button
            onClick={startScanning}
            className="px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold text-lg hover:bg-blue-700 active:bg-blue-800 transition-colors"
          >
            📷 Avvia Scanner
          </button>
        </div>
      )}
      
      {error && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
          <AlertCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
          <p className="text-red-600 text-sm flex-1">{error}</p>
          <button
            onClick={() => setError('')}
            className="text-red-600 hover:text-red-800"
          >
            <X size={16} />
          </button>
        </div>
      )}
      
      {isScanning && (
        <div className="mt-4 flex justify-center">
          <button
            onClick={stopScanning}
            className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 active:bg-gray-800 transition-colors"
          >
            Stop Scanner
          </button>
        </div>
      )}
      
      {isScanning && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-red-500 opacity-70 animate-scan"></div>
        </div>
      )}
    </div>
  );
}
