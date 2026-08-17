import React, { useState, useEffect } from 'react';
import { 
  X, 
  PackageCheck, 
  CheckCircle2, 
  Circle, 
  AlertTriangle, 
  Sparkles, 
  Filter, 
  RefreshCw, 
  Printer, 
  Share2, 
  ShieldCheck,
  Plus
} from 'lucide-react';
import { Language, FirstAidKitItem } from '../types';
import { DEFAULT_FIRST_AID_KIT } from '../data/firstAidKitData';

interface FirstAidKitModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

const STORAGE_KEY = 'life_live_help_kit_items';

export const FirstAidKitModal: React.FC<FirstAidKitModalProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  const [items, setItems] = useState<FirstAidKitItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return DEFAULT_FIRST_AID_KIT;
  });

  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [activePriority, setActivePriority] = useState<string>('ALL');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  if (!isOpen) return null;

  const toggleCheck = (id: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  };

  const handleResetKit = () => {
    if (window.confirm('¿Deseas restaurar la lista del botiquín al estándar recomendado?')) {
      setItems(DEFAULT_FIRST_AID_KIT);
    }
  };

  const filteredItems = items.filter((item) => {
    const matchesCategory = activeCategory === 'ALL' || item.category === activeCategory;
    const matchesPriority = activePriority === 'ALL' || item.priority === activePriority;
    return matchesCategory && matchesPriority;
  });

  const totalCount = items.length;
  const checkedCount = items.filter((i) => i.checked).length;
  const progressPercent = Math.round((checkedCount / totalCount) * 100);

  const categories = [
    { key: 'ALL', label: 'Todos' },
    { key: 'WOUNDS', label: 'Heridas & Curaciones' },
    { key: 'MEDICATIONS', label: 'Medicamentos & SRO' },
    { key: 'IMMOBILIZATION', label: 'Inmovilización' },
    { key: 'EQUIPMENT', label: 'Herramientas & Protección' },
    { key: 'SPECIALIZED', label: 'Avanzado & Rescate' },
  ];

  return (
    <div 
      id="first-aid-kit-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in"
    >
      <div 
        id="first-aid-kit-modal-card"
        className="w-full max-w-2xl bg-white border border-emerald-100 rounded-3xl p-5 sm:p-6 shadow-2xl max-h-[92vh] flex flex-col space-y-4"
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-3.5 border-b border-emerald-100 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 shadow-2xs">
              <PackageCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 uppercase tracking-wider">
                Auditoría del Botiquín de Primeros Auxilios
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Checklist interactivo y estándar internacional para hogar, vehículo o campamento
              </p>
            </div>
          </div>
          <button
            id="close-kit-modal-btn"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-emerald-50 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Readiness Progress Bar */}
        <div className="p-3.5 bg-emerald-50/80 border border-emerald-200/90 rounded-2xl space-y-2 flex-shrink-0">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-emerald-950 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              Nivel de Preparación del Botiquín:
            </span>
            <span className="text-emerald-800 font-black">
              {checkedCount} de {totalCount} listos ({progressPercent}%)
            </span>
          </div>
          <div className="w-full h-2.5 bg-emerald-200/60 rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-300 rounded-full ${
                progressPercent >= 80 ? 'bg-emerald-600' : progressPercent >= 50 ? 'bg-amber-500' : 'bg-red-500'
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          {progressPercent < 70 && (
            <p className="text-[11px] text-amber-800 font-medium flex items-center gap-1">
              <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0 text-amber-600" />
              Te faltan insumos esenciales para actuar ante mordeduras o hemorragias graves.
            </p>
          )}
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 flex-shrink-0">
          {categories.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => setActiveCategory(cat.key)}
              className={`px-3 py-1 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeCategory === cat.key
                  ? 'bg-emerald-700 text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto space-y-2 pr-1">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => toggleCheck(item.id)}
              className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 select-none ${
                item.checked
                  ? 'bg-emerald-50/50 border-emerald-200 hover:bg-emerald-50'
                  : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/50'
              }`}
            >
              <button
                type="button"
                className="mt-0.5 text-emerald-700 flex-shrink-0 cursor-pointer"
              >
                {item.checked ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 fill-emerald-100" />
                ) : (
                  <Circle className="w-5 h-5 text-slate-300" />
                )}
              </button>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className={`text-xs font-bold ${item.checked ? 'text-slate-900 line-through opacity-80' : 'text-slate-900'}`}>
                    {item.name}
                  </h4>
                  <span className={`px-2 py-0.5 rounded text-[9.5px] font-black uppercase ${
                    item.priority === 'ESSENTIAL'
                      ? 'bg-red-100 text-red-800'
                      : item.priority === 'OUTDOOR'
                      ? 'bg-teal-100 text-teal-800'
                      : 'bg-slate-100 text-slate-700'
                  }`}>
                    {item.priority === 'ESSENTIAL' ? 'Imprescindible' : item.priority === 'OUTDOOR' ? 'Campo / Montaña' : 'Recomendado'}
                  </span>
                  <span className="text-[11px] font-bold text-slate-500">
                    • Cantidad: {item.quantity}
                  </span>
                </div>
                <p className="text-[11.5px] text-slate-600 mt-1 leading-snug">
                  {item.description}
                </p>
                {item.expiryNote && (
                  <span className="text-[10px] font-semibold text-amber-700 block mt-0.5">
                    ⏳ {item.expiryNote}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="pt-3 border-t border-emerald-100 flex items-center justify-between flex-shrink-0">
          <button
            type="button"
            onClick={handleResetKit}
            className="px-3 py-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center gap-1.5 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Restablecer Lista</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: 'Checklist Botiquín Life Live Help',
                    text: `He completado el ${progressPercent}% de mi botiquín de emergencia en Life Live Help.`,
                    url: window.location.href,
                  }).catch(() => {});
                } else {
                  alert('Lista guardada localmente en tu dispositivo.');
                }
              }}
              className="px-3.5 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold rounded-xl text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Compartir Estado</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl text-xs transition-colors cursor-pointer"
            >
              Guardar y Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
