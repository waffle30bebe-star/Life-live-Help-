import React, { useState } from 'react';
import { 
  X, 
  PhoneCall, 
  MapPin, 
  AlertTriangle, 
  Compass, 
  ShieldAlert, 
  Check, 
  Copy,
  Flame,
  Radio,
  Share2,
  Send,
  Navigation
} from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

interface EmergencySOSModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

interface EmergencyContact {
  country: string;
  flag: string;
  general: string;
  medical: string;
  police: string;
  poisonCenter?: string;
}

const EMERGENCY_DIRECTORIES: EmergencyContact[] = [
  { country: 'Internacional / Universal', flag: '🌐', general: '112', medical: '112', police: '112' },
  { country: 'Estados Unidos / Canadá', flag: '🇺🇸', general: '911', medical: '911', police: '911', poisonCenter: '1-800-222-1222' },
  { country: 'México', flag: '🇲🇽', general: '911', medical: '065 (Cruz Roja)', police: '911', poisonCenter: '800-009-2800' },
  { country: 'España', flag: '🇪🇸', general: '112', medical: '061', police: '091', poisonCenter: '+34 91 562 04 20' },
  { country: 'Brasil', flag: '🇧🇷', general: '192 (SAMU)', medical: '192', police: '190', poisonCenter: '0800-722-6001' },
  { country: 'Colombia', flag: '🇨🇴', general: '123', medical: '125', police: '112', poisonCenter: '018000-916012' },
  { country: 'Argentina', flag: '🇦🇷', general: '911', medical: '107 (SAME)', police: '101', poisonCenter: '0800-333-0160' },
  { country: 'Chile', flag: '🇨🇱', general: '131 (SAMU)', medical: '131', police: '133', poisonCenter: '+56 2 2635 3800' },
  { country: 'Francia / UE', flag: '🇫🇷', general: '112', medical: '15 (SAMU)', police: '17', poisonCenter: '+33 1 40 05 48 48' },
];

