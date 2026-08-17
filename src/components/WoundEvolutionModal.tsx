import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  Clock, 
  Camera, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle2, 
  Trash2, 
  Plus, 
  ArrowRight, 
  Activity, 
  Sparkles, 
  Maximize2,
  AlertCircle
} from 'lucide-react';
import { WoundEvolutionEntry, Language, AnalysisResult } from '../types';

interface WoundEvolutionModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  currentAnalysis: AnalysisResult | null;
}

const STORAGE_KEY_EVOLUTION = 'life_live_wound_evolution_v1';

export const WoundEvolutionModal: React.FC<WoundEvolutionModalProps> = ({
  isOpen,
  onClose,
  lang,
  currentAnalysis,
}) => {
  const [entries, setEntries] = useState<WoundEvolutionEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_EVOLUTION);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isAddingEntry, setIsAddingEntry] = useState(false);
  const [selectedPhotoUrl, setSelectedPhotoUrl] = useState<string | null>(null);
  const [hoursElapsed, setHoursElapsed] = useState<number>(4);
  const [erythemaDiameterMm, setErythemaDiameterMm] = useState<number>(15);
  const [painScore, setPainScore] = useState<number>(3);
  const [swellingLevel, setSwellingLevel] = useState<'NONE' | 'MILD' | 'MODERATE' | 'SEVERE'>('MILD');
  const [notes, setNotes] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_EVOLUTION, JSON.stringify(entries));
    } catch {
      // ignore
    }
  }, [entries]);

  if (!isOpen) return null;

  const handleCapturePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      setSelectedPhotoUrl(ev.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSaveEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPhotoUrl) return;

    const now = new Date();
    // Simple clinical logic to alert if worsening
    const previousEntry = entries[0];
    let isWorsening = false;
    let feedback = 'Evolución estable dentro de los parámetros esperados.';

    if (previousEntry) {
      if (erythemaDiameterMm > (previousEntry.erythemaDiameterMm || 0) + 15 || painScore >= previousEntry.painScore + 3) {
        isWorsening = true;
        feedback = '🚨 ALERTA: La zona de enrojecimiento o dolor ha aumentado significativamente respecto a la toma anterior. Se recomienda acudir a urgencias para descartar celulitis infecciosa o progresión de veneno.';
      } else if (painScore < previousEntry.painScore && erythemaDiameterMm <= (previousEntry.erythemaDiameterMm || 0)) {
        feedback = '✅ Signos favorables: Disminución del dolor y estabilidad del halo eritematoso.';
      }
    }

    const newEntry: WoundEvolutionEntry = {
      id: `evo_${Date.now()}`,
      parentId: currentAnalysis?.suspectedCause || 'general',
      timestamp: now.toISOString(),
      dateFormatted: now.toLocaleString(lang === 'es' ? 'es-MX' : 'en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      hoursElapsed,
      imageDataUrl: selectedPhotoUrl,
      erythemaDiameterMm,
      painScore,
      swellingLevel,
      observedSymptoms: [],
      notes,
      aiComparisonFeedback: feedback,
      isWorsening,
    };

    setEntries([newEntry, ...entries]);
    setIsAddingEntry(false);
    setSelectedPhotoUrl(null);
    setNotes('');
  };

  const handleDeleteEntry = (id: string) => {
    setEntries(entries.filter((en) => en.id !== id));
  };

  return (
    <div 
      id="wound-evolution-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in"
    >
      <div 
        id="wound-evolution-modal-card"
        className="w-full max-w-2xl bg-white border border-emerald-100 rounded-3xl p-5 sm:p-6 shadow-2xl max-h-[92vh] flex flex-col space-y-4"
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-3.5 border-b border-emerald-100 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shadow-2xs">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 uppercase tracking-wider">
                Monitor de Evolución Temporal
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Comparador visual de heridas y picaduras a las 2h, 6h, 12h y 24h para detectar complicaciones
              </p>
            </div>
          </div>
          <button
            id="close-wound-evolution-btn"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-emerald-50 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action button */}
        {!isAddingEntry && (
          <div className="flex items-center justify-between bg-emerald-50/70 p-3 rounded-2xl border border-emerald-200/80 flex-shrink-0">
            <div className="space-y-0.5">
              <h4 className="text-xs font-bold text-slate-900">
                Registrar Nueva Foto de Control
              </h4>
              <p className="text-[11px] text-slate-600">
                Toma una foto de seguimiento para comparar si el enrojecimiento o dolor se están expandiendo.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsAddingEntry(true)}
              className="px-3.5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-2xs transition-colors cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Nueva Foto de Control</span>
            </button>
          </div>
        )}

        {/* Content area */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1">
          {isAddingEntry ? (
            <form onSubmit={handleSaveEntry} className="space-y-3.5 p-4 bg-slate-50 border border-slate-200 rounded-2xl animate-fade-in">
              <h3 className="text-xs font-black uppercase text-slate-900 tracking-wide">
                Registrar Foto de Seguimiento
              </h3>

              {/* Photo uploader */}
              <div className="space-y-2">
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  ref={fileInputRef}
                  onChange={handleCapturePhoto}
                  className="hidden"
                />

                {selectedPhotoUrl ? (
                  <div className="relative w-full h-44 bg-black rounded-2xl overflow-hidden border border-emerald-300">
                    <img 
                      src={selectedPhotoUrl} 
                      alt="Foto seguimiento" 
                      className="w-full h-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="absolute bottom-2 right-2 px-3 py-1 bg-black/70 text-white text-xs font-bold rounded-lg backdrop-blur-xs cursor-pointer hover:bg-black"
                    >
                      Cambiar Foto
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full py-8 border-2 border-dashed border-emerald-300 hover:border-emerald-500 rounded-2xl bg-emerald-50/40 hover:bg-emerald-50/70 flex flex-col items-center justify-center gap-2 text-emerald-800 cursor-pointer transition-colors"
                  >
                    <Camera className="w-7 h-7 text-emerald-700" />
                    <span className="text-xs font-bold">Tomar Foto de la Lesión Ahora</span>
                  </button>
                )}
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    ⏱️ Horas desde el evento:
                  </label>
                  <select
                    value={hoursElapsed}
                    onChange={(e) => setHoursElapsed(Number(e.target.value))}
                    className="w-full bg-white border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs font-semibold focus:outline-none"
                  >
                    <option value={2}>2 horas</option>
                    <option value={4}>4 horas</option>
                    <option value={6}>6 horas</option>
                    <option value={12}>12 horas</option>
                    <option value={24}>24 horas (1 día)</option>
                    <option value={48}>48 horas (2 días)</option>
                    <option value={72}>72 horas (3 días)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    📏 Diámetro del halo rojo (mm/cm):
                  </label>
                  <input
                    type="number"
                    value={erythemaDiameterMm}
                    onChange={(e) => setErythemaDiameterMm(Number(e.target.value))}
                    className="w-full bg-white border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs font-semibold focus:outline-none"
                    placeholder="Ej: 20 mm (2 cm)"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    🔥 Escala de Dolor (0 al 10): {painScore}/10
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    value={painScore}
                    onChange={(e) => setPainScore(Number(e.target.value))}
                    className="w-full accent-emerald-600 cursor-pointer"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Notas adicionales (sensación de calor, ampollas, entumecimiento):
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ej: Siento calor en la zona y apareció una pequeña ampolla..."
                  className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setIsAddingEntry(false)}
                  className="px-3 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl text-xs font-bold cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={!selectedPhotoUrl}
                  className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 disabled:bg-slate-300 text-white rounded-xl text-xs font-black shadow-2xs cursor-pointer"
                >
                  Guardar Toma de Evolución
                </button>
              </div>
            </form>
          ) : entries.length === 0 ? (
            <div className="text-center py-10 px-4 bg-slate-50/60 rounded-3xl border border-slate-100 space-y-2">
              <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-slate-800">
                Sin fotos de seguimiento registradas
              </h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto font-medium">
                Monitorear una picadura o herida con fotos cada pocas horas permite advertir a tiempo si la toxina o bacteria está diseminándose.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {entries.map((entry, idx) => (
                <div
                  key={entry.id}
                  className={`p-3.5 bg-white border rounded-2xl transition-all shadow-2xs space-y-2.5 ${
                    entry.isWorsening ? 'border-red-300 bg-red-50/20' : 'border-slate-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="w-16 h-16 rounded-xl overflow-hidden border border-slate-200 flex-shrink-0 bg-black">
                        <img
                          src={entry.imageDataUrl}
                          alt="Foto evolución"
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-black text-slate-900">
                            Toma a las {entry.hoursElapsed} horas
                          </span>
                          <span className="text-[10px] text-slate-400 font-mono">
                            {entry.dateFormatted}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-600 font-medium">
                          <span>📏 Diámetro: <strong>{entry.erythemaDiameterMm || 0} mm</strong></span>
                          <span>•</span>
                          <span>🔥 Dolor: <strong>{entry.painScore}/10</strong></span>
                        </div>
                        {entry.notes && (
                          <p className="text-[11px] text-slate-600 italic">
                            "{entry.notes}"
                          </p>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDeleteEntry(entry.id)}
                      className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                      title="Eliminar registro"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {entry.aiComparisonFeedback && (
                    <div className={`p-2.5 rounded-xl text-[11px] font-semibold flex items-start gap-2 ${
                      entry.isWorsening ? 'bg-red-100 text-red-900 border border-red-200' : 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                    }`}>
                      {entry.isWorsening ? (
                        <AlertTriangle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                      ) : (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                      )}
                      <span>{entry.aiComparisonFeedback}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="pt-3 border-t border-emerald-100 flex items-center justify-between flex-shrink-0">
          <p className="text-[10.5px] text-slate-500 font-medium">
            💡 Consejo clínico: Dibuja una línea con un bolígrafo alrededor del enrojecimiento para vigilar si crece.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition-colors cursor-pointer"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
