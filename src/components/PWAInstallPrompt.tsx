import React, { useState, useEffect } from 'react';
import { 
  Download, 
  Smartphone, 
  X, 
  Share, 
  PlusSquare, 
  CheckCircle2, 
  Sparkles,
  Zap
} from 'lucide-react';
import { Language } from '../types';

interface PWAInstallPromptProps {
  lang: Language;
}

export const PWAInstallPrompt: React.FC<PWAInstallPromptProps> = ({ lang }) => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showPrompt, setShowPrompt] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    // Check if running in standalone PWA mode
    if (window.matchMedia('(display-mode: standalone)').matches || (window.navigator as any).standalone) {
      setIsInstalled(true);
      return;
    }

    // Detect iOS
    const isIosDevice = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream;
    setIsIOS(isIosDevice);

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowPrompt(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    // Show prompt banner after 3 seconds if not dismissed
    const dismissed = localStorage.getItem('life_live_help_pwa_dismissed');
    if (!dismissed) {
      const timer = setTimeout(() => {
        setShowPrompt(true);
      }, 3000);
      return () => clearTimeout(timer);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setShowPrompt(false);
      }
      setDeferredPrompt(null);
    } else if (isIOS) {
      alert('Para instalar en iPhone/iPad:\n1. Toca el botón de Compartir (icono de cuadrado con flecha hacia arriba).\n2. Selecciona "Agregar a Inicio".');
    } else {
      alert('Para instalar esta app en tu pantalla de inicio, usa la opción "Instalar aplicación" o "Agregar a pantalla principal" en el menú de tu navegador.');
    }
  };

  const handleDismiss = () => {
    setShowPrompt(false);
    localStorage.setItem('life_live_help_pwa_dismissed', 'true');
  };

  if (!showPrompt || isInstalled) return null;

  return (
    <div 
      id="pwa-install-banner"
      className="fixed bottom-20 sm:bottom-6 right-4 left-4 sm:left-auto sm:max-w-md z-40 bg-slate-900 text-white p-4 rounded-2xl shadow-2xl border border-emerald-500/40 animate-slide-up flex items-start gap-3.5 backdrop-blur-md"
    >
      <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white flex-shrink-0 shadow-md">
        <Smartphone className="w-5 h-5" />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] font-black uppercase text-emerald-400 tracking-wider">
            ACCESO DE RESCATE 24/7
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
        </div>
        <h4 className="text-xs font-black text-white mt-0.5">
          Instalar Life Live Help en tu Celular
        </h4>
        <p className="text-[11px] text-slate-300 leading-snug mt-0.5">
          Úsala como una app nativa con acceso directo en tu pantalla de inicio y guías offline.
        </p>

        <div className="flex items-center gap-2 mt-2.5">
          <button
            type="button"
            onClick={handleInstallClick}
            className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black text-[11px] rounded-xl flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Instalar App</span>
          </button>
          <button
            type="button"
            onClick={handleDismiss}
            className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-[11px] rounded-xl transition-colors cursor-pointer"
          >
            Ahora no
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={handleDismiss}
        className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