export const EmergencySOSModal: React.FC<EmergencySOSModalProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.es;
  const [selectedCountry, setSelectedCountry] = useState<string>('Estados Unidos / Canadá');
  const [gpsLocation, setGpsLocation] = useState<{ lat: number; lng: number; text: string } | null>(null);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const currentDir = EMERGENCY_DIRECTORIES.find((d) => d.country === selectedCountry) || EMERGENCY_DIRECTORIES[0];

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocalización no soportada en este navegador');
      return;
    }
    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const text = `Lat: ${pos.coords.latitude.toFixed(5)}, Lng: ${pos.coords.longitude.toFixed(5)} (±${Math.round(pos.coords.accuracy)}m)`;
        setGpsLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          text
        });
        setGpsLoading(false);
      },
      (err) => {
        setGpsLocation({
          lat: 0,
          lng: 0,
          text: 'No se pudo obtener coordenadas GPS.'
        });
        setGpsLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const getEmergencyMessage = () => {
    let msg = `🚨 *EMERGENCIA MÉDICA SOS - LIFE LIVE HELP* 🚨\nNecesito asistencia médica urgente en este momento.\n`;
    if (gpsLocation && gpsLocation.lat !== 0) {
      msg += `📍 *Ubicación GPS exacta:* https://maps.google.com/?q=${gpsLocation.lat},${gpsLocation.lng}\n`;
      msg += `📐 Coordenadas: ${gpsLocation.text}\n`;
    }
    msg += `📞 Por favor envíen una ambulancia de inmediato o avisen a los servicios de rescate.`;
    return msg;
  };

  const handleCopyLocation = () => {
    if (!gpsLocation) return;
    navigator.clipboard.writeText(getEmergencyMessage());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShareWhatsApp = () => {
    const message = encodeURIComponent(getEmergencyMessage());
    window.open(`https://api.whatsapp.com/send?text=${message}`, '_blank');
  };

  return (
    <div 
      id="emergency-sos-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in"
    >
      <div 
        id="emergency-sos-modal-card"
        className="w-full max-w-lg bg-white border-2 border-red-500/80 rounded-3xl p-5 sm:p-6 shadow-2xl max-h-[92vh] overflow-y-auto space-y-4"
      >
        {/* Header with SOS Alarm Theme */}
        <div className="flex items-start justify-between gap-3 pb-3.5 border-b border-red-100 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-red-100 border border-red-300 flex items-center justify-center text-red-700 animate-pulse shadow-sm">
              <ShieldAlert className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-900 tracking-wide flex items-center gap-2">
                DISCADOR DE EMERGENCIA SOS
              </h2>
              <p className="text-xs text-red-700 font-bold">
                Atención Médica Inmediata 24/7
              </p>
            </div>
          </div>
          <button
            id="close-sos-modal-btn"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Big 1-Tap Call Buttons */}
        <div className="space-y-3">
          {/* Main Ambulance Call */}
          <a
            href={`tel:${currentDir.medical.replace(/[^0-9+]/g, '')}`}
            className="flex items-center justify-between w-full p-4 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white rounded-2xl shadow-md font-bold transition-all active:scale-98 cursor-pointer ring-2 ring-red-400/40"
          >
            <div className="flex items-center gap-3">
              <PhoneCall className="w-6 h-6 animate-bounce" />
              <div className="text-left">
                <div className="text-xs font-bold uppercase tracking-wider text-red-100">
                  Ambulancia / Urgencias Médicas
                </div>
                <div className="text-2xl font-black">{currentDir.medical}</div>
              </div>
            </div>
            <span className="text-xs uppercase bg-white/20 px-3 py-1.5 rounded-xl font-black border border-white/30">
              Llamar Ahora
            </span>
          </a>

          {/* Poison Control Center if available */}
          {currentDir.poisonCenter && (
            <a
              href={`tel:${currentDir.poisonCenter.replace(/[^0-9+]/g, '')}`}
              className="flex items-center justify-between w-full p-3.5 bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-950 rounded-2xl font-semibold transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <AlertTriangle className="w-5 h-5 text-amber-700" />
                <div className="text-left">
                  <div className="text-xs text-amber-900 font-bold">Centro Antivenenos / Toxicología</div>
                  <div className="text-sm font-black text-slate-900">{currentDir.poisonCenter}</div>
                </div>
              </div>
              <span className="text-[11px] bg-amber-200 text-amber-950 font-bold px-2.5 py-1 rounded-lg">
                Llamar
              </span>
            </a>
          )}
        </div>

        {/* Country Selector */}
        <div className="pt-2 border-t border-slate-100">
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            {t.selectEmergencyNumber}
          </label>
          <select
            value={selectedCountry}
            onChange={(e) => setSelectedCountry(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-xs font-semibold rounded-xl p-2.5 focus:border-red-500 focus:outline-none cursor-pointer"
          >
            {EMERGENCY_DIRECTORIES.map((d) => (
              <option key={d.country} value={d.country}>
                {d.flag} {d.country} — {d.medical}
              </option>
            ))}
          </select>
        </div>

        {/* GPS Coordinates Helper & WhatsApp SOS Dispatch */}
        <div className="p-3.5 bg-emerald-50/70 border border-emerald-200 rounded-2xl space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
              <Compass className="w-4 h-4 text-emerald-700" />
              <span>Ubicación GPS Exacta para Rescate</span>
            </div>
            <button
              onClick={handleGetLocation}
              disabled={gpsLoading}
              className="text-[11px] bg-emerald-600 hover:bg-emerald-700 text-white px-2.5 py-1 rounded-lg transition-colors font-bold flex items-center gap-1 cursor-pointer shadow-2xs"
            >
              <MapPin className="w-3 h-3" />
              {gpsLoading ? 'Localizando...' : 'Obtener Coordenadas'}
            </button>
          </div>

          {gpsLocation && (
            <div className="space-y-2">
              <div className="flex items-center justify-between bg-white p-2.5 rounded-xl border border-emerald-200 text-xs text-slate-800 shadow-2xs font-medium">
                <span className="font-mono text-[11px] truncate mr-2">{gpsLocation.text}</span>
                <button
                  onClick={handleCopyLocation}
                  className="flex items-center gap-1 text-[10.5px] bg-emerald-100 text-emerald-900 hover:bg-emerald-200 px-2.5 py-1 rounded-lg transition-colors font-bold flex-shrink-0 cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copiado' : 'Copiar'}
                </button>
              </div>

              {/* Direct WhatsApp Location Sharing */}
              <button
                type="button"
                onClick={handleShareWhatsApp}
                className="w-full py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Enviar Ubicación GPS por WhatsApp a Contacto de Emergencia</span>
              </button>
            </div>
          )}
        </div>

        {/* Strict Legal Emergency Advisory */}
        <p className="text-[11px] leading-relaxed text-slate-500 text-center font-medium">
          Mantenga la calma, hable con claridad al operador de emergencias, brinde la dirección o coordenadas y permanezca en la línea.
        </p>
      </div>
    </div>
  );
};
