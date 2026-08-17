import React, { useState } from 'react';
import { 
  X, 
  MapPin, 
  Navigation, 
  Phone, 
  PhoneCall, 
  Building2, 
  ExternalLink, 
  ShieldAlert, 
  Search, 
  Compass, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  LocateFixed
} from 'lucide-react';
import { Language, PoisonControlCenter } from '../types';
import { POISON_CONTROL_CENTERS } from '../data/poisonCenters';

interface HospitalLocatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export const HospitalLocatorModal: React.FC<HospitalLocatorModalProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [geoStatus, setGeoStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [geoErrorMsg, setGeoErrorMsg] = useState('');
  const [searchPoisonQuery, setSearchPoisonQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'hospitals' | 'poisonCenters'>('hospitals');

  if (!isOpen) return null;

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setGeoStatus('error');
      setGeoErrorMsg('Tu navegador no soporta geolocalización GPS.');
      return;
    }

    setGeoStatus('loading');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserCoords({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
        setGeoStatus('success');
      },
      (err) => {
        setGeoStatus('error');
        setGeoErrorMsg(
          err.code === 1
            ? 'Permiso de ubicación denegado. Puedes buscar directamente en Google Maps o OpenStreetMap con los botones de abajo.'
            : 'No se pudo obtener la señal GPS exacta.'
        );
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const openMapsSearch = (type: 'emergency' | 'antivenom' | 'redcross') => {
    let query = 'hospital urgencias emergencias';
    if (type === 'antivenom') {
      query = 'hospital toxicologia banco de antiveneno';
    } else if (type === 'redcross') {
      query = 'cruz roja urgencias';
    }

    let url = `https://www.google.com/maps/search/${encodeURIComponent(query)}`;
    if (userCoords) {
      url = `https://www.google.com/maps/search/${encodeURIComponent(query)}/@${userCoords.lat},${userCoords.lng},14z`;
    }
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const openOpenStreetMap = () => {
    let url = 'https://www.openstreetmap.org';
    if (userCoords) {
      url = `https://www.openstreetmap.org/?mlat=${userCoords.lat}&mlon=${userCoords.lng}#map=15/${userCoords.lat}/${userCoords.lng}`;
    }
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const filteredPoisonCenters = POISON_CONTROL_CENTERS.filter((c) => {
    const q = searchPoisonQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      c.country.toLowerCase().includes(q) ||
      c.institutionName.toLowerCase().includes(q) ||
      c.specialty.toLowerCase().includes(q)
    );
  });

  return (
    <div 
      id="hospital-locator-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in"
    >
      <div 
        id="hospital-locator-modal-card"
        className="w-full max-w-2xl bg-white border border-emerald-100 rounded-3xl p-5 sm:p-6 shadow-2xl max-h-[92vh] flex flex-col space-y-4"
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-3.5 border-b border-emerald-100 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-200 flex items-center justify-center text-red-600 shadow-2xs">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 uppercase tracking-wider">
                Urgencias & Centros Toxicológicos
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Localización inmediata de hospitales, bancos de antídotos y líneas directas
              </p>
            </div>
          </div>
          <button
            id="close-hospital-locator-btn"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-emerald-50 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switcher */}
        <div className="flex items-center gap-1.5 bg-emerald-50/70 p-1 rounded-xl border border-emerald-200/80 flex-shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('hospitals')}
            className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'hospitals'
                ? 'bg-emerald-700 text-white shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>Hospitales Cercanos (GPS)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('poisonCenters')}
            className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'poisonCenters'
                ? 'bg-emerald-700 text-white shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Líneas Toxicológicas Oficiales</span>
          </button>
        </div>

        {/* Tab content */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1">
          {activeTab === 'hospitals' ? (
            <div className="space-y-4">
              {/* GPS Detection Box */}
              <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl space-y-3">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                  <div className="space-y-0.5">
                    <h3 className="text-xs font-black text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
                      <LocateFixed className="w-4 h-4 text-emerald-700" />
                      Detección de Ubicación GPS
                    </h3>
                    <p className="text-xs text-slate-600 font-medium">
                      {userCoords 
                        ? `GPS fijado: Lat ${userCoords.lat.toFixed(4)}, Lng ${userCoords.lng.toFixed(4)}`
                        : 'Detecta tu posición actual para calcular el hospital más cercano en tiempo récord.'}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleGetLocation}
                    disabled={geoStatus === 'loading'}
                    className="px-3 py-2 bg-emerald-700 hover:bg-emerald-800 disabled:bg-emerald-400 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-2xs transition-all cursor-pointer whitespace-nowrap"
                  >
                    <Compass className={`w-3.5 h-3.5 ${geoStatus === 'loading' ? 'animate-spin' : ''}`} />
                    <span>{geoStatus === 'loading' ? 'Obteniendo GPS...' : userCoords ? 'Actualizar GPS' : 'Detectar Mi Ubicación'}</span>
                  </button>
                </div>

                {geoStatus === 'error' && (
                  <div className="p-2.5 bg-amber-100/80 border border-amber-300 rounded-xl text-[11.5px] text-amber-900 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-amber-700 flex-shrink-0 mt-0.5" />
                    <span>{geoErrorMsg}</span>
                  </div>
                )}
              </div>

              {/* Direct Maps Action Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => openMapsSearch('emergency')}
                  className="p-3.5 bg-red-50 hover:bg-red-100/80 border border-red-200 rounded-2xl text-left transition-all group cursor-pointer shadow-2xs flex flex-col justify-between space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-8 h-8 rounded-lg bg-red-600 text-white flex items-center justify-center font-black text-xs">
                      24h
                    </div>
                    <ExternalLink className="w-4 h-4 text-red-600 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-slate-900">Urgencias Hospitalarias</h4>
                    <p className="text-[11px] text-slate-600">Salas de urgencia y trauma más cercanas</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => openMapsSearch('antivenom')}
                  className="p-3.5 bg-amber-50 hover:bg-amber-100/80 border border-amber-300 rounded-2xl text-left transition-all group cursor-pointer shadow-2xs flex flex-col justify-between space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-8 h-8 rounded-lg bg-amber-600 text-white flex items-center justify-center font-bold text-xs">
                      🧪
                    </div>
                    <ExternalLink className="w-4 h-4 text-amber-700 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-slate-900">Bancos de Antídotos</h4>
                    <p className="text-[11px] text-slate-600">Centros toxicológicos con sueros faboterápicos</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => openMapsSearch('redcross')}
                  className="p-3.5 bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200 rounded-2xl text-left transition-all group cursor-pointer shadow-2xs flex flex-col justify-between space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-bold text-xs">
                      🚑
                    </div>
                    <ExternalLink className="w-4 h-4 text-emerald-700 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-slate-900">Cruz Roja / Ambulancias</h4>
                    <p className="text-[11px] text-slate-600">Puestos de socorro y traslados</p>
                  </div>
                </button>
              </div>

              {/* Protocol advice banner */}
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl text-[11px] text-slate-600 space-y-1">
                <div className="font-bold text-slate-800 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-emerald-700" />
                  Recomendación para traslado en caso de mordedura o sospecha de veneno:
                </div>
                <p>
                  1. Llame antes al hospital para confirmar disponibilidad del faboterápico específico.<br />
                  2. Tome una foto clara de la especie o espécimen desde una distancia segura.<br />
                  3. Mantenga la extremidad inmovilizada y al paciente en calma durante el trayecto.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {/* Search input for poison centers */}
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Buscar país o centro toxicológico..."
                  value={searchPoisonQuery}
                  onChange={(e) => setSearchPoisonQuery(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-8 pr-3 py-2 text-xs text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
                />
              </div>

              {/* Poison Centers List */}
              <div className="space-y-2">
                {filteredPoisonCenters.map((center, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-white border border-slate-200 rounded-2xl shadow-2xs hover:border-emerald-300 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5"
                  >
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-base">{center.flag}</span>
                        <h4 className="text-xs font-black text-slate-900">
                          {center.country}
                        </h4>
                        {center.isTollFree && (
                          <span className="px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800 text-[9px] font-bold">
                            Línea Gratuita
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] font-semibold text-slate-700">
                        {center.institutionName}
                      </p>
                      <p className="text-[10.5px] text-slate-500">
                        {center.specialty} • <span className="font-mono text-emerald-700 font-semibold">{center.hours}</span>
                      </p>
                    </div>

                    <a
                      href={`tel:${center.phone.replace(/[^0-9+]/g, '')}`}
                      className="w-full sm:w-auto px-3.5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-black flex items-center justify-center gap-1.5 shadow-2xs transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      <span>{center.phone}</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="pt-3 border-t border-emerald-100 flex items-center justify-between flex-shrink-0">
          <p className="text-[11px] text-slate-500 font-medium">
            🚑 En caso de paro cardiorrespiratorio o asfixia, marque inmediatamente al 911.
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
