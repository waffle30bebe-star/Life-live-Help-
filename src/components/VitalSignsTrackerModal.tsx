import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  Clock, 
  Heart, 
  Wind, 
  AlertTriangle, 
  Play, 
  Pause, 
  RotateCcw, 
  CheckCircle2, 
  Copy, 
  Activity, 
  ShieldAlert, 
  UserCheck, 
  Timer
} from 'lucide-react';
import { Language } from '../types';

interface VitalSignsTrackerModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export const VitalSignsTrackerModal: React.FC<VitalSignsTrackerModalProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  // Tourniquet Timer State
  const [tqActive, setTqActive] = useState(false);
  const [tqStartTime, setTqStartTime] = useState<Date | null>(() => {
    const saved = localStorage.getItem('life_live_tq_start_time');
    return saved ? new Date(saved) : null;
  });
  const [tqLocation, setTqLocation] = useState('Brazo Derecho');
  const [tqElapsedSeconds, setTqElapsedSeconds] = useState(0);

  // Vital Signs Tap State
  const [patientCategory, setPatientCategory] = useState<'adult' | 'child' | 'infant'>('adult');
  const [heartbeatTaps, setHeartbeatTaps] = useState<number[]>([]);
  const [bpm, setBpm] = useState<number | null>(null);

  const [respirationTaps, setRespirationTaps] = useState<number[]>([]);
  const [rpm, setRpm] = useState<number | null>(null);

  const [copied, setCopied] = useState(false);

  // Effect for tourniquet timer loop
  useEffect(() => {
    if (tqStartTime) {
      setTqActive(true);
      const interval = setInterval(() => {
        const now = new Date();
        const diff = Math.floor((now.getTime() - tqStartTime.getTime()) / 1000);
        setTqElapsedSeconds(diff);
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setTqActive(false);
      setTqElapsedSeconds(0);
    }
  }, [tqStartTime]);

  if (!isOpen) return null;

  const handleStartTQ = () => {
    const now = new Date();
    setTqStartTime(now);
    localStorage.setItem('life_live_tq_start_time', now.toISOString());
  };

  const handleStopTQ = () => {
    setTqStartTime(null);
    localStorage.removeItem('life_live_tq_start_time');
  };

  const formatTQDuration = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return `${hours > 0 ? `${hours}h ` : ''}${minutes.toString().padStart(2, '0')}m ${seconds.toString().padStart(2, '0')}s`;
  };

  // Heart Tap calculation (last 4 taps within 5 seconds)
  const handleHeartTap = () => {
    const now = Date.now();
    const recent = [...heartbeatTaps, now].filter((t) => now - t <= 8000).slice(-6);
    setHeartbeatTaps(recent);

    if (recent.length >= 2) {
      const intervals = [];
      for (let i = 1; i < recent.length; i++) {
        intervals.push(recent[i] - recent[i - 1]);
      }
      const avgInterval = intervals.reduce((a, b) => a + b, 0) / intervals.length;
      const calculatedBpm = Math.round(60000 / avgInterval);
      if (calculatedBpm >= 30 && calculatedBpm <= 240) {
        setBpm(calculatedBpm);
      }
    }
  };

  // Respiration Tap calculation
  const handleRespirationTap = () => {
    const now = Date.now();
    const recent = [...respirationTaps, now].filter((t) => now - t <= 20000).slice(-4);
    setRespirationTaps(recent);

    if (recent.length >= 2) {
      const intervals = [];
      for (let i = 1; i < recent.length; i++) {
        intervals.push(recent[i] - recent[i - 1]);
      }
      const avgInterval = intervals.reduce((a, b) => a + b, 0) / intervals.length;
      const calculatedRpm = Math.round(60000 / avgInterval);
      if (calculatedRpm >= 5 && calculatedRpm <= 80) {
        setRpm(calculatedRpm);
      }
    }
  };

  const getBpmStatus = (val: number) => {
    if (patientCategory === 'adult') {
      if (val < 60) return { label: 'Bradicardia (<60)', color: 'text-blue-600 bg-blue-50 border-blue-200' };
      if (val > 100) return { label: 'Taquicardia (>100)', color: 'text-red-600 bg-red-50 border-red-200' };
      return { label: 'Normal (60-100)', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' };
    }
    if (patientCategory === 'child') {
      if (val < 75) return { label: 'Bajo (<75)', color: 'text-blue-600 bg-blue-50 border-blue-200' };
      if (val > 120) return { label: 'Elevado (>120)', color: 'text-red-600 bg-red-50 border-red-200' };
      return { label: 'Normal (75-120)', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' };
    }
    if (val < 100) return { label: 'Bajo (<100)', color: 'text-blue-600 bg-blue-50 border-blue-200' };
    if (val > 160) return { label: 'Elevado (>160)', color: 'text-red-600 bg-red-50 border-red-200' };
    return { label: 'Normal (100-160)', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' };
  };

  const getRpmStatus = (val: number) => {
    if (patientCategory === 'adult') {
      if (val < 12) return { label: 'Bradipnea (<12)', color: 'text-blue-600 bg-blue-50 border-blue-200' };
      if (val > 20) return { label: 'Taquipnea (>20)', color: 'text-red-600 bg-red-50 border-red-200' };
      return { label: 'Normal (12-20)', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' };
    }
    if (patientCategory === 'child') {
      if (val < 18) return { label: 'Bajo (<18)', color: 'text-blue-600 bg-blue-50 border-blue-200' };
      if (val > 30) return { label: 'Elevado (>30)', color: 'text-red-600 bg-red-50 border-red-200' };
      return { label: 'Normal (18-30)', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' };
    }
    if (val < 30) return { label: 'Bajo (<30)', color: 'text-blue-600 bg-blue-50 border-blue-200' };
    if (val > 60) return { label: 'Elevado (>60)', color: 'text-red-600 bg-red-50 border-red-200' };
    return { label: 'Normal (30-60)', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' };
  };

  const handleCopyReport = () => {
    let report = `🩺 *REPORTE DE SIGNOS VITALES & TORNIQUETE - LIFE LIVE HELP*\n`;
    report += `👤 Paciente: ${patientCategory === 'adult' ? 'Adulto' : patientCategory === 'child' ? 'Niño/a' : 'Lactante/Bebé'}\n`;
    if (bpm) report += `❤️ Pulso / Frecuencia Cardíaca: ${bpm} lpm (${getBpmStatus(bpm).label})\n`;
    if (rpm) report += `🫁 Frecuencia Respiratoria: ${rpm} rpm (${getRpmStatus(rpm).label})\n`;
    if (tqStartTime) {
      report += `🩸 TORNIQUETE ACTIVO:\n`;
      report += `  • Extremidad: ${tqLocation}\n`;
      report += `  • Hora Colocación: ${tqStartTime.toLocaleTimeString()}\n`;
      report += `  • Tiempo Transcurrido: ${formatTQDuration(tqElapsedSeconds)}\n`;
    }
    navigator.clipboard.writeText(report);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div 
      id="vital-signs-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in"
    >
      <div 
        id="vital-signs-modal-card"
        className="w-full max-w-xl bg-white border border-emerald-100 rounded-3xl p-5 sm:p-6 shadow-2xl max-h-[92vh] flex flex-col space-y-4"
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-3 border-b border-emerald-100 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600 shadow-2xs">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-900">
                Signos Vitales & Control de Torniquete
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Contador táctil de pulso/respiración y cronómetro clínico de isquemia
              </p>
            </div>
          </div>
          <button
            id="close-vital-signs-modal-btn"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto space-y-4 pr-1">
          {/* 1. SECCIÓN DE TORNIQUETE CLÍNICO */}
          <div className="p-4 bg-gradient-to-br from-red-50 to-rose-50/60 border border-red-200 rounded-2xl space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-red-600 animate-pulse" />
                <div>
                  <h3 className="text-xs font-black text-red-950 uppercase tracking-wider">
                    Cronómetro de Torniquete (TCCC)
                  </h3>
                  <p className="text-[10.5px] text-red-700">Registro estricto de hora de aplicación</p>
                </div>
              </div>
              {tqStartTime && (
                <span className="px-2.5 py-1 rounded-full bg-red-600 text-white text-[10px] font-black uppercase animate-pulse">
                  Torniquete Puesto
                </span>
              )}
            </div>

            {tqStartTime ? (
              <div className="space-y-3">
                <div className="p-3 bg-white border border-red-300 rounded-xl flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase block">Tiempo Transcurrido</span>
                    <span className="text-2xl font-mono font-black text-red-700">
                      {formatTQDuration(tqElapsedSeconds)}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-500 font-bold uppercase block">Hora de Aplicación</span>
                    <span className="text-xs font-bold text-slate-800">
                      {tqStartTime.toLocaleTimeString()}
                    </span>
                  </div>
                </div>

                <div className="p-2.5 bg-amber-50 border border-amber-200 rounded-xl text-[11px] text-amber-950 space-y-1">
                  <p className="font-bold flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-700 flex-shrink-0" />
                    <span>Protocolo de Seguridad Médica:</span>
                  </p>
                  <p className="leading-tight">
                    • Escriba con marcador indeleble en la frente o extremidad del paciente: <strong>TK {tqStartTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</strong>.
                  </p>
                  <p className="leading-tight">
                    • <strong>NUNCA afloje ni retire el torniquete</strong> sin presencia y orden directa de un médico o paramédico.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleStopTQ}
                  className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  Detener y Resetear Cronómetro de Torniquete
                </button>
              </div>
            ) : (
              <div className="space-y-2.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">
                      Extremidad con Torniquete:
                    </label>
                    <select
                      value={tqLocation}
                      onChange={(e) => setTqLocation(e.target.value)}
                      className="w-full p-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-800"
                    >
                      <option value="Brazo Derecho">Brazo Derecho</option>
                      <option value="Brazo Izquierdo">Brazo Izquierdo</option>
                      <option value="Pierna Derecha (Muslo)">Pierna Derecha (Muslo)</option>
                      <option value="Pierna Izquierda (Muslo)">Pierna Izquierda (Muslo)</option>
                    </select>
                  </div>

                  <div className="flex items-end">
                    <button
                      type="button"
                      onClick={handleStartTQ}
                      className="w-full py-2 px-3 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-black flex items-center justify-center gap-1.5 shadow-sm transition-all cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Iniciar Registro de Torniquete</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 2. CATEGORÍA DE PACIENTE */}
          <div className="flex items-center justify-between p-2.5 bg-slate-50 border border-slate-200 rounded-2xl">
            <span className="text-xs font-bold text-slate-700">Edad del Paciente:</span>
            <div className="flex gap-1.5">
              {(['adult', 'child', 'infant'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setPatientCategory(cat)}
                  className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    patientCategory === cat 
                      ? 'bg-slate-900 text-white shadow-2xs' 
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {cat === 'adult' && 'Adulto'}
                  {cat === 'child' && 'Niño (1-12a)'}
                  {cat === 'infant' && 'Bebé (<1a)'}
                </button>
              ))}
            </div>
          </div>

          {/* 3. CONTADOR TÁCTIL DE FRECUENCIA CARDÍACA (PULSO) */}
          <div className="p-4 bg-emerald-50/50 border border-emerald-200 rounded-2xl space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-rose-600 animate-pulse" />
                <div>
                  <h3 className="text-xs font-black text-slate-900 uppercase">
                    Frecuencia Cardíaca (Pulso)
                  </h3>
                  <p className="text-[10.5px] text-slate-500">Toca el botón al ritmo de cada latido</p>
                </div>
              </div>
              {bpm && (
                <div className={`px-2.5 py-1 rounded-xl border text-xs font-black ${getBpmStatus(bpm).color}`}>
                  {bpm} LPM • {getBpmStatus(bpm).label}
                </div>
              )}
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleHeartTap}
                className="flex-1 py-4 bg-rose-600 hover:bg-rose-700 active:scale-98 text-white rounded-2xl font-black text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer select-none"
              >
                <Heart className="w-5 h-5 fill-current animate-ping" />
                <span>TAP en cada Latido</span>
              </button>
              {bpm && (
                <button
                  type="button"
                  onClick={() => { setHeartbeatTaps([]); setBpm(null); }}
                  className="px-3 bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 rounded-2xl cursor-pointer"
                  title="Reiniciar pulso"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* 4. CONTADOR TÁCTIL DE FRECUENCIA RESPIRATORIA */}
          <div className="p-4 bg-blue-50/50 border border-blue-200 rounded-2xl space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Wind className="w-5 h-5 text-blue-600" />
                <div>
                  <h3 className="text-xs font-black text-slate-900 uppercase">
                    Frecuencia Respiratoria
                  </h3>
                  <p className="text-[10.5px] text-slate-500">Toca el botón en cada inhalación / elevación del pecho</p>
                </div>
              </div>
              {rpm && (
                <div className={`px-2.5 py-1 rounded-xl border text-xs font-black ${getRpmStatus(rpm).color}`}>
                  {rpm} RPM • {getRpmStatus(rpm).label}
                </div>
              )}
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleRespirationTap}
                className="flex-1 py-4 bg-blue-600 hover:bg-blue-700 active:scale-98 text-white rounded-2xl font-black text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer select-none"
              >
                <Wind className="w-5 h-5" />
                <span>TAP en cada Respiración</span>
              </button>
              {rpm && (
                <button
                  type="button"
                  onClick={() => { setRespirationTaps([]); setRpm(null); }}
                  className="px-3 bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 rounded-2xl cursor-pointer"
                  title="Reiniciar respiración"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between flex-shrink-0">
          <button
            type="button"
            onClick={handleCopyReport}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs cursor-pointer"
          >
            {copied ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? '¡Reporte Copiado!' : 'Copiar Registro de Signos'}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition-colors cursor-pointer"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
