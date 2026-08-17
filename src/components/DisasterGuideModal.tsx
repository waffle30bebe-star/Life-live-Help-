import React, { useState, useEffect } from 'react';
import { 
  X, 
  Flame, 
  Waves, 
  Zap, 
  Activity, 
  Backpack, 
  ShieldAlert, 
  CheckSquare, 
  Square, 
  Radio, 
  Compass, 
  AlertTriangle,
  FileText,
  LifeBuoy
} from 'lucide-react';
import { Language } from '../types';

interface DisasterGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

interface ChecklistItem {
  id: string;
  category: 'vital' | 'medical' | 'tools' | 'documents';
  label: string;
  description: string;
}

const CHECKLIST_ITEMS: ChecklistItem[] = [
  { id: 'water', category: 'vital', label: 'Agua Potable (4 Litros por persona/día)', description: 'Mínimo para 3 días (72 horas) para hidratación y saneamiento básico.' },
  { id: 'food', category: 'vital', label: 'Alimentos No Perecederos y Enlatados', description: 'Atún, barras energéticas, frutos secos, con abrelatas manual.' },
  { id: 'radio', category: 'tools', label: 'Radio Portátil AM/FM de Baterías o Manivela', description: 'Para sintonizar avisos de Defensa Civil y alertas meteorológicas.' },
  { id: 'flashlight', category: 'tools', label: 'Linterna LED y Baterías de Repuesto', description: 'Evita velas o fósforos en caso de fugas de gas tras terremotos.' },
  { id: 'firstaid', category: 'medical', label: 'Botiquín de Primeros Auxilios Completo', description: 'Gasas estériles, vendas, antiséptico, torniquete y tijeras de trauma.' },
  { id: 'meds', category: 'medical', label: 'Medicamentos Crónicos (Suministro de 7 días)', description: 'Insulina, antihipertensivos, inhaladores para asma y recetas médicas.' },
  { id: 'whistle', category: 'tools', label: 'Silbato de Emergencia de Alta Frecuencia', description: 'Mucho más eficiente y duradero que gritar bajo escombros.' },
  { id: 'multitool', category: 'tools', label: 'Navaja Multiusos o Pinzas', description: 'Herramienta para cortar cuerdas, cables o abrir suministros.' },
  { id: 'mask', category: 'medical', label: 'Mascarillas N95 o Cubrebocas contra Polvo/Humo', description: 'Protección pulmonar contra polvo de derrumbes o ceniza volcánica.' },
  { id: 'thermal_blanket', category: 'vital', label: 'Manta Térmica de Mylar (Isotérmica)', description: 'Previene la hipotermia y sirve como reflector de rescate.' },
  { id: 'docs', category: 'documents', label: 'Copia Impermeable de Documentos de Identidad', description: 'Cédula, pasaporte, pólizas y escrituras en bolsa hermética (Ziploc).' },
  { id: 'cash', category: 'documents', label: 'Dinero en Efectivo (Billetes de baja denominación)', description: 'Los cajeros automáticos y terminales no funcionan sin electricidad.' },
  { id: 'powerbank', category: 'tools', label: 'Batería Portátil (Power Bank) con Carga Completa', description: 'Para mantener el smartphone con la app Life Live Help y llamadas de SOS.' },
];

