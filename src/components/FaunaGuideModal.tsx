import React, { useState } from 'react';
import { 
  X, 
  Search, 
  Bug, 
  ShieldAlert, 
  AlertTriangle, 
  Clock, 
  Check, 
  XCircle, 
  Filter, 
  Compass, 
  MapPin, 
  ChevronDown, 
  ChevronUp,
  Flame
} from 'lucide-react';
import { FaunaCategory, FaunaSpeciesRecord, Language } from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import { FAUNA_DATABASE } from '../data/faunaDatabase';

interface FaunaGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  preselectedFaunaId?: string | null;
}

export const FaunaGuideModal: React.FC<FaunaGuideModalProps> = ({
  isOpen,
  onClose,
  lang,
  preselectedFaunaId,
}) => {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.es;
  const [selectedCategory, setSelectedCategory] = useState<FaunaCategory | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedSpeciesId, setExpandedSpeciesId] = useState<string | null>(preselectedFaunaId || 'fauna_loxosceles');

  if (!isOpen) return null;

  const categories: { id: FaunaCategory | 'ALL'; label: string; icon: string }[] = [
    { id: 'ALL', label: t.filterAll, icon: '🌍' },
    { id: 'Arachnid', label: t.filterArachnid, icon: '🕷️' },
    { id: 'Reptile', label: t.filterReptile, icon: '🐍' },
    { id: 'Insect', label: t.filterInsect, icon: '🐝' },
    { id: 'Marine', label: t.filterMarine, icon: '🪼' },
  ];

  const filteredFauna = FAUNA_DATABASE.filter((item) => {
    const matchesCat = selectedCategory === 'ALL' || item.category === selectedCategory;
    const q = searchQuery.toLowerCase();
    const common = (item.commonName[lang] || item.commonName.es).toLowerCase();
    const sci = item.scientificName.toLowerCase();
    const symptoms = (item.characteristicSymptoms[lang] || []).join(' ').toLowerCase();

    const matchesSearch = !q || common.includes(q) || sci.includes(q) || symptoms.includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <div 
      id="fauna-guide-modal-container"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in"
    >
      <div className="w-full max-w-2xl bg-white border border-emerald-100 rounded-3xl p-4 sm:p-6 shadow-2xl max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between pb-3.5 border-b border-emerald-100 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700 shadow-2xs">
              <Bug className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 uppercase tracking-wider">
                {t.faunaCatalogTitle}
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                {t.faunaCatalogSubtitle}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-emerald-50 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar & Category Filter Pills */}
        <div className="py-3.5 space-y-2.5 flex-shrink-0">
          <div className="relative">
            <Search className="w-4 h-4 text-emerald-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por especie, síntoma o nombre (ej: Reclusa, Cascabel, Medusa)..."
              className="w-full bg-emerald-50/40 border border-emerald-200 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-800 focus:border-emerald-600 focus:bg-white focus:outline-none placeholder:text-slate-400 font-medium"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCategory(c.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                  selectedCategory === c.id
                    ? 'bg-emerald-600 text-white shadow-2xs'
                    : 'bg-emerald-50/70 text-emerald-900 border border-emerald-200/80 hover:bg-emerald-100'
                }`}
              >
                <span>{c.icon}</span>
                <span>{c.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Species Records List */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-1">
          {filteredFauna.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-400 font-medium">
              No se encontraron especies con ese criterio de búsqueda.
            </div>
          ) : (
            filteredFauna.map((species) => {
              const isExpanded = expandedSpeciesId === species.id;
              const commonName = species.commonName[lang] || species.commonName.es;
              const dangerTag = species.dangerTag[lang] || species.dangerTag.es;
              const antivenom = species.antivenomWindow[lang] || species.antivenomWindow.es;

              const isCritical = species.riskLevel === 'CRITICAL';

              return (
                <div
                  key={species.id}
                  className={`rounded-2xl border transition-all ${
                    isExpanded
                      ? 'bg-emerald-50/30 border-emerald-300 shadow-sm'
                      : 'bg-white border-slate-200/90 hover:border-emerald-200 shadow-2xs'
                  }`}
                >
                  {/* Item Accordion Header */}
                  <div
                    onClick={() => setExpandedSpeciesId(isExpanded ? null : species.id)}
                    className="p-3.5 flex items-center justify-between cursor-pointer select-none"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold ${
                          isCritical
                            ? 'bg-red-50 text-red-700 border border-red-200'
                            : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}
                      >
                        {species.category === 'Arachnid' ? '🕷️' : species.category === 'Reptile' ? '🐍' : species.category === 'Marine' ? '🪼' : '🐝'}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-xs sm:text-sm font-black text-slate-900">
                            {commonName}
                          </h3>
                          <span
                            className={`text-[9.5px] font-black uppercase px-2 py-0.5 rounded-full ${
                              isCritical
                                ? 'bg-red-100 text-red-800 border border-red-200'
                                : 'bg-amber-100 text-amber-800 border border-amber-200'
                            }`}
                          >
                            {species.riskLevel}
                          </span>
                        </div>
                        <p className="text-[11px] font-mono text-slate-500 italic">
                          {species.scientificName}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="hidden sm:inline-block text-[10.5px] text-amber-900 font-bold bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                        {dangerTag}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-emerald-700" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400" />
                      )}
                    </div>
                  </div>

                  {/* Expanded Details Body */}
                  {isExpanded && (
                    <div className="p-4 pt-0 border-t border-emerald-100 space-y-3 mt-1 text-xs">
                      {/* Antivenom & Timing Warning */}
                      <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl flex items-center justify-between text-amber-950 font-medium">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-amber-700 flex-shrink-0" />
                          <div>
                            <span className="font-bold text-[11px] block">{t.antivenomWindowLabel}</span>
                            <span className="text-[11.5px] font-black text-amber-950">{antivenom}</span>
                          </div>
                        </div>
                        {species.emergencyCallRecommended && (
                          <span className="text-[10px] bg-red-600 text-white font-bold px-2 py-1 rounded shadow-2xs">
                            URGENCIA HOSPITALARIA
                          </span>
                        )}
                      </div>

                      {/* Visual Key Points & Symptoms */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div className="p-3 bg-white rounded-xl border border-emerald-100 space-y-1 shadow-2xs">
                          <span className="font-bold text-[11px] text-emerald-950 uppercase tracking-wider block">
                            Identificación Visual:
                          </span>
                          <ul className="list-disc list-inside text-[11px] text-slate-600 space-y-1 font-medium">
                            {(species.visualKeyPoints[lang] || species.visualKeyPoints.es).map((p, i) => (
                              <li key={i}>{p}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="p-3 bg-white rounded-xl border border-emerald-100 space-y-1 shadow-2xs">
                          <span className="font-bold text-[11px] text-emerald-950 uppercase tracking-wider block">
                            {t.symptomsLabel}
                          </span>
                          <ul className="list-disc list-inside text-[11px] text-slate-600 space-y-1 font-medium">
                            {(species.characteristicSymptoms[lang] || species.characteristicSymptoms.es).map((s, i) => (
                              <li key={i}>{s}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* DOs & DONTs Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl space-y-1 text-emerald-950">
                          <span className="font-bold text-[11px] text-emerald-800 flex items-center gap-1">
                            <Check className="w-3.5 h-3.5 text-emerald-600" /> {t.dosLabel}
                          </span>
                          <ul className="list-disc list-inside text-[10.5px] space-y-1 font-medium">
                            {(species.firstAidDos[lang] || species.firstAidDos.es).map((d, i) => (
                              <li key={i}>{d}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="p-3 bg-red-50 border border-red-200 rounded-xl space-y-1 text-red-950">
                          <span className="font-bold text-[11px] text-red-800 flex items-center gap-1">
                            <XCircle className="w-3.5 h-3.5 text-red-600" /> {t.dontsLabel}
                          </span>
                          <ul className="list-disc list-inside text-[10.5px] space-y-1 font-medium">
                            {(species.firstAidDonts[lang] || species.firstAidDonts.es).map((d, i) => (
                              <li key={i}>{d}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Habitat & Regional Occurrence */}
                      <div className="text-[10.5px] text-slate-500 flex items-center gap-1.5 pt-1 font-medium">
                        <MapPin className="w-3 h-3 text-emerald-600" />
                        <span>Hábitat y distribución: {species.regionalOccurrence[lang] || species.regionalOccurrence.es}</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
