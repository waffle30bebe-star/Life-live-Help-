import React, { useState, useEffect } from 'react';
import { 
  Navbar 
} from './components/Navbar';
import { 
  CaptureModule 
} from './components/CaptureModule';
import { 
  AnalysisResultView 
} from './components/AnalysisResultView';
import { 
  EmergencySOSModal 
} from './components/EmergencySOSModal';
import { 
  DynamicQuestionnaireModal 
} from './components/DynamicQuestionnaireModal';
import { 
  FaunaGuideModal 
} from './components/FaunaGuideModal';
import { 
  FirstAidQuickRef 
} from './components/FirstAidQuickRef';
import { 
  DonationModal 
} from './components/DonationModal';
import { 
  ClinicalHistoryModal 
} from './components/ClinicalHistoryModal';
import { 
  LifeHelperChat 
} from './components/LifeHelperChat';
import { 
  PrivacyTermsModal 
} from './components/PrivacyTermsModal';
import { 
  HospitalLocatorModal 
} from './components/HospitalLocatorModal';
import { 
  MedicalIdModal 
} from './components/MedicalIdModal';
import { 
  WoundEvolutionModal 
} from './components/WoundEvolutionModal';
import { 
  MedicalStandardsModal 
} from './components/MedicalStandardsModal';
import { 
  AudioGuideModal 
} from './components/AudioGuideModal';
import { 
  FirstAidKitModal 
} from './components/FirstAidKitModal';
import { 
  EmergencyPosterModal 
} from './components/EmergencyPosterModal';
import { 
  PediatricCalculatorModal 
} from './components/PediatricCalculatorModal';
import { 
  RescueBeaconModal 
} from './components/RescueBeaconModal';
import { 
  FirstAidQuizModal 
} from './components/FirstAidQuizModal';
import { 
  ParamedicHandoverModal 
} from './components/ParamedicHandoverModal';
import { 
  VitalSignsTrackerModal 
} from './components/VitalSignsTrackerModal';
import { 
  VeterinaryEmergencyModal 
} from './components/VeterinaryEmergencyModal';
import { 
  DisasterGuideModal 
} from './components/DisasterGuideModal';
import { 
  MedicalTranslatorModal 
} from './components/MedicalTranslatorModal';
import { 
  EmergencySimulatorModal 
} from './components/EmergencySimulatorModal';
import { 
  AuthModal 
} from './components/AuthModal';
import { 
  UserProfileModal 
} from './components/UserProfileModal';
import { 
  PWAInstallPrompt 
} from './components/PWAInstallPrompt';
import { 
  auth, 
  onAuthStateChanged, 
  User 
} from './lib/firebase';
import { 
  saveHistoryRecordToFirestore, 
  getHistoryRecordsFromFirestore 
} from './lib/firestoreSync';
import { 
  BottomNav, 
  ActiveTab 
} from './components/BottomNav';
import { 
  ShieldCheck, 
  Lock, 
  Wifi, 
  WifiOff, 
  Building2, 
  FileHeart, 
  Award, 
  TrendingUp, 
  FileText,
  Volume2,
  PackageCheck,
  QrCode,
  Baby,
  Radio,
  GraduationCap,
  Stethoscope
} from 'lucide-react';
import { 
  AnalysisResult, 
  Language,
  ClinicalHistoryRecord
} from './types';
import { 
  TRANSLATIONS 
} from './i18n/translations';

const STORAGE_KEYS = {
  LANG: 'life_live_lang_v1',
  LAST_ANALYSIS: 'life_live_last_analysis_v1',
  HAS_DONATED: 'life_live_has_donated_v1',
  CLINICAL_HISTORY: 'life_live_clinical_history_v1',
};

const VALID_LANGS: Language[] = ['es', 'en', 'pt', 'fr', 'de', 'it', 'ja', 'zh', 'ru', 'ar', 'hi'];