export const DisasterGuideModal: React.FC<DisasterGuideModalProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  const [activeTab, setActiveTab] = useState<'earthquake' | 'flood' | 'fire' | 'storm' | 'backpack' | 'signals'>('earthquake');
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('life_live_disaster_backpack_v1');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('life_live_disaster_backpack_v1', JSON.stringify(checkedItems));
    } catch {
      // ignore
    }
  }, [checkedItems]);

  if (!isOpen) return null;

  const toggleItem = (id: string) => {
    setCheckedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const completedCount = Object.values(checkedItems).filter(Boolean).length;
  const progressPercent = Math.round((completedCount / CHECKLIST_ITEMS.length) * 100);

  return (
    <div 
      id="disaster-guide-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/80 backdrop-blur-xs animate-fade-in"
    >
      <div 
        id="disaster-guide-card"
        className="w-full max-w-3xl bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-2xl space-y-4 max-h-[92vh] flex flex-col"
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-3.5 border-b border-slate-100 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-700 shadow-2xs">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 uppercase tracking-wide flex items-center gap-2">
                <span>Guía de Desastres Naturales & Resiliencia</span>
                <span className="px-2 py-0.5 bg-amber-100 text-amber-800 text-[10px] font-black rounded-full">
                  100% Offline
                </span>
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Protocolos de supervivencia, mochila de las 72 horas y rescate civil
              </p>
            </div>
          </div>
          <button
            id="close-disaster-modal-btn"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation Ribbon */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar flex-shrink-0 border-b border-slate-100">
          <button
            type="button"
            onClick={() => setActiveTab('earthquake')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 flex-shrink-0 cursor-pointer ${
              activeTab === 'earthquake'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>Terremotos / Sismos</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('flood')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 flex-shrink-0 cursor-pointer ${
              activeTab === 'flood'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <Waves className="w-3.5 h-3.5" />
            <span>Inundaciones</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('fire')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 flex-shrink-0 cursor-pointer ${
              activeTab === 'fire'
                ? 'bg-red-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <Flame className="w-3.5 h-3.5" />
            <span>Incendios Forestales</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('storm')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 flex-shrink-0 cursor-pointer ${
              activeTab === 'storm'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Tormentas & Huracanes</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('backpack')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 flex-shrink-0 cursor-pointer ${
              activeTab === 'backpack'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
            }`}
          >
            <Backpack className="w-3.5 h-3.5" />
            <span>Mochila 72 Horas ({progressPercent}%)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('signals')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 flex-shrink-0 cursor-pointer ${
              activeTab === 'signals'
                ? 'bg-slate-800 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Señales Tierra-Aire</span>
          </button>
        </div>

        {/* Tab Content Body */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1 text-slate-700 text-xs sm:text-sm">
          {/* TAB 1: TERREMOTOS */}
          {activeTab === 'earthquake' && (
            <div className="space-y-4 animate-fade-in">
              <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-2xl">
                <h3 className="font-bold text-amber-950 text-sm flex items-center gap-2 mb-1">
                  <Activity className="w-4 h-4 text-amber-600" />
                  Protocolo Internacional: Agacharse, Cubrirse y Sujetarse (Drop, Cover, Hold On)
                </h3>
                <p className="text-xs text-amber-900 leading-relaxed">
                  En estructuras modernas, colocarse bajo una mesa firme y sujetar las patas protege de la causa número 1 de muerte en sismos: <strong>caída de objetos pesados, techos falsos y vidrios</strong>.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl space-y-1.5">
                  <span className="text-[10px] font-black uppercase text-amber-700 px-2 py-0.5 bg-amber-100 rounded">1. ANTES</span>
                  <h4 className="font-bold text-slate-900 text-xs">Preparación</h4>
                  <ul className="text-xs text-slate-600 space-y-1 list-disc list-inside">
                    <li>Fijar estanterías pesadas y espejos a muros.</li>
                    <li>Identificar llaves maestras de gas, agua y luz.</li>
                    <li>Tener la Mochila de 72h junto a la puerta.</li>
                  </ul>
                </div>

                <div className="p-3 bg-red-50 border border-red-200 rounded-2xl space-y-1.5">
                  <span className="text-[10px] font-black uppercase text-red-700 px-2 py-0.5 bg-red-100 rounded">2. DURANTE</span>
                  <h4 className="font-bold text-red-950 text-xs">Supervivencia</h4>
                  <ul className="text-xs text-red-900 space-y-1 list-disc list-inside">
                    <li><strong>NO corras a las escaleras ni uses elevadores</strong>.</li>
                    <li>Protégete bajo escritorios o esquinas estructurales.</li>
                    <li>Aléjate de ventanales de vidrio.</li>
                  </ul>
                </div>

                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-2xl space-y-1.5">
                  <span className="text-[10px] font-black uppercase text-emerald-700 px-2 py-0.5 bg-emerald-100 rounded">3. DESPUÉS</span>
                  <h4 className="font-bold text-emerald-950 text-xs">Evacuación Segura</h4>
                  <ul className="text-xs text-emerald-900 space-y-1 list-disc list-inside">
                    <li>Cierra llaves de gas y baja interruptores.</li>
                    <li>Evacúa con calzado cerrado resistente.</li>
                    <li>Usa mensajes de texto en lugar de llamadas para no saturar la red.</li>
                  </ul>
                </div>
              </div>

              <div className="p-3 bg-slate-900 text-white rounded-2xl flex items-start gap-3">
                <Radio className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <div className="text-xs">
                  <p className="font-bold text-amber-300">Si quedas atrapado bajo escombros:</p>
                  <p className="text-slate-300 mt-0.5">
                    Cúbrete la boca con ropa para no respirar polvo. No prendas fósforos. Golpea tubos metálicos o paredes en intervalos de 3 toques rítmicos o usa la <strong>Sirena / Silbato</strong> de la app para guiar a los rescatistas con perros.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: INUNDACIONES */}
          {activeTab === 'flood' && (
            <div className="space-y-4 animate-fade-in">
              <div className="p-3.5 bg-blue-50 border border-blue-200 rounded-2xl">
                <h3 className="font-bold text-blue-950 text-sm flex items-center gap-2 mb-1">
                  <Waves className="w-4 h-4 text-blue-600" />
                  Regla de Oro: &quot;Turn Around, Don&apos;t Drown&quot; (No cruces corrientes)
                </h3>
                <p className="text-xs text-blue-900 leading-relaxed">
                  Apenas <strong>15 cm (6 pulgadas)</strong> de agua en movimiento pueden derribar a un adulto, y <strong>30 cm</strong> bastan para arrastrar un vehículo o camioneta.
                </p>
              </div>

              <div className="space-y-2">
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl space-y-1">
                  <h4 className="font-bold text-slate-900 text-xs">1. Evacuación Vertical</h4>
                  <p className="text-xs text-slate-600">
                    Si el agua sube rápido, sube a pisos superiores o tejados con tu mochila de emergencia. Lleva linterna o tela brillante para hacerte visible a helicópteros.
                  </p>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl space-y-1">
                  <h4 className="font-bold text-slate-900 text-xs">2. Desconexión Eléctrica</h4>
                  <p className="text-xs text-slate-600">
                    Nunca toques aparatos eléctricos ni interruptores si estás mojado o parado en agua acumulada. Hay alto riesgo de electrocución masiva.
                  </p>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl space-y-1">
                  <h4 className="font-bold text-slate-900 text-xs">3. Prevención de Infecciones y Toxinas</h4>
                  <p className="text-xs text-slate-600">
                    El agua de inundación contiene aguas residuales, pesticidas, químicos y serpientes/roedores desplazados. Desinfecta toda herida inmediatamente con antiséptico.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: INCENDIOS */}
          {activeTab === 'fire' && (
            <div className="space-y-4 animate-fade-in">
              <div className="p-3.5 bg-red-50 border border-red-200 rounded-2xl">
                <h3 className="font-bold text-red-950 text-sm flex items-center gap-2 mb-1">
                  <Flame className="w-4 h-4 text-red-600" />
                  Manejo de Humo y Gases Tóxicos (Monóxido de Carbono)
                </h3>
                <p className="text-xs text-red-900 leading-relaxed">
                  El humo caliente y tóxico sube al techo. El aire respirable y más fresco se encuentra en los primeros <strong>30 a 50 centímetros del suelo</strong>.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl space-y-1.5">
                  <h4 className="font-bold text-slate-900 text-xs">Técnica TPAP / PASS de Extintor</h4>
                  <ul className="text-xs text-slate-600 space-y-1">
                    <li><strong>T - Tirar:</strong> Quita el pasador de seguridad.</li>
                    <li><strong>P - Puntualizar:</strong> Apunta la manguera a la <em>base del fuego</em>, no a las llamas.</li>
                    <li><strong>A - Apretar:</strong> Presiona la manija con firmeza.</li>
                    <li><strong>P - Pasar:</strong> Mueve la boquilla de lado a lado.</li>
                  </ul>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl space-y-1.5">
                  <h4 className="font-bold text-slate-900 text-xs">Evacuación en Humo Espeso</h4>
                  <ul className="text-xs text-slate-600 space-y-1">
                    <li>Gatea pegado al piso hacia la salida.</li>
                    <li>Toca las puertas con el <em>dorso de la mano</em>; si está caliente, no la abras.</li>
                    <li>Si tu ropa se incendia: <strong>Detente, Tírate al suelo y Rueda</strong>.</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: TORMENTAS */}
          {activeTab === 'storm' && (
            <div className="space-y-4 animate-fade-in">
              <div className="p-3.5 bg-indigo-50 border border-indigo-200 rounded-2xl">
                <h3 className="font-bold text-indigo-950 text-sm flex items-center gap-2 mb-1">
                  <Zap className="w-4 h-4 text-indigo-600" />
                  Regla 30/30 para Tormentas Eléctricas
                </h3>
                <p className="text-xs text-indigo-900 leading-relaxed">
                  Si ves un relámpago y escuchas el trueno en menos de <strong>30 segundos</strong>, estás en rango de impacto directo. Busca refugio cerrado y espera <strong>30 minutos</strong> tras el último trueno antes de salir.
                </p>
              </div>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl space-y-1">
                <h4 className="font-bold text-slate-900 text-xs">Refugios Prohibidos en Tormentas</h4>
                <p className="text-xs text-slate-600">
                  Nunca te refugies bajo árboles aislados, estructuras metálicas abiertas o cerca de cuerpos de agua. En campo abierto sin refugio, agáchate de cuclillas con los talones juntos para minimizar el contacto con tierra.
                </p>
              </div>
            </div>
          )}

          {/* TAB 5: MOCHILA 72 HORAS */}
          {activeTab === 'backpack' && (
            <div className="space-y-4 animate-fade-in">
              <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-bold text-emerald-950 text-sm flex items-center gap-1.5">
                    <Backpack className="w-4 h-4 text-emerald-600" />
                    Kit de Supervivencia 72 Horas
                  </h3>
                  <p className="text-xs text-emerald-800 mt-0.5">
                    Equipamiento básico recomendado por Cruz Roja y Protección Civil.
                  </p>
                </div>
                <div className="text-right flex-shrink-0">
                  <span className="text-lg font-black text-emerald-700">{progressPercent}%</span>
                  <p className="text-[10px] font-bold text-emerald-800">{completedCount}/{CHECKLIST_ITEMS.length} listos</p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-emerald-500 transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              {/* Checklist Items */}
              <div className="space-y-2">
                {CHECKLIST_ITEMS.map((item) => {
                  const isChecked = !!checkedItems[item.id];
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      className={`w-full p-3 rounded-2xl border text-left transition-all flex items-start gap-3 cursor-pointer ${
                        isChecked
                          ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950'
                          : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800'
                      }`}
                    >
                      <div className="mt-0.5 flex-shrink-0 text-emerald-600">
                        {isChecked ? (
                          <CheckSquare className="w-4 h-4" />
                        ) : (
                          <Square className="w-4 h-4 text-slate-400" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-xs font-bold ${isChecked ? 'line-through opacity-80' : ''}`}>
                          {item.label}
                        </p>
                        <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                          {item.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 6: SEÑALES TIERRA-AIRE */}
          {activeTab === 'signals' && (
            <div className="space-y-4 animate-fade-in">
              <div className="p-3.5 bg-slate-900 text-white rounded-2xl">
                <h3 className="font-bold text-amber-400 text-sm flex items-center gap-1.5 mb-1">
                  <Compass className="w-4 h-4" />
                  Código Visual Internacional de Señales Tierra-Aire (ICAO / OACI)
                </h3>
                <p className="text-xs text-slate-300">
                  Traza estos símbolos sobre el suelo (con rocas, ramas, ropa o zanjas en la nieve) con al menos <strong>3 metros de longitud</strong> para que sean visibles desde aviones o helicópteros de búsqueda.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl text-center space-y-1">
                  <span className="text-2xl font-black text-red-600 tracking-wider">V</span>
                  <p className="text-xs font-bold text-slate-900">Requiere Asistencia</p>
                  <p className="text-[10px] text-slate-500">Estamos en peligro</p>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl text-center space-y-1">
                  <span className="text-2xl font-black text-red-600 tracking-wider">X</span>
                  <p className="text-xs font-bold text-slate-900">Asistencia Médica</p>
                  <p className="text-[10px] text-slate-500">Heridos graves</p>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl text-center space-y-1">
                  <span className="text-2xl font-black text-emerald-600 tracking-wider">N</span>
                  <p className="text-xs font-bold text-slate-900">NO / Negativo</p>
                  <p className="text-[10px] text-slate-500">No necesitamos</p>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl text-center space-y-1">
                  <span className="text-2xl font-black text-emerald-600 tracking-wider">Y</span>
                  <p className="text-xs font-bold text-slate-900">SÍ / Afirmativo</p>
                  <p className="text-[10px] text-slate-500">Confirmar mensaje</p>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl text-center space-y-1">
                  <span className="text-2xl font-black text-blue-600 tracking-wider">→</span>
                  <p className="text-xs font-bold text-slate-900">Dirección de Marcha</p>
                  <p className="text-[10px] text-slate-500">Avanzamos hacia allí</p>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl text-center space-y-1">
                  <span className="text-2xl font-black text-amber-600 tracking-wider">SOS</span>
                  <p className="text-xs font-bold text-slate-900">Socorro General</p>
                  <p className="text-[10px] text-slate-500">Universal</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 flex-shrink-0">
          <span>Fuente: Cruz Roja Internacional & Protección Civil</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl transition-colors cursor-pointer"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
};
