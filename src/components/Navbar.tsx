import React, { useRef, useState, useEffect } from 'react';
import { 
  Globe, 
  PhoneCall, 
  HeartPulse, 
  Building2, 
  FileHeart, 
  Volume2, 
  PackageCheck, 
  QrCode,
  Baby,
  Radio,
  Eye,
  GraduationCap,
  Stethoscope,
  Activity,
  Dog,
  FileText,
  ChevronLeft,
  ChevronRight,
  User as UserIcon,
  LogIn,
  ShieldCheck,
  Languages,
  ShieldAlert,
  Flame
} from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import { User } from '../lib/firebase';

interface NavbarProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenSOS: () => void;
  user: User | null;
  onOpenAuth: () => void;
  onOpenProfile: () => void;
  onOpenHistory?: () => void;
  onOpenHospitals?: () => void;
  onOpenMedicalId?: () => void;
  onOpenAudioGuide?: () => void;
  onOpenFirstAidKit?: () => void;
  onOpenPosters?: () => void;
  onOpenPediatric?: () => void;
  onOpenVitalSigns?: () => void;
  onOpenVeterinary?: () => void;
  onOpenRescueBeacon?: () => void;
  onOpenQuiz?: () => void;
  onOpenHandover?: () => void;
  onOpenDisasterGuide?: () => void;
  onOpenMedicalTranslator?: () => void;
  onOpenEmergencySimulator?: () => void;
  onToggleHighContrast?: () => void;
  isHighContrast?: boolean;
  historyCount?: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentLang,
  onLanguageChange,
  onOpenSOS,
  user,
  onOpenAuth,
  onOpenProfile,
  onOpenHistory,
  onOpenHospitals,
  onOpenMedicalId,
  onOpenAudioGuide,
  onOpenFirstAidKit,
  onOpenPosters,
  onOpenPediatric,
  onOpenVitalSigns,
  onOpenVeterinary,
  onOpenRescueBeacon,
  onOpenQuiz,
  onOpenHandover,
  onOpenDisasterGuide,
  onOpenMedicalTranslator,
  onOpenEmergencySimulator,
  onToggleHighContrast,
  isHighContrast = false,
  historyCount = 0,
}) => {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.es;
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: 'es', label: 'Español', flag: '🇪🇸' },
    { code: 'en', label: 'English', flag: '🇺🇸' },
    { code: 'pt', label: 'Português', flag: '🇧🇷' },
    { code: 'fr', label: 'Français', flag: '🇫🇷' },
    { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
    { code: 'it', label: 'Italiano', flag: '🇮🇹' },
    { code: 'ja', label: '日本語', flag: '🇯🇵' },
    { code: 'zh', label: '中文 (简体)', flag: '🇨🇳' },
    { code: 'ru', label: 'Русский', flag: '🇷🇺' },
    { code: 'ar', label: 'العربية', flag: '🇸🇦' },
    { code: 'hi', label: 'हिन्दी', flag: '🇮🇳' },
  ];

  const checkScroll = () => {
    const el = scrollContainerRef.current;
    if (el) {
      setCanScrollLeft(el.scrollLeft > 5);
      setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 5);
    }
  };

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      checkScroll();
      el.addEventListener('scroll', checkScroll, { passive: true });
      window.addEventListener('resize', checkScroll);
      return () => {
        el.removeEventListener('scroll', checkScroll);
        window.removeEventListener('resize', checkScroll);
      };
    }
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    const el = scrollContainerRef.current;
    if (el) {
      const scrollAmount = direction === 'left' ? -220 : 220;
      el.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <header 
      id="main-navbar-header"
      className="sticky top-0 z-30 w-full bg-white/95 backdrop-blur-md border-b border-emerald-100/90 shadow-xs"
    >
      {/* Top Main Navigation Row */}
      <div className="max-w-6xl mx-auto px-3 sm:px-4 py-2.5 flex items-center justify-between gap-2">
        {/* Brand Logo & Name */}
        <div className="flex items-center gap-2.5 flex-shrink-0">
          <div className="relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600 shadow-xs">
            <HeartPulse className="w-5 h-5 text-emerald-600 animate-pulse" />
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-white" />
          </div>
          <div>
            <h1 className="text-sm sm:text-base font-black tracking-tight text-slate-900 leading-tight flex items-center gap-1">
              <span>Life Live</span>
              <span className="text-emerald-600">Help</span>
            </h1>
            <p className="text-[10.5px] text-slate-500 hidden sm:block font-medium">
              {t.appTagline}
            </p>
          </div>
        </div>

        {/* Action Controls: User Auth, High Contrast, Language & Big SOS Emergency */}
        <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
          {/* User Account / Profile Trigger */}
          {user ? (
            <button
              type="button"
              id="navbar-profile-btn"
              onClick={onOpenProfile}
              className="flex items-center gap-2 p-1 sm:px-2.5 sm:py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200 text-emerald-900 transition-all shadow-2xs cursor-pointer"
              title={`Perfil: ${user.displayName || user.email}`}
            >
              <div className="w-6 h-6 rounded-lg bg-emerald-200 flex items-center justify-center text-emerald-850 font-black text-xs overflow-hidden">
                {user.photoURL ? (
                  <img 
                    src={user.photoURL} 
                    alt="Foto de perfil" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <span>{(user.displayName || user.email || 'U')[0].toUpperCase()}</span>
                )}
              </div>
              <span className="text-xs font-black hidden sm:inline max-w-[100px] truncate">
                {user.displayName?.split(' ')[0] || user.email?.split('@')[0]}
              </span>
            </button>
          ) : (
            <button
              type="button"
              id="navbar-login-btn"
              onClick={onOpenAuth}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
              title="Iniciar sesión o crear cuenta"
            >
              <LogIn className="w-3.5 h-3.5 text-emerald-400" />
              <span>Entrar</span>
            </button>
          )}

          {/* High Contrast Vision Toggle */}
          {onToggleHighContrast && (
            <button
              type="button"
              onClick={onToggleHighContrast}
              className={`p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl border text-xs font-bold transition-all shadow-2xs flex items-center gap-1 cursor-pointer ${
                isHighContrast 
                  ? 'bg-slate-900 text-yellow-300 border-slate-700' 
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
              title={isHighContrast ? 'Desactivar Modo Alto Contraste' : 'Activar Modo Alto Contraste / Daltónico'}
            >
              <Eye className="w-3.5 h-3.5" />
              <span className="hidden md:inline text-[11px]">
                {isHighContrast ? 'Alto Contraste' : 'Contraste'}
              </span>
            </button>
          )}

          {/* Language Selector Dropdown */}
          <div className="relative flex items-center">
            <label htmlFor="language-selector" className="sr-only">Seleccionar idioma</label>
            <div className="flex items-center bg-emerald-50/80 border border-emerald-200/90 rounded-xl px-2 py-1.5 sm:px-2.5 text-xs text-slate-700 shadow-2xs hover:bg-emerald-50 transition-colors">
              <Globe className="w-3.5 h-3.5 mr-1 text-emerald-700 flex-shrink-0" />
              <select
                id="language-selector"
                value={currentLang}
                onChange={(e) => onLanguageChange(e.target.value as Language)}
                className="bg-transparent text-xs text-slate-800 font-semibold focus:outline-none cursor-pointer pr-1"
                aria-label="Seleccionar idioma"
              >
                {languages.map((l) => (
                  <option key={l.code} value={l.code} className="bg-white text-slate-800 font-medium">
                    {l.flag} {l.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Ultra-Prominent Red SOS Call Button */}
          <button
            id="navbar-sos-trigger-btn"
            onClick={onOpenSOS}
            className="flex items-center gap-2 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-3 sm:px-4 py-1.5 rounded-xl text-xs sm:text-sm font-black transition-all shadow-md shadow-red-600/40 hover:shadow-lg active:scale-95 animate-pulse-emergency cursor-pointer border border-red-500 ring-2 ring-red-300/60"
            title="Llamada directa de emergencia médica SOS"
          >
            <PhoneCall className="w-4 h-4 animate-bounce" />
            <span className="tracking-wider">SOS 911</span>
          </button>
        </div>
      </div>

      {/* Horizontal Scrollable Quick Functions Ribbon (Barra de Desplazamiento de Funciones) */}
      <div className="w-full bg-emerald-50/50 border-t border-emerald-100/70 px-1 sm:px-2 py-1.5 relative group">
        <div className="max-w-6xl mx-auto flex items-center gap-1 relative">
          
          {/* Scroll Left Arrow Button */}
          {canScrollLeft && (
            <button
              type="button"
              onClick={() => scroll('left')}
              className="absolute left-0 z-10 p-1.5 rounded-full bg-white/90 shadow-md border border-emerald-200 text-emerald-800 hover:bg-emerald-100 transition-all cursor-pointer flex items-center justify-center -ml-1"
              aria-label="Desplazar hacia la izquierda"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          )}

          {/* Scrollable Container with all features */}
          <div
            ref={scrollContainerRef}
            id="quick-tools-scroll-ribbon"
            className="flex items-center gap-2 overflow-x-auto scroll-smooth py-1 px-2 no-scrollbar scrollbar-thin scrollbar-thumb-emerald-300 scrollbar-track-emerald-50 w-full"
            style={{ WebkitOverflowScrolling: 'touch' }}
          >
            {/* 1. Audio Guide & Metronome */}
            {onOpenAudioGuide && (
              <button
                type="button"
                onClick={onOpenAudioGuide}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100/90 text-purple-800 border border-purple-200 text-xs font-bold transition-all shadow-2xs whitespace-nowrap flex-shrink-0 cursor-pointer active:scale-95"
                title="Guía de Audio en Voz Alta y Metrónomo RCP"
              >
                <div className="w-6 h-6 rounded-lg bg-purple-100 flex items-center justify-center text-purple-700">
                  <Volume2 className="w-3.5 h-3.5 animate-pulse" />
                </div>
                <span>Audio Guía & Metrónomo</span>
              </button>
            )}

            {/* 2. First Aid Kit */}
            {onOpenFirstAidKit && (
              <button
                type="button"
                onClick={onOpenFirstAidKit}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100/90 text-teal-800 border border-teal-200 text-xs font-bold transition-all shadow-2xs whitespace-nowrap flex-shrink-0 cursor-pointer active:scale-95"
                title="Auditoría del Botiquín de Primeros Auxilios"
              >
                <div className="w-6 h-6 rounded-lg bg-teal-100 flex items-center justify-center text-teal-700">
                  <PackageCheck className="w-3.5 h-3.5" />
                </div>
                <span>Botiquín Inteligente</span>
              </button>
            )}

            {/* 3. Hospitals Locator */}
            {onOpenHospitals && (
              <button
                type="button"
                onClick={onOpenHospitals}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-50 hover:bg-red-100/90 text-red-800 border border-red-200 text-xs font-bold transition-all shadow-2xs whitespace-nowrap flex-shrink-0 cursor-pointer active:scale-95"
                title="Hospitales y Urgencias Cercanas"
              >
                <div className="w-6 h-6 rounded-lg bg-red-100 flex items-center justify-center text-red-700">
                  <Building2 className="w-3.5 h-3.5" />
                </div>
                <span>Hospitales Cercanos</span>
              </button>
            )}

            {/* 4. Medical ID ICE */}
            {onOpenMedicalId && (
              <button
                type="button"
                onClick={onOpenMedicalId}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100/90 text-emerald-850 border border-emerald-200 text-xs font-bold transition-all shadow-2xs whitespace-nowrap flex-shrink-0 cursor-pointer active:scale-95"
                title="Ficha Médica de Rescate (ICE) y Código QR"
              >
                <div className="w-6 h-6 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-700">
                  <FileHeart className="w-3.5 h-3.5" />
                </div>
                <span>Ficha ICE & QR</span>
              </button>
            )}

            {/* 5. Pediatric Dose Calculator */}
            {onOpenPediatric && (
              <button
                type="button"
                onClick={onOpenPediatric}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-pink-50 hover:bg-pink-100/90 text-pink-800 border border-pink-200 text-xs font-bold transition-all shadow-2xs whitespace-nowrap flex-shrink-0 cursor-pointer active:scale-95"
                title="Calculadora Pediátrica de Dosis & Signos Vitales"
              >
                <div className="w-6 h-6 rounded-lg bg-pink-100 flex items-center justify-center text-pink-700">
                  <Baby className="w-3.5 h-3.5" />
                </div>
                <span>Calculadora Pediátrica</span>
              </button>
            )}

            {/* 6. Vital Signs & Tourniquet Tracker */}
            {onOpenVitalSigns && (
              <button
                type="button"
                onClick={onOpenVitalSigns}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100/90 text-rose-800 border border-rose-200 text-xs font-bold transition-all shadow-2xs whitespace-nowrap flex-shrink-0 cursor-pointer active:scale-95"
                title="Signos Vitales y Control Clínico de Torniquete"
              >
                <div className="w-6 h-6 rounded-lg bg-rose-100 flex items-center justify-center text-rose-700">
                  <Activity className="w-3.5 h-3.5 animate-pulse" />
                </div>
                <span>Signos Vitales & Torniquete</span>
              </button>
            )}

            {/* 7. Veterinary & Animal Emergency */}
            {onOpenVeterinary && (
              <button
                type="button"
                onClick={onOpenVeterinary}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100/90 text-teal-900 border border-teal-200 text-xs font-bold transition-all shadow-2xs whitespace-nowrap flex-shrink-0 cursor-pointer active:scale-95"
                title="Primeros Auxilios Veterinarios & Urgencias de Mascotas"
              >
                <div className="w-6 h-6 rounded-lg bg-teal-100 flex items-center justify-center text-teal-700">
                  <Dog className="w-3.5 h-3.5" />
                </div>
                <span>Veterinarias & Mascotas</span>
              </button>
            )}

            {/* 6. Rescue Beacon & SOS Siren */}
            {onOpenRescueBeacon && (
              <button
                type="button"
                onClick={onOpenRescueBeacon}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100/90 text-amber-900 border border-amber-200 text-xs font-bold transition-all shadow-2xs whitespace-nowrap flex-shrink-0 cursor-pointer active:scale-95"
                title="Sirena Acústica & Baliza Óptica SOS"
              >
                <div className="w-6 h-6 rounded-lg bg-amber-100 flex items-center justify-center text-amber-700">
                  <Radio className="w-3.5 h-3.5" />
                </div>
                <span>Baliza & Sirena SOS</span>
              </button>
            )}

            {/* 7. Emergency Simulator */}
            {onOpenEmergencySimulator && (
              <button
                type="button"
                onClick={onOpenEmergencySimulator}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100/90 text-emerald-900 border border-emerald-300 text-xs font-bold transition-all shadow-2xs whitespace-nowrap flex-shrink-0 cursor-pointer active:scale-95"
                title="Simulador de Emergencias Clínicas Interactivo"
              >
                <div className="w-6 h-6 rounded-lg bg-emerald-200 flex items-center justify-center text-emerald-800">
                  <Stethoscope className="w-3.5 h-3.5" />
                </div>
                <span>Simulador Clínico</span>
              </button>
            )}

            {/* 8. Disaster Survival Guide */}
            {onOpenDisasterGuide && (
              <button
                type="button"
                onClick={onOpenDisasterGuide}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100/90 text-amber-900 border border-amber-300 text-xs font-bold transition-all shadow-2xs whitespace-nowrap flex-shrink-0 cursor-pointer active:scale-95"
                title="Guía de Desastres Naturales & Mochila 72h"
              >
                <div className="w-6 h-6 rounded-lg bg-amber-200 flex items-center justify-center text-amber-800">
                  <ShieldAlert className="w-3.5 h-3.5" />
                </div>
                <span>Desastres & Sismos</span>
              </button>
            )}

            {/* 9. Multilingual Medical Translator */}
            {onOpenMedicalTranslator && (
              <button
                type="button"
                onClick={onOpenMedicalTranslator}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100/90 text-blue-900 border border-blue-300 text-xs font-bold transition-all shadow-2xs whitespace-nowrap flex-shrink-0 cursor-pointer active:scale-95"
                title="Traductor Médico de Emergencia con Audio TTS"
              >
                <div className="w-6 h-6 rounded-lg bg-blue-200 flex items-center justify-center text-blue-800">
                  <Languages className="w-3.5 h-3.5" />
                </div>
                <span>Traductor Médico TTS</span>
              </button>
            )}

            {/* 10. First Aid Quiz & Scenarios */}
            {onOpenQuiz && (
              <button
                type="button"
                onClick={onOpenQuiz}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100/90 text-indigo-800 border border-indigo-200 text-xs font-bold transition-all shadow-2xs whitespace-nowrap flex-shrink-0 cursor-pointer active:scale-95"
                title="Quiz y Simulador de Primeros Auxilios"
              >
                <div className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-700">
                  <GraduationCap className="w-3.5 h-3.5" />
                </div>
                <span>Quiz Rápido</span>
              </button>
            )}

            {/* 11. Paramedic Handover Form (MIST / SAMPLE) */}
            {onOpenHandover && (
              <button
                type="button"
                onClick={onOpenHandover}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100/90 text-blue-800 border border-blue-200 text-xs font-bold transition-all shadow-2xs whitespace-nowrap flex-shrink-0 cursor-pointer active:scale-95"
                title="Ficha Clínica de Entrega a Paramédicos (MIST)"
              >
                <div className="w-6 h-6 rounded-lg bg-blue-100 flex items-center justify-center text-blue-700">
                  <Stethoscope className="w-3.5 h-3.5" />
                </div>
                <span>Entrega Paramédicos</span>
              </button>
            )}

            {/* 12. Emergency Posters & Infographics */}
            {onOpenPosters && (
              <button
                type="button"
                onClick={onOpenPosters}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200/90 text-slate-800 border border-slate-200 text-xs font-bold transition-all shadow-2xs whitespace-nowrap flex-shrink-0 cursor-pointer active:scale-95"
                title="Afiches e Infografías de Emergencia"
              >
                <div className="w-6 h-6 rounded-lg bg-slate-200 flex items-center justify-center text-slate-700">
                  <FileText className="w-3.5 h-3.5" />
                </div>
                <span>Afiches Imprimibles</span>
              </button>
            )}
          </div>

          {/* Scroll Right Arrow Button */}
          {canScrollRight && (
            <button
              type="button"
              onClick={() => scroll('right')}
              className="absolute right-0 z-10 p-1.5 rounded-full bg-white/90 shadow-md border border-emerald-200 text-emerald-800 hover:bg-emerald-100 transition-all cursor-pointer flex items-center justify-center -mr-1"
              aria-label="Desplazar hacia la derecha"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          )}

        </div>

        {/* Scroll Bar Track Indicator */}
        <div className="max-w-xs mx-auto mt-1 flex items-center justify-center gap-1.5 text-[10px] text-slate-400 font-medium sm:hidden">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>Desliza para ver más funciones</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        </div>
      </div>
    </header>
  );
};