export default function App() {
  // Multilingual State (Default Spanish 'es')
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.LANG) as Language;
    return saved && VALID_LANGS.includes(saved) ? saved : 'es';
  });

  // Active Bottom Tab
  const [activeTab, setActiveTab] = useState<ActiveTab>('scanner');

  // Active Analysis State
  const [currentAnalysis, setCurrentAnalysis] = useState<AnalysisResult | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.LAST_ANALYSIS);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Clinical History Records State
  const [historyRecords, setHistoryRecords] = useState<ClinicalHistoryRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CLINICAL_HISTORY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  // Authentication State
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  // Modals Open/Close States
  const [isSOSOpen, setIsSOSOpen] = useState(false);
  const [isQuestionnaireOpen, setIsQuestionnaireOpen] = useState(false);
  const [isFaunaModalOpen, setIsFaunaModalOpen] = useState(false);
  const [isFirstAidModalOpen, setIsFirstAidModalOpen] = useState(false);
  const [isDonationModalOpen, setIsDonationModalOpen] = useState(false);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
  const [isPrivacyTermsOpen, setIsPrivacyTermsOpen] = useState(false);
  const [privacyInitialTab, setPrivacyInitialTab] = useState<'privacy' | 'terms' | 'ethics'>('privacy');
  const [isHospitalLocatorOpen, setIsHospitalLocatorOpen] = useState(false);
  const [isMedicalIdOpen, setIsMedicalIdOpen] = useState(false);
  const [isWoundEvolutionOpen, setIsWoundEvolutionOpen] = useState(false);
  const [isStandardsOpen, setIsStandardsOpen] = useState(false);
  const [isAudioGuideOpen, setIsAudioGuideOpen] = useState(false);
  const [isFirstAidKitOpen, setIsFirstAidKitOpen] = useState(false);
  const [isPostersOpen, setIsPostersOpen] = useState(false);
  const [isPediatricCalculatorOpen, setIsPediatricCalculatorOpen] = useState(false);
  const [isVitalSignsOpen, setIsVitalSignsOpen] = useState(false);
  const [isVeterinaryOpen, setIsVeterinaryOpen] = useState(false);
  const [isRescueBeaconOpen, setIsRescueBeaconOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isHandoverOpen, setIsHandoverOpen] = useState(false);
  const [isDisasterGuideOpen, setIsDisasterGuideOpen] = useState(false);
  const [isMedicalTranslatorOpen, setIsMedicalTranslatorOpen] = useState(false);
  const [isSimulatorOpen, setIsSimulatorOpen] = useState(false);
  const [isHighContrast, setIsHighContrast] = useState<boolean>(() => {
    return localStorage.getItem('life_helper_high_contrast') === 'true';
  });
  const [selectedFaunaId, setSelectedFaunaId] = useState<string | null>(null);

  // Donor Status
  const [hasDonated, setHasDonated] = useState<boolean>(() => {
    return localStorage.getItem(STORAGE_KEYS.HAS_DONATED) === 'true';
  });

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Firebase Auth State Listener & History Synchronization
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        try {
          const remoteRecords = await getHistoryRecordsFromFirestore(user.uid);
          if (remoteRecords && remoteRecords.length > 0) {
            setHistoryRecords((prev) => {
              const ids = new Set(prev.map((p) => p.id));
              const combined = [...prev];
              for (const r of remoteRecords) {
                if (!ids.has(r.id)) {
                  combined.push(r);
                }
              }
              return combined.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
            });
          }
        } catch (e) {
          console.error('Error fetching remote history:', e);
        }
      }
    });
    return () => unsubscribe();
  }, []);

  // Save preferences
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LANG, lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('life_helper_high_contrast', isHighContrast ? 'true' : 'false');
  }, [isHighContrast]);

  useEffect(() => {
    if (currentAnalysis) {
      try {
        localStorage.setItem(STORAGE_KEYS.LAST_ANALYSIS, JSON.stringify(currentAnalysis));
      } catch {
        // quota limit
      }
    }
  }, [currentAnalysis]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CLINICAL_HISTORY, JSON.stringify(historyRecords));
    } catch {
      // storage quota handling
    }
  }, [historyRecords]);

  // Tab switcher handler
  const handleTabChange = (tab: ActiveTab) => {
    setActiveTab(tab);
    if (tab === 'history') {
      setIsHistoryModalOpen(true);
    } else if (tab === 'fauna') {
      setIsFaunaModalOpen(true);
    } else if (tab === 'firstaid') {
      setIsFirstAidModalOpen(true);
    } else if (tab === 'donations') {
      setIsDonationModalOpen(true);
    }
  };

  const handleAnalysisComplete = (res: AnalysisResult) => {
    setCurrentAnalysis(res);
    setActiveTab('scanner');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Automatically record into Clinical History
    const now = new Date();
    const newRecord: ClinicalHistoryRecord = {
      id: `scan_${Date.now()}`,
      type: 'TRIAGE_SCAN',
      timestamp: now.toISOString(),
      dateFormatted: now.toLocaleString(lang === 'es' ? 'es-MX' : 'en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      title: res.suspectedCause || 'Triaje de Lesión / Herida',
      summary: res.visualAssessment ? res.visualAssessment.slice(0, 160) + '...' : 'Análisis visual completado con IA',
      triageLevel: res.triageLevel,
      imageDataUrl: res.imageDataUrl,
      suspectedCause: res.suspectedCause,
      isFauna: res.isFaunaSuspected,
      faunaSpecies: res.faunaOrientation?.possibleSpecies,
      fullResult: res,
    };

    setHistoryRecords((prev) => [newRecord, ...prev]);

    if (currentUser?.uid) {
      saveHistoryRecordToFirestore(currentUser.uid, newRecord);
    }
  };

  const handleChatConsultationComplete = (query: string, reply: string) => {
    const now = new Date();
    const newRecord: ClinicalHistoryRecord = {
      id: `chat_${Date.now()}`,
      type: 'CHAT_CONSULTATION',
      timestamp: now.toISOString(),
      dateFormatted: now.toLocaleString(lang === 'es' ? 'es-MX' : 'en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      title: query.length > 45 ? query.slice(0, 45) + '...' : query,
      summary: reply.slice(0, 150) + '...',
      chatQuery: query,
      chatResponse: reply,
    };

    setHistoryRecords((prev) => [newRecord, ...prev]);

    if (currentUser?.uid) {
      saveHistoryRecordToFirestore(currentUser.uid, newRecord);
    }
  };

  const handleDeleteHistoryRecord = (id: string) => {
    setHistoryRecords((prev) => prev.filter((r) => r.id !== id));
  };

  const handleClearAllHistory = () => {
    setHistoryRecords([]);
    localStorage.removeItem(STORAGE_KEYS.CLINICAL_HISTORY);
  };

  const handleSelectHistoryRecord = (result: AnalysisResult) => {
    setCurrentAnalysis(result);
    setActiveTab('scanner');
    setIsHistoryModalOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetScan = () => {
    setCurrentAnalysis(null);
    localStorage.removeItem(STORAGE_KEYS.LAST_ANALYSIS);
  };

  const handleUpdateAnalysis = (updated: Partial<AnalysisResult>) => {
    setCurrentAnalysis((prev) => {
      if (!prev) return null;
      return { ...prev, ...updated };
    });
  };

  const handleDonationSuccess = (tierName: string, amount: number) => {
    setHasDonated(true);
    localStorage.setItem(STORAGE_KEYS.HAS_DONATED, 'true');
  };

  const handleSelectFauna = (faunaId: string) => {
    setSelectedFaunaId(faunaId);
    setIsFaunaModalOpen(true);
  };

  const openPrivacyModalWithTab = (tab: 'privacy' | 'terms' | 'ethics') => {
    setPrivacyInitialTab(tab);
    setIsPrivacyTermsOpen(true);
  };

  return (
    <div 
      id="life-live-help-app"
      className="min-h-screen bg-[#f4f7f4] text-slate-800 font-sans flex flex-col antialiased selection:bg-emerald-200 selection:text-emerald-900 pb-24 medical-grid-bg"
    >
      {/* Top Mobile Navbar with Quick Clinical Tools */}
      <Navbar
        currentLang={lang}
        onLanguageChange={setLang}
        onOpenSOS={() => setIsSOSOpen(true)}
        user={currentUser}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onOpenProfile={() => setIsProfileModalOpen(true)}
        onOpenHistory={() => setIsHistoryModalOpen(true)}
        onOpenHospitals={() => setIsHospitalLocatorOpen(true)}
        onOpenMedicalId={() => setIsMedicalIdOpen(true)}
        onOpenAudioGuide={() => setIsAudioGuideOpen(true)}
        onOpenFirstAidKit={() => setIsFirstAidKitOpen(true)}
        onOpenPosters={() => setIsPostersOpen(true)}
        onOpenPediatric={() => setIsPediatricCalculatorOpen(true)}
        onOpenVitalSigns={() => setIsVitalSignsOpen(true)}
        onOpenVeterinary={() => setIsVeterinaryOpen(true)}
        onOpenRescueBeacon={() => setIsRescueBeaconOpen(true)}
        onOpenQuiz={() => setIsQuizOpen(true)}
        onOpenHandover={() => setIsHandoverOpen(true)}
        onOpenDisasterGuide={() => setIsDisasterGuideOpen(true)}
        onOpenMedicalTranslator={() => setIsMedicalTranslatorOpen(true)}
        onOpenEmergencySimulator={() => setIsSimulatorOpen(true)}
        onToggleHighContrast={() => setIsHighContrast(!isHighContrast)}
        isHighContrast={isHighContrast}
        historyCount={historyRecords.length}
      />

      {/* Main Responsive Content Container */}
      <main className={`flex-1 w-full ${activeTab === 'lifehelper' ? 'max-w-4xl' : 'max-w-xl'} mx-auto px-3.5 sm:px-4 py-4 sm:py-6 flex flex-col transition-all duration-200`}>
        {!isOnline && (
          <div className="mb-4 p-3 bg-amber-500/15 border border-amber-400/40 rounded-2xl flex items-start gap-2.5 text-xs text-amber-900 shadow-sm animate-fade-in">
            <div className="w-6 h-6 rounded-lg bg-amber-100 flex items-center justify-center text-amber-800 flex-shrink-0 mt-0.5">
              <ShieldCheck className="w-4 h-4 text-amber-700" />
            </div>
            <div className="space-y-0.5">
              <p className="font-bold text-amber-950">
                Modo Fuera de Línea Activado (Service Worker Activo)
              </p>
              <p className="text-[11px] text-amber-900/90 leading-tight">
                No tienes conexión a internet, pero todas las <strong>Guías de Primeros Auxilios</strong>, <strong>Directorio de Fauna</strong>, <strong>Urgencias Veterinarias</strong>, <strong>Metrónomo RCP</strong> y tu <strong>Ficha ICE</strong> siguen 100% disponibles.
              </p>
            </div>
          </div>
        )}

        {activeTab === 'lifehelper' ? (
          <div className="flex-1 flex flex-col min-h-[560px]">
            <LifeHelperChat
              language={lang}
              onEmergencyCall={() => setIsSOSOpen(true)}
              onConsultationComplete={handleChatConsultationComplete}
              onNavigateToScan={() => {
                setCurrentAnalysis(null);
                setActiveTab('scan');
              }}
              onNavigateToFauna={() => setIsFaunaModalOpen(true)}
              onOpenHospitals={() => setIsHospitalLocatorOpen(true)}
              onOpenAudioGuide={() => setIsAudioGuideOpen(true)}
              onOpenFirstAidKit={() => setIsFirstAidKitOpen(true)}
            />
          </div>
        ) : currentAnalysis ? (
          <AnalysisResultView
            result={currentAnalysis}
            lang={lang}
            onOpenQuestionnaire={() => setIsQuestionnaireOpen(true)}
            onResetScan={handleResetScan}
            onSelectFaunaDetails={handleSelectFauna}
            onOpenWoundEvolution={() => setIsWoundEvolutionOpen(true)}
            onOpenHospitals={() => setIsHospitalLocatorOpen(true)}
            onOpenStandards={() => setIsStandardsOpen(true)}
          />
        ) : (
          <CaptureModule
            lang={lang}
            onAnalysisComplete={handleAnalysisComplete}
            isAnalyzing={isAnalyzing}
            setIsAnalyzing={setIsAnalyzing}
            onEmergencyCall={() => setIsSOSOpen(true)}
          />
        )}

        {/* Reliability & Privacy Assurance Footer */}
        <div className="mt-8 pt-6 border-t border-emerald-200/80 text-center space-y-3.5">
          {/* Trust badges */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-semibold text-slate-600">
            <span className="px-2.5 py-1 rounded-full bg-emerald-100/90 text-emerald-900 border border-emerald-300/80 flex items-center gap-1.5 shadow-2xs">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
              {isOnline ? '🟢 En línea • IA Lista' : '🟠 Sin Conexión • Guías Listas'}
            </span>

            <button
              type="button"
              onClick={() => setIsStandardsOpen(true)}
              className="px-2.5 py-1 rounded-full bg-white text-slate-700 border border-slate-200 hover:border-emerald-300 flex items-center gap-1 shadow-2xs transition-colors cursor-pointer"
            >
              <Award className="w-3.5 h-3.5 text-emerald-700" />
              <span>Fuentes Médicas OMS/AHA</span>
            </button>

            <button
              type="button"
              onClick={() => openPrivacyModalWithTab('privacy')}
              className="px-2.5 py-1 rounded-full bg-white text-slate-700 border border-slate-200 hover:border-emerald-300 flex items-center gap-1 shadow-2xs transition-colors cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5 text-emerald-700" />
              <span>100% On-Device / Privado</span>
            </button>
          </div>

          {/* Quick Utility Links */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs font-bold text-slate-600">
            <button
              type="button"
              onClick={() => setIsAudioGuideOpen(true)}
              className="hover:text-emerald-700 transition-colors cursor-pointer flex items-center gap-1"
            >
              <Volume2 className="w-3.5 h-3.5 text-purple-600" />
              <span>Audio Guía & Metrónomo</span>
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => setIsFirstAidKitOpen(true)}
              className="hover:text-emerald-700 transition-colors cursor-pointer flex items-center gap-1"
            >
              <PackageCheck className="w-3.5 h-3.5 text-teal-600" />
              <span>Auditoría Botiquín</span>
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => setIsPostersOpen(true)}
              className="hover:text-emerald-700 transition-colors cursor-pointer flex items-center gap-1"
            >
              <QrCode className="w-3.5 h-3.5 text-indigo-600" />
              <span>Carteles & QR Imprimibles</span>
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => setIsHospitalLocatorOpen(true)}
              className="hover:text-emerald-700 transition-colors cursor-pointer flex items-center gap-1"
            >
              <Building2 className="w-3.5 h-3.5 text-red-600" />
              <span>Hospitales & Antídotos</span>
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => setIsMedicalIdOpen(true)}
              className="hover:text-emerald-700 transition-colors cursor-pointer flex items-center gap-1"
            >
              <FileHeart className="w-3.5 h-3.5 text-emerald-700" />
              <span>Ficha Médica ICE</span>
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => setIsWoundEvolutionOpen(true)}
              className="hover:text-emerald-700 transition-colors cursor-pointer flex items-center gap-1"
            >
              <TrendingUp className="w-3.5 h-3.5 text-emerald-700" />
              <span>Evolución de Heridas</span>
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => setIsPediatricCalculatorOpen(true)}
              className="hover:text-pink-700 transition-colors cursor-pointer flex items-center gap-1"
            >
              <Baby className="w-3.5 h-3.5 text-pink-600" />
              <span>Calculadora Pediátrica</span>
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => setIsSimulatorOpen(true)}
              className="hover:text-emerald-700 transition-colors cursor-pointer flex items-center gap-1"
            >
              <Stethoscope className="w-3.5 h-3.5 text-emerald-600" />
              <span>Simulador Clínico</span>
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => setIsDisasterGuideOpen(true)}
              className="hover:text-amber-700 transition-colors cursor-pointer flex items-center gap-1"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
              <span>Desastres & Sismos</span>
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => setIsMedicalTranslatorOpen(true)}
              className="hover:text-blue-700 transition-colors cursor-pointer flex items-center gap-1"
            >
              <FileText className="w-3.5 h-3.5 text-blue-600" />
              <span>Traductor Médico TTS</span>
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => setIsRescueBeaconOpen(true)}
              className="hover:text-amber-700 transition-colors cursor-pointer flex items-center gap-1"
            >
              <Radio className="w-3.5 h-3.5 text-amber-600" />
              <span>Baliza SOS & Sirena</span>
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => setIsQuizOpen(true)}
              className="hover:text-emerald-700 transition-colors cursor-pointer flex items-center gap-1"
            >
              <GraduationCap className="w-3.5 h-3.5 text-emerald-700" />
              <span>Quiz Rápido</span>
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => setIsHandoverOpen(true)}
              className="hover:text-blue-700 transition-colors cursor-pointer flex items-center gap-1"
            >
              <Stethoscope className="w-3.5 h-3.5 text-blue-600" />
              <span>Entrega a Paramédicos</span>
            </button>
          </div>

          {/* Legal Links */}
          <div className="flex items-center justify-center gap-4 text-[11px] text-slate-500 font-medium pt-1">
            <button
              type="button"
              onClick={() => openPrivacyModalWithTab('privacy')}
              className="hover:underline hover:text-emerald-800 cursor-pointer"
            >
              Políticas de Privacidad
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => openPrivacyModalWithTab('terms')}
              className="hover:underline hover:text-emerald-800 cursor-pointer"
            >
              Términos de Uso y Deslinde
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => openPrivacyModalWithTab('ethics')}
              className="hover:underline hover:text-emerald-800 cursor-pointer"
            >
              Ética de IA Médica
            </button>
          </div>

          <p className="text-[10.5px] text-slate-400 max-w-sm mx-auto leading-normal">
            Life Live Help es una herramienta comunitaria de orientación y primeros auxilios. En casos de asfixia o paro, active el 911 de inmediato.
          </p>
        </div>
      </main>

      {/* Mobile Fixed Bottom Navigation Bar */}
      <BottomNav
        activeTab={activeTab}
        onTabChange={handleTabChange}
        lang={lang}
      />

      {/* Clinical Consultation History Modal */}
      <ClinicalHistoryModal
        isOpen={isHistoryModalOpen}
        onClose={() => {
          setIsHistoryModalOpen(false);
          setActiveTab('scanner');
        }}
        lang={lang}
        records={historyRecords}
        onSelectRecord={handleSelectHistoryRecord}
        onDeleteRecord={handleDeleteHistoryRecord}
        onClearAllRecords={handleClearAllHistory}
      />

      {/* Privacy Policy, Terms of Use & Medical Ethics Modal */}
      <PrivacyTermsModal
        isOpen={isPrivacyTermsOpen}
        onClose={() => setIsPrivacyTermsOpen(false)}
        lang={lang}
        initialTab={privacyInitialTab}
      />

      {/* Hospital & Poison Control Centers Locator Modal */}
      <HospitalLocatorModal
        isOpen={isHospitalLocatorOpen}
        onClose={() => setIsHospitalLocatorOpen(false)}
        lang={lang}
      />

      {/* Medical ID ICE Card Modal */}
      <MedicalIdModal
        isOpen={isMedicalIdOpen}
        onClose={() => setIsMedicalIdOpen(false)}
        lang={lang}
        user={currentUser}
      />

      {/* Wound Evolution Time-lapse Tracker Modal */}
      <WoundEvolutionModal
        isOpen={isWoundEvolutionOpen}
        onClose={() => setIsWoundEvolutionOpen(false)}
        lang={lang}
        currentAnalysis={currentAnalysis}
      />

      {/* Medical Standards & Clinical Sources Modal */}
      <MedicalStandardsModal
        isOpen={isStandardsOpen}
        onClose={() => setIsStandardsOpen(false)}
        lang={lang}
      />

      {/* Audio Guide & Metronome Modal */}
      <AudioGuideModal
        isOpen={isAudioGuideOpen}
        onClose={() => setIsAudioGuideOpen(false)}
        lang={lang}
      />

      {/* First Aid Kit Checklist Modal */}
      <FirstAidKitModal
        isOpen={isFirstAidKitOpen}
        onClose={() => setIsFirstAidKitOpen(false)}
        lang={lang}
      />

      {/* Emergency Printable Posters and QR Modal */}
      <EmergencyPosterModal
        isOpen={isPostersOpen}
        onClose={() => setIsPostersOpen(false)}
        lang={lang}
      />

      {/* PWA Install on Home Screen Notification */}
      <PWAInstallPrompt lang={lang} />

      {/* Emergency SOS Dialer Modal */}
      <EmergencySOSModal
        isOpen={isSOSOpen}
        onClose={() => setIsSOSOpen(false)}
        lang={lang}
      />

      {/* Dynamic Questionnaire Follow-up Modal */}
      {currentAnalysis && (
        <DynamicQuestionnaireModal
          isOpen={isQuestionnaireOpen}
          onClose={() => setIsQuestionnaireOpen(false)}
          result={currentAnalysis}
          lang={lang}
          onUpdateAnalysis={handleUpdateAnalysis}
        />
      )}

      {/* Specialized Fauna Identifier & Antivenom Guide */}
      <FaunaGuideModal
        isOpen={isFaunaModalOpen}
        onClose={() => {
          setIsFaunaModalOpen(false);
          setActiveTab('scanner');
        }}
        lang={lang}
        preselectedFaunaId={selectedFaunaId}
      />

      {/* Offline First Aid Quick Reference Manual */}
      <FirstAidQuickRef
        isOpen={isFirstAidModalOpen}
        onClose={() => {
          setIsFirstAidModalOpen(false);
          setActiveTab('scanner');
        }}
        lang={lang}
      />

      {/* Community Donation & Sustainability Modal */}
      <DonationModal
        isOpen={isDonationModalOpen}
        onClose={() => {
          setIsDonationModalOpen(false);
          setActiveTab('scanner');
        }}
        lang={lang}
        hasDonated={hasDonated}
        onDonationSuccess={handleDonationSuccess}
      />

      {/* Pediatric Dose & Vitals Calculator Modal */}
      <PediatricCalculatorModal
        isOpen={isPediatricCalculatorOpen}
        onClose={() => setIsPediatricCalculatorOpen(false)}
        lang={lang}
      />

      {/* Rescue Acoustic Siren & Optical SOS Beacon Modal */}
      <RescueBeaconModal
        isOpen={isRescueBeaconOpen}
        onClose={() => setIsRescueBeaconOpen(false)}
        lang={lang}
      />

      {/* Interactive 3-Minute First Aid Quiz & Scenarios */}
      <FirstAidQuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        lang={lang}
      />

      {/* Pre-Hospital Paramedic Handover Form Modal */}
      <ParamedicHandoverModal
        isOpen={isHandoverOpen}
        onClose={() => setIsHandoverOpen(false)}
        lang={lang}
      />

      {/* Vital Signs & Tourniquet Tracker Modal */}
      <VitalSignsTrackerModal
        isOpen={isVitalSignsOpen}
        onClose={() => setIsVitalSignsOpen(false)}
        lang={lang}
      />

      {/* Veterinary & Pet First Aid Modal */}
      <VeterinaryEmergencyModal
        isOpen={isVeterinaryOpen}
        onClose={() => setIsVeterinaryOpen(false)}
        lang={lang}
      />

      {/* Disaster Guide & 72h Survival Backpack Modal */}
      <DisasterGuideModal
        isOpen={isDisasterGuideOpen}
        onClose={() => setIsDisasterGuideOpen(false)}
        lang={lang}
      />

      {/* Multilingual Medical Translator with Audio TTS Modal */}
      <MedicalTranslatorModal
        isOpen={isMedicalTranslatorOpen}
        onClose={() => setIsMedicalTranslatorOpen(false)}
        lang={lang}
      />

      {/* Interactive Clinical Emergency Simulator Modal */}
      <EmergencySimulatorModal
        isOpen={isSimulatorOpen}
        onClose={() => setIsSimulatorOpen(false)}
        lang={lang}
      />

      {/* Real Firebase User Authentication Modal (Login / Register / Reset) */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        lang={lang}
      />

      {/* User Profile & Account Management Modal */}
      <UserProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        user={currentUser}
        lang={lang}
        onOpenMedicalId={() => setIsMedicalIdOpen(true)}
        onOpenHistory={() => setIsHistoryModalOpen(true)}
        historyCount={historyRecords.length}
      />
    </div>
  );
}

