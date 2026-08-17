import React, { useState } from 'react';
import { 
  X, 
  Baby, 
  Calculator, 
  AlertTriangle, 
  Heart, 
  Activity, 
  Info, 
  ShieldAlert, 
  Pill,
  Sparkles,
  Droplet,
  CheckCircle2
} from 'lucide-react';
import { Language } from '../types';

interface PediatricCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export const PediatricCalculatorModal: React.FC<PediatricCalculatorModalProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  const [weightKg, setWeightKg] = useState<number>(12);
  const [ageMonths, setAgeMonths] = useState<number>(24);
  const [selectedMed, setSelectedMed] = useState<'paracetamol' | 'ibuprofen' | 'sro'>('paracetamol');

  if (!isOpen) return null;

  // WHO / AAP Pediatric references
  // Paracetamol: 10 - 15 mg/kg/dose every 6h (Max 60mg/kg/day)
  // Standard syrup concentration: 100 mg / 1 ml (drops) or 120 mg / 5 ml (syrup) or 160 mg / 5 ml
  const paracetamolDoseMgMin = Math.round(weightKg * 10);
  const paracetamolDoseMgMax = Math.round(weightKg * 15);
  const paracetamolSyrup160mg5mlMin = ((paracetamolDoseMgMin * 5) / 160).toFixed(1);
  const paracetamolSyrup160mg5mlMax = ((paracetamolDoseMgMax * 5) / 160).toFixed(1);
  const paracetamolDrops100mgMlMin = ((paracetamolDoseMgMin * 1) / 100).toFixed(1);
  const paracetamolDrops100mgMlMax = ((paracetamolDoseMgMax * 1) / 100).toFixed(1);

  // Ibuprofen: 5 - 10 mg/kg/dose every 6-8h (Only > 6 months) (Max 40mg/kg/day)
  // Standard syrup: 100 mg / 5 ml (2%) or 200 mg / 5 ml (4%)
  const ibuprofenDoseMgMin = Math.round(weightKg * 5);
  const ibuprofenDoseMgMax = Math.round(weightKg * 10);
  const ibuprofenSyrup100mg5mlMin = ((ibuprofenDoseMgMin * 5) / 100).toFixed(1);
  const ibuprofenSyrup100mg5mlMax = ((ibuprofenDoseMgMax * 5) / 100).toFixed(1);

  // SRO Oral Rehydration: 50 - 100 ml/kg over 4 hours for mild-mod dehydration
  const sroVolumeMinMl = Math.round(weightKg * 50);
  const sroVolumeMaxMl = Math.round(weightKg * 100);

  // Normal Vital signs by age group
  const getVitalRanges = (ageM: number) => {
    if (ageM < 12) {
      return { hr: '100 - 160 lpm', rr: '30 - 50 rpm', temp: '36.5 - 37.5 °C', stage: 'Lactante (< 1 año)' };
    }
    if (ageM < 36) {
      return { hr: '90 - 140 lpm', rr: '24 - 40 rpm', temp: '36.5 - 37.5 °C', stage: 'Maternal (1 - 3 años)' };
    }
    if (ageM < 72) {
      return { hr: '80 - 120 lpm', rr: '20 - 30 rpm', temp: '36.5 - 37.5 °C', stage: 'Preescolar (3 - 6 años)' };
    }
    return { hr: '70 - 110 lpm', rr: '16 - 24 rpm', temp: '36.5 - 37.2 °C', stage: 'Escolar (> 6 años)' };
  };

  const vitals = getVitalRanges(ageMonths);

  return (
    <div 
      id="pediatric-calculator-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in"
    >
      <div 
        id="pediatric-calculator-card"
        className="w-full max-w-2xl bg-white border border-emerald-100 rounded-3xl p-5 sm:p-6 shadow-2xl max-h-[92vh] flex flex-col space-y-4"
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-3.5 border-b border-emerald-100 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-pink-50 border border-pink-200 flex items-center justify-center text-pink-700 shadow-2xs">
              <Baby className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 uppercase tracking-wider">
                Calculadora Pediátrica de Emergencia
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Dosis antitérmicas exactas y signos vitales pediátricos (Normas OMS / AAP)
              </p>
            </div>
          </div>
          <button
            id="close-pediatric-modal-btn"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-emerald-50 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Input Parameters: Weight & Age */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 bg-slate-50 border border-slate-200 rounded-2xl flex-shrink-0">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 flex items-center justify-between">
              <span>Peso del Niño (kg):</span>
              <span className="text-emerald-700 font-black text-sm">{weightKg} kg</span>
            </label>
            <input
              type="range"
              min={3}
              max={45}
              step={0.5}
              value={weightKg}
              onChange={(e) => setWeightKg(parseFloat(e.target.value))}
              className="w-full accent-emerald-600 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-semibold">
              <span>3 kg (Recién nacido)</span>
              <span>20 kg</span>
              <span>45 kg</span>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 flex items-center justify-between">
              <span>Edad aproximada:</span>
              <span className="text-emerald-700 font-black text-sm">{ageMonths < 12 ? `${ageMonths} meses` : `${(ageMonths / 12).toFixed(1)} años`}</span>
            </label>
            <input
              type="range"
              min={1}
              max={144}
              step={1}
              value={ageMonths}
              onChange={(e) => setAgeMonths(parseInt(e.target.value))}
              className="w-full accent-emerald-600 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-semibold">
              <span>1 mes</span>
              <span>5 años</span>
              <span>12 años</span>
            </div>
          </div>
        </div>

        {/* Vital Signs Reference by Age */}
        <div className="p-3 bg-blue-50/70 border border-blue-200 rounded-2xl flex-shrink-0 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black uppercase text-blue-950 flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-blue-700" />
              Signos Vitales Normales para: {vitals.stage}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            <div className="p-1.5 bg-white rounded-xl border border-blue-100 shadow-2xs">
              <span className="text-[10px] text-slate-500 font-bold block">Frecuencia Cardíaca</span>
              <span className="font-black text-blue-900">{vitals.hr}</span>
            </div>
            <div className="p-1.5 bg-white rounded-xl border border-blue-100 shadow-2xs">
              <span className="text-[10px] text-slate-500 font-bold block">Frecuencia Respiratoria</span>
              <span className="font-black text-blue-900">{vitals.rr}</span>
            </div>
            <div className="p-1.5 bg-white rounded-xl border border-blue-100 shadow-2xs">
              <span className="text-[10px] text-slate-500 font-bold block">Temperatura Normal</span>
              <span className="font-black text-blue-900">{vitals.temp}</span>
            </div>
          </div>
        </div>

        {/* Medication Selector Pills */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            type="button"
            onClick={() => setSelectedMed('paracetamol')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              selectedMed === 'paracetamol' ? 'bg-pink-700 text-white shadow-2xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Pill className="w-3.5 h-3.5" />
            <span>Paracetamol (Fiebre/Dolor)</span>
          </button>
          <button
            type="button"
            onClick={() => setSelectedMed('ibuprofen')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              selectedMed === 'ibuprofen' ? 'bg-pink-700 text-white shadow-2xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Pill className="w-3.5 h-3.5" />
            <span>Ibuprofeno (Inflamación)</span>
          </button>
          <button
            type="button"
            onClick={() => setSelectedMed('sro')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              selectedMed === 'sro' ? 'bg-pink-700 text-white shadow-2xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Droplet className="w-3.5 h-3.5" />
            <span>Suero Oral (SRO)</span>
          </button>
        </div>

        {/* Active Medication Calculation Details */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-1">
          {selectedMed === 'paracetamol' && (
            <div className="p-4 bg-pink-50/60 border border-pink-200 rounded-2xl space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-black text-pink-950 uppercase tracking-wide">
                  Paracetamol (Acetaminofén) • 10 - 15 mg/kg por toma
                </h4>
                <span className="text-[10px] font-bold text-pink-900 bg-pink-200 px-2 py-0.5 rounded">
                  Cada 6 a 8 horas
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div className="p-2.5 bg-white rounded-xl border border-pink-200 shadow-2xs">
                  <span className="text-[10px] text-slate-500 font-bold block">DOSIS EN MILIGRAMOS</span>
                  <span className="text-base font-black text-pink-700">
                    {paracetamolDoseMgMin} - {paracetamolDoseMgMax} mg
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">por cada toma</span>
                </div>

                <div className="p-2.5 bg-white rounded-xl border border-pink-200 shadow-2xs">
                  <span className="text-[10px] text-slate-500 font-bold block">JARABE (160mg / 5ml)</span>
                  <span className="text-base font-black text-slate-900">
                    {paracetamolSyrup160mg5mlMin} - {paracetamolSyrup160mg5mlMax} ml
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">en jeringa dosificadora</span>
                </div>

                <div className="p-2.5 bg-white rounded-xl border border-pink-200 shadow-2xs">
                  <span className="text-[10px] text-slate-500 font-bold block">GOTAS (100mg / 1ml)</span>
                  <span className="text-base font-black text-slate-900">
                    {paracetamolDrops100mgMlMin} - {paracetamolDrops100mgMlMax} ml
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">o aprox {Math.round(weightKg * 2)} gotas</span>
                </div>
              </div>

              <p className="text-[11px] text-pink-900 font-semibold leading-relaxed">
                ⚠️ <strong>Regla de seguridad:</strong> No exceder de 4 a 5 tomas en 24 horas. Verifique siempre la concentración exacta en la caja del frasco.
              </p>
            </div>
          )}

          {selectedMed === 'ibuprofen' && (
            <div className="p-4 bg-purple-50/60 border border-purple-200 rounded-2xl space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-black text-purple-950 uppercase tracking-wide">
                  Ibuprofeno • 5 - 10 mg/kg por toma
                </h4>
                <span className="text-[10px] font-bold text-purple-900 bg-purple-200 px-2 py-0.5 rounded">
                  Cada 8 horas
                </span>
              </div>

              {ageMonths < 6 ? (
                <div className="p-3 bg-red-100 border border-red-300 rounded-xl text-xs text-red-950 font-bold flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-600 flex-shrink-0" />
                  <span>PROHIBIDO en bebés menores de 6 meses salvo indicación pediátrica expresa. Usar Paracetamol.</span>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div className="p-2.5 bg-white rounded-xl border border-purple-200 shadow-2xs">
                    <span className="text-[10px] text-slate-500 font-bold block">DOSIS EN MILIGRAMOS</span>
                    <span className="text-base font-black text-purple-700">
                      {ibuprofenDoseMgMin} - {ibuprofenDoseMgMax} mg
                    </span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">por cada toma</span>
                  </div>

                  <div className="p-2.5 bg-white rounded-xl border border-purple-200 shadow-2xs">
                    <span className="text-[10px] text-slate-500 font-bold block">JARABE INFANTIL (100mg / 5ml - 2%)</span>
                    <span className="text-base font-black text-slate-900">
                      {ibuprofenSyrup100mg5mlMin} - {ibuprofenSyrup100mg5mlMax} ml
                    </span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">por toma con alimentos</span>
                  </div>
                </div>
              )}

              <p className="text-[11px] text-purple-900 font-semibold leading-relaxed">
                ⚠️ Administrar siempre con algo en el estómago para proteger la mucosa gástrica.
              </p>
            </div>
          )}

          {selectedMed === 'sro' && (
            <div className="p-4 bg-teal-50/60 border border-teal-200 rounded-2xl space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-black text-teal-950 uppercase tracking-wide">
                  Terapia de Rehidratación Oral (SRO OMS)
                </h4>
                <span className="text-[10px] font-bold text-teal-900 bg-teal-200 px-2 py-0.5 rounded">
                  Reponer en 4 horas
                </span>
              </div>

              <div className="p-3 bg-white rounded-xl border border-teal-200 shadow-2xs">
                <span className="text-[10px] text-slate-500 font-bold block">VOLUMEN RECOMENDADO EN 4 HORAS</span>
                <span className="text-lg font-black text-teal-700">
                  {sroVolumeMinMl} - {sroVolumeMaxMl} ml
                </span>
                <span className="text-xs text-slate-600 block mt-1 leading-snug">
                  Administrar a cucharadas o sorbos pequeños cada 2 a 3 minutos. Si el niño vomita, esperar 10 minutos y reiniciar más despacio.
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-emerald-100 flex items-center justify-between flex-shrink-0">
          <span className="text-[11px] text-slate-500 font-medium">
            💡 Esta herramienta calcula dosis según guías clínicas de emergencia. Consulta a tu pediatra.
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl text-xs transition-colors cursor-pointer"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
};
