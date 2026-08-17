import React, { useState } from 'react';
import { 
  X, 
  Globe, 
  Volume2, 
  VolumeX, 
  Languages, 
  HeartHandshake, 
  AlertCircle, 
  ShieldAlert, 
  Check, 
  Copy,
  Sparkles
} from 'lucide-react';
import { Language } from '../types';

interface MedicalTranslatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

type TargetLang = 'en' | 'pt' | 'fr' | 'de' | 'it' | 'es';

interface PhraseItem {
  id: string;
  category: 'calm' | 'pain' | 'allergies' | 'vitals' | 'contact';
  es: string;
  translations: Record<TargetLang, string>;
  voiceLangCode: Record<TargetLang, string>;
}

const PHRASES: PhraseItem[] = [
  // Calm & Reassurance
  {
    id: 'help_on_way',
    category: 'calm',
    es: 'La ambulancia y la ayuda médica ya vienen en camino. Mantén la calma.',
    translations: {
      es: 'La ambulancia y la ayuda médica ya vienen en camino. Mantén la calma.',
      en: 'The ambulance and medical help are on the way. Stay calm.',
      pt: 'A ambulância e o socorro médico já estão a caminho. Mantenha a calma.',
      fr: 'L’ambulance et les secours médicaux arrivent. Restez calme.',
      de: 'Der Krankenwagen und die medizinische Hilfe sind unterwegs. Bleiben Sie ruhig.',
      it: 'L’ambulanza e i soccorsi medici stanno arrivando. Mantieni la calma.',
    },
    voiceLangCode: { es: 'es-ES', en: 'en-US', pt: 'pt-BR', fr: 'fr-FR', de: 'de-DE', it: 'it-IT' }
  },
  {
    id: 'do_not_move_neck',
    category: 'calm',
    es: 'Por favor, no muevas el cuello ni la cabeza. Quédate quieto.',
    translations: {
      es: 'Por favor, no muevas el cuello ni la cabeza. Quédate quieto.',
      en: 'Please do not move your neck or head. Stay still.',
      pt: 'Por favor, não mova o pescoço nem a cabeça. Fique imóvel.',
      fr: 'S’il vous plaît, ne bougez pas le cou ni la tête. Restez immobile.',
      de: 'Bitte bewegen Sie weder Hals noch Kopf. Bleiben Sie still liegen.',
      it: 'Per favore, non muovere il collo né la testa. Rimani fermo.',
    },
    voiceLangCode: { es: 'es-ES', en: 'en-US', pt: 'pt-BR', fr: 'fr-FR', de: 'de-DE', it: 'it-IT' }
  },
  {
    id: 'breathe_slowly',
    category: 'calm',
    es: 'Respira despacio y profundo conmigo. Inhala... exhala.',
    translations: {
      es: 'Respira despacio y profundo conmigo. Inhala... exhala.',
      en: 'Breathe slowly and deeply with me. Inhale... exhale.',
      pt: 'Respire devagar e profundamente comigo. Inspira... expira.',
      fr: 'Respirez lentement et profondément avec moi. Inspirez... expirez.',
      de: 'Atmen Sie langsam und tief mit mir. Einatmen... ausatmen.',
      it: 'Respira lentamente e profondamente con me. Inspira... espira.',
    },
    voiceLangCode: { es: 'es-ES', en: 'en-US', pt: 'pt-BR', fr: 'fr-FR', de: 'de-DE', it: 'it-IT' }
  },

  // Pain & Assessment
  {
    id: 'where_does_it_hurt',
    category: 'pain',
    es: '¿Dónde te duele exactamente? Por favor, señala con un dedo.',
    translations: {
      es: '¿Dónde te duele exactamente? Por favor, señala con un dedo.',
      en: 'Where exactly does it hurt? Please point with one finger.',
      pt: 'Onde dói exatamente? Por favor, aponte com um dedo.',
      fr: 'Où avez-vous mal exactement ? S’il vous plaît, montrez du doigt.',
      de: 'Wo genau tut es weh? Bitte zeigen Sie mit einem Finger darauf.',
      it: 'Dove fa male esattamente? Per favore, indica con un dito.',
    },
    voiceLangCode: { es: 'es-ES', en: 'en-US', pt: 'pt-BR', fr: 'fr-FR', de: 'de-DE', it: 'it-IT' }
  },
  {
    id: 'pain_scale',
    category: 'pain',
    es: 'Del 1 al 10, ¿qué tan fuerte es el dolor? (10 es insoportable).',
    translations: {
      es: 'Del 1 al 10, ¿qué tan fuerte es el dolor? (10 es insoportable).',
      en: 'On a scale from 1 to 10, how severe is the pain? (10 is worst).',
      pt: 'De 1 a 10, qual é a intensidade da dor? (10 é insuportável).',
      fr: 'De 1 à 10, à quel point la douleur est-elle forte ? (10 = insupportable).',
      de: 'Auf einer Skala von 1 bis 10, wie stark sind die Schmerzen?',
      it: 'Da 1 a 10, quanto è forte il dolore? (10 è insopportabile).',
    },
    voiceLangCode: { es: 'es-ES', en: 'en-US', pt: 'pt-BR', fr: 'fr-FR', de: 'de-DE', it: 'it-IT' }
  },
  {
    id: 'can_you_feel_feet',
    category: 'pain',
    es: '¿Sientes tus dedos de los pies y de las manos?',
    translations: {
      es: '¿Sientes tus dedos de los pies y de las manos?',
      en: 'Can you feel your toes and fingers?',
      pt: 'Você sente os dedos dos pés e das mãos?',
      fr: 'Ressentez-vous vos orteils et vos doigts ?',
      de: 'Spüren Sie Ihre Zehen und Finger?',
      it: 'Senti le dita dei piedi e delle mani?',
    },
    voiceLangCode: { es: 'es-ES', en: 'en-US', pt: 'pt-BR', fr: 'fr-FR', de: 'de-DE', it: 'it-IT' }
  },

  // Allergies & Medical History (SAMPLE)
  {
    id: 'allergies_question',
    category: 'allergies',
    es: '¿Tienes alergia a algún medicamento, penicilina o látex?',
    translations: {
      es: '¿Tienes alergia a algún medicamento, penicilina o látex?',
      en: 'Are you allergic to any medications, penicillin, or latex?',
      pt: 'Você tem alergia a algum medicamento, penicilina ou látex?',
      fr: 'Êtes-vous allergique à des médicaments, à la pénicilline ou au latex ?',
      de: 'Sind Sie allergisch gegen Medikamente, Penicillin oder Latex?',
      it: 'Sei allergico a farmaci, penicillina o lattice?',
    },
    voiceLangCode: { es: 'es-ES', en: 'en-US', pt: 'pt-BR', fr: 'fr-FR', de: 'de-DE', it: 'it-IT' }
  },
  {
    id: 'chronic_conditions',
    category: 'allergies',
    es: '¿Padeces de diabetes, asma, epilepsia o problemas del corazón?',
    translations: {
      es: '¿Padeces de diabetes, asma, epilepsia o problemas del corazón?',
      en: 'Do you have diabetes, asthma, epilepsy, or a heart condition?',
      pt: 'Você tem diabetes, asma, epilepsia ou problemas cardíacos?',
      fr: 'Avez-vous du diabète, de l’asthme, de l’épilepsie ou des problèmes cardiaques ?',
      de: 'Haben Sie Diabetes, Asthma, Epilepsie oder Herzprobleme?',
      it: 'Soffri di diabete, asma, epilessia o problemi cardiaci?',
    },
    voiceLangCode: { es: 'es-ES', en: 'en-US', pt: 'pt-BR', fr: 'fr-FR', de: 'de-DE', it: 'it-IT' }
  },
  {
    id: 'current_meds',
    category: 'allergies',
    es: '¿Tomas algún medicamento a diario o tomaste algo recientemente?',
    translations: {
      es: '¿Tomas algún medicamento a diario o tomaste algo recientemente?',
      en: 'Do you take any daily medications or did you take anything recently?',
      pt: 'Você toma algum remédio diariamente ou tomou algo recentemente?',
      fr: 'Prenez-vous des médicaments quotidiens ou avez-vous pris quelque chose récemment ?',
      de: 'Nehmen Sie täglich Medikamente ein oder haben Sie kürzlich etwas eingenommen?',
      it: 'Prendi farmaci tutti i giorni o hai preso qualcosa di recente?',
    },
    voiceLangCode: { es: 'es-ES', en: 'en-US', pt: 'pt-BR', fr: 'fr-FR', de: 'de-DE', it: 'it-IT' }
  },

  // Contact & Identity
  {
    id: 'emergency_contact_phone',
    category: 'contact',
    es: '¿Cuál es el número de teléfono de tu familiar de emergencia?',
    translations: {
      es: '¿Cuál es el número de teléfono de tu familiar de emergencia?',
      en: 'What is the phone number of your emergency contact or family?',
      pt: 'Qual é o número de telefone do seu contato de emergência ou família?',
      fr: 'Quel est le numéro de téléphone de votre contact d’urgence ou proche ?',
      de: 'Wie lautet die Telefonnummer Ihres Notfallkontakts?',
      it: 'Qual è il numero di telefono del tuo contatto di emergenza?',
    },
    voiceLangCode: { es: 'es-ES', en: 'en-US', pt: 'pt-BR', fr: 'fr-FR', de: 'de-DE', it: 'it-IT' }
  },
];

export const MedicalTranslatorModal: React.FC<MedicalTranslatorModalProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  const [targetLang, setTargetLang] = useState<TargetLang>('en');
  const [activeCategory, setActiveCategory] = useState<'all' | 'calm' | 'pain' | 'allergies' | 'contact'>('all');
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [highlightedPhrase, setHighlightedPhrase] = useState<PhraseItem | null>(null);

  if (!isOpen) return null;

  const targetLanguagesList: { code: TargetLang; label: string; flag: string }[] = [
    { code: 'en', label: 'English (Inglés)', flag: '🇺🇸' },
    { code: 'pt', label: 'Português (Portugués)', flag: '🇧🇷' },
    { code: 'fr', label: 'Français (Francés)', flag: '🇫🇷' },
    { code: 'de', label: 'Deutsch (Alemán)', flag: '🇩🇪' },
    { code: 'it', label: 'Italiano (Italiano)', flag: '🇮🇹' },
    { code: 'es', label: 'Español', flag: '🇪🇸' },
  ];

  const handleSpeak = (phrase: PhraseItem) => {
    if (!('speechSynthesis' in window)) {
      alert('Tu navegador no soporta síntesis de voz offline.');
      return;
    }

    window.speechSynthesis.cancel();

    const textToSpeak = phrase.translations[targetLang] || phrase.es;
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = phrase.voiceLangCode[targetLang] || 'en-US';
    utterance.rate = 0.9; // Slightly slower for emergency clarity
    utterance.pitch = 1.0;

    setSpeakingId(phrase.id);
    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);

    window.speechSynthesis.speak(utterance);
  };

  const handleCopy = (phrase: PhraseItem) => {
    const text = phrase.translations[targetLang] || phrase.es;
    navigator.clipboard.writeText(text);
    setCopiedId(phrase.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredPhrases = activeCategory === 'all'
    ? PHRASES
    : PHRASES.filter((p) => p.category === activeCategory);

  return (
    <div 
      id="medical-translator-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/80 backdrop-blur-xs animate-fade-in"
    >
      <div 
        id="medical-translator-card"
        className="w-full max-w-2xl bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-2xl space-y-4 max-h-[92vh] flex flex-col"
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-3.5 border-b border-slate-100 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-700 shadow-2xs">
              <Languages className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 uppercase tracking-wide flex items-center gap-2">
                <span>Traductor Médico de Emergencia (TTS)</span>
                <span className="px-2 py-0.5 bg-blue-100 text-blue-800 text-[10px] font-black rounded-full">
                  Audio Offline
                </span>
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Comunícate con víctimas o turistas extranjeros mediante voz sintetizada y tarjetas visuales
              </p>
            </div>
          </div>
          <button
            id="close-translator-modal-btn"
            onClick={() => {
              if ('speechSynthesis' in window) window.speechSynthesis.cancel();
              onClose();
            }}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Target Language Selector */}
        <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 flex-shrink-0">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
            <Globe className="w-4 h-4 text-blue-600" />
            <span>Idioma del Paciente / Víctima:</span>
          </div>

          <div className="flex flex-wrap gap-1.5 w-full sm:w-auto">
            {targetLanguagesList.map((tl) => (
              <button
                key={tl.code}
                type="button"
                onClick={() => {
                  setTargetLang(tl.code);
                  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
                }}
                className={`px-2.5 py-1 rounded-xl text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                  targetLang === tl.code
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span>{tl.flag}</span>
                <span>{tl.code.toUpperCase()}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar flex-shrink-0">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`px-3 py-1 rounded-xl text-xs font-bold transition-all flex-shrink-0 cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Todas ({PHRASES.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveCategory('calm')}
            className={`px-3 py-1 rounded-xl text-xs font-bold transition-all flex-shrink-0 cursor-pointer ${
              activeCategory === 'calm'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
            }`}
          >
            Calma & Seguridad
          </button>
          <button
            type="button"
            onClick={() => setActiveCategory('pain')}
            className={`px-3 py-1 rounded-xl text-xs font-bold transition-all flex-shrink-0 cursor-pointer ${
              activeCategory === 'pain'
                ? 'bg-red-600 text-white shadow-xs'
                : 'bg-red-50 text-red-800 hover:bg-red-100'
            }`}
          >
            Dolor & Evaluación
          </button>
          <button
            type="button"
            onClick={() => setActiveCategory('allergies')}
            className={`px-3 py-1 rounded-xl text-xs font-bold transition-all flex-shrink-0 cursor-pointer ${
              activeCategory === 'allergies'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'bg-amber-50 text-amber-800 hover:bg-amber-100'
            }`}
          >
            Alergias & Historial
          </button>
          <button
            type="button"
            onClick={() => setActiveCategory('contact')}
            className={`px-3 py-1 rounded-xl text-xs font-bold transition-all flex-shrink-0 cursor-pointer ${
              activeCategory === 'contact'
                ? 'bg-purple-600 text-white shadow-xs'
                : 'bg-purple-50 text-purple-800 hover:bg-purple-100'
            }`}
          >
            Familiares & Contacto
          </button>
        </div>

        {/* Big Visual Card for Patient Presentation */}
        {highlightedPhrase && (
          <div className="p-4 bg-gradient-to-r from-blue-900 to-slate-900 text-white rounded-2xl shadow-lg space-y-2 border border-blue-700 animate-fade-in flex-shrink-0">
            <div className="flex items-center justify-between text-xs text-blue-300">
              <span className="font-bold uppercase tracking-wider">Mostrando al Paciente ({targetLang.toUpperCase()})</span>
              <button 
                type="button" 
                onClick={() => setHighlightedPhrase(null)}
                className="text-white hover:text-blue-200 cursor-pointer text-xs"
              >
                Cerrar vista grande ✕
              </button>
            </div>
            <p className="text-lg sm:text-xl font-black text-amber-300 leading-snug">
              &ldquo;{highlightedPhrase.translations[targetLang] || highlightedPhrase.es}&rdquo;
            </p>
            <p className="text-xs text-slate-300 italic">
              Español: {highlightedPhrase.es}
            </p>
          </div>
        )}

        {/* Phrases List */}
        <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
          {filteredPhrases.map((phrase) => {
            const isSpeaking = speakingId === phrase.id;
            const isCopied = copiedId === phrase.id;
            const targetText = phrase.translations[targetLang] || phrase.es;

            return (
              <div
                key={phrase.id}
                className="p-3 bg-white border border-slate-200 hover:border-blue-300 rounded-2xl transition-all shadow-2xs space-y-1.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      Español
                    </span>
                    <p className="text-xs text-slate-600 font-medium">
                      {phrase.es}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setHighlightedPhrase(phrase)}
                    className="text-[10px] px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition-colors cursor-pointer flex-shrink-0"
                    title="Mostrar en pantalla completa al paciente"
                  >
                    Mostrar
                  </button>
                </div>

                <div className="pt-1.5 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div className="flex-1">
                    <span className="text-[10px] font-black text-blue-700 uppercase tracking-wider block">
                      {targetLanguagesList.find((l) => l.code === targetLang)?.label}
                    </span>
                    <p className="text-xs sm:text-sm font-black text-slate-900 leading-snug">
                      {targetText}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopy(phrase)}
                      className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
                      title="Copiar texto"
                    >
                      {isCopied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSpeak(phrase)}
                      className={`px-3 py-2 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer shadow-xs ${
                        isSpeaking
                          ? 'bg-red-600 text-white animate-pulse'
                          : 'bg-blue-600 hover:bg-blue-700 text-white'
                      }`}
                      title="Reproducir en voz alta"
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>{isSpeaking ? 'Hablando...' : 'Hablar'}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 flex-shrink-0">
          <span>Traducción médica con audio Web Speech API (100% Offline)</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl transition-colors cursor-pointer"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
