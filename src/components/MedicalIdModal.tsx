import React, { useState, useEffect } from 'react';
import { 
  X, 
  HeartHandshake, 
  Save, 
  Share2, 
  AlertCircle, 
  CheckCircle2, 
  QrCode, 
  Phone, 
  User as UserIcon, 
  Activity, 
  Pill, 
  FileHeart,
  Copy,
  Printer,
  CreditCard,
  CloudCheck
} from 'lucide-react';
import { EmergencyMedicalProfile, Language } from '../types';
import { User, auth } from '../lib/firebase';
import { syncMedicalProfileToFirestore, getMedicalProfileFromFirestore } from '../lib/firestoreSync';

interface MedicalIdModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  user?: User | null;
}

const STORAGE_KEY_MEDICAL_ID = 'life_live_emergency_medical_id_v1';

const DEFAULT_PROFILE: EmergencyMedicalProfile = {
  fullName: '',
  age: '',
  bloodType: 'O+',
  allergies: '',
  chronicConditions: '',
  currentMedications: '',
  emergencyContactName: '',
  emergencyContactPhone: '',
  emergencyContactRelation: 'Familiar',
  organDonor: true,
  medicalInsuranceNumber: '',
  specialNotes: '',
  lastUpdated: '',
};

export const MedicalIdModal: React.FC<MedicalIdModalProps> = ({
  isOpen,
  onClose,
  lang,
  user,
}) => {
  const [profile, setProfile] = useState<EmergencyMedicalProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_MEDICAL_ID);
      return saved ? JSON.parse(saved) : DEFAULT_PROFILE;
    } catch {
      return DEFAULT_PROFILE;
    }
  });

  const [isEditing, setIsEditing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [isWalletPrintView, setIsWalletPrintView] = useState(false);
  const [cloudSynced, setCloudSynced] = useState(false);

  // Sync from Firestore if user is logged in
  useEffect(() => {
    if (user?.uid) {
      getMedicalProfileFromFirestore(user.uid).then((remoteProfile) => {
        if (remoteProfile && remoteProfile.fullName) {
          setProfile(remoteProfile);
          localStorage.setItem(STORAGE_KEY_MEDICAL_ID, JSON.stringify(remoteProfile));
          setCloudSynced(true);
        }
      });
    }
  }, [user]);

  useEffect(() => {
    if (!profile.fullName && !profile.allergies && !profile.chronicConditions) {
      setIsEditing(true);
    }
  }, []);

  if (!isOpen) return null;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const updated: EmergencyMedicalProfile = {
      ...profile,
      lastUpdated: new Date().toLocaleDateString(lang === 'es' ? 'es-MX' : 'en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
    };
    setProfile(updated);
    localStorage.setItem(STORAGE_KEY_MEDICAL_ID, JSON.stringify(updated));

    if (user?.uid) {
      await syncMedicalProfileToFirestore(user.uid, updated);
      setCloudSynced(true);
    }

    setIsEditing(false);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const getShareableText = () => {
    return `🚨 FICHA MÉDICA DE RESCATE (ICE - LIFE LIVE HELP) 🚨
👤 Paciente: ${profile.fullName || 'No especificado'} (${profile.age ? `${profile.age} años` : ''})
🩸 Grupo Sanguíneo: ${profile.bloodType}
⚠️ Alergias: ${profile.allergies || 'Ninguna reportada'}
🩺 Condiciones Crónicas: ${profile.chronicConditions || 'Ninguna'}
💊 Medicamentos Actuales: ${profile.currentMedications || 'Ninguno'}
📞 Contacto de Emergencia: ${profile.emergencyContactName} (${profile.emergencyContactRelation}): ${profile.emergencyContactPhone}
🫀 Donante de Órganos: ${profile.organDonor ? 'SÍ' : 'NO'}
📝 Seguro / Póliza: ${profile.medicalInsuranceNumber || 'No especificado'}
${profile.specialNotes ? `Notas: ${profile.specialNotes}` : ''}`;
  };

  const handleCopyPass = () => {
    navigator.clipboard.writeText(getShareableText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Ficha Médica ICE - ${profile.fullName || 'Paciente'}`,
          text: getShareableText(),
        });
      } catch {
        handleCopyPass();
      }
    } else {
      handleCopyPass();
    }
  };

  const handlePrintWalletCard = () => {
    window.print();
  };

  return (
    <div 
      id="medical-id-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in"
    >
      <div 
        id="medical-id-modal-card"
        className="w-full max-w-xl bg-white border border-emerald-100 rounded-3xl p-5 sm:p-6 shadow-2xl max-h-[92vh] flex flex-col space-y-4"
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-3.5 border-b border-emerald-100 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-200 flex items-center justify-center text-red-600 shadow-2xs">
              <FileHeart className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-black text-slate-900 uppercase tracking-wider">
                  Ficha Médica ICE (Emergencias)
                </h2>
                {user && (
                  <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase border border-emerald-200 flex items-center gap-1">
                    <CloudCheck className="w-3 h-3 text-emerald-600" />
                    <span>Nube Sync</span>
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 font-medium">
                Información vital de acceso instantáneo para paramédicos y médicos de guardia
              </p>
            </div>
          </div>
          <button
            id="close-medical-id-btn"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-emerald-50 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Status banner */}
        {savedSuccess && (
          <div className="p-2.5 bg-emerald-100 border border-emerald-300 text-emerald-900 rounded-xl text-xs font-bold flex items-center gap-2 animate-fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-700" />
            <span>¡Ficha médica guardada y sincronizada de forma segura!</span>
          </div>
        )}

        {/* Content View / Edit Mode / Wallet Card View */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1">
          {isWalletPrintView ? (
            /* Tarjeta de Billetera Imprimible */
            <div className="space-y-4">
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-black text-emerald-950">Tarjeta ICE para Imprimir</h4>
                  <p className="text-[11px] text-emerald-800">Recorta y dóblala para llevarla en tu billetera o pegar en tu DNI</p>
                </div>
                <button
                  type="button"
                  onClick={handlePrintWalletCard}
                  className="px-3.5 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-black flex items-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Imprimir Tarjeta</span>
                </button>
              </div>

              {/* Anverso de la Tarjeta (Front) */}
              <div className="border-2 border-dashed border-slate-300 p-4 rounded-3xl space-y-3 bg-white">
                <div className="text-[10px] font-black uppercase text-slate-400">--- CORTAR POR AQUÍ (ANVERSO DE BILLETERA) ---</div>
                <div className="w-full max-w-sm mx-auto p-4 bg-gradient-to-r from-red-600 to-rose-700 text-white rounded-2xl shadow-md space-y-2">
                  <div className="flex items-center justify-between border-b border-red-400/60 pb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 bg-white text-red-600 rounded-lg flex items-center justify-center font-black text-sm">
                        +
                      </div>
                      <div>
                        <span className="text-[9px] font-black tracking-widest block uppercase text-red-100">TARJETA DE RESCATE</span>
                        <h4 className="text-xs font-black">EMERGENCIA MÉDICA ICE</h4>
                      </div>
                    </div>
                    <div className="px-2 py-0.5 bg-white text-red-700 rounded-lg font-black text-xs">
                      {profile.bloodType}
                    </div>
                  </div>

                  <div className="text-xs space-y-1">
                    <p className="font-bold text-sm">{profile.fullName || 'Nombre del Paciente'}</p>
                    <p className="text-[11px] text-red-100">
                      Alergias: <strong>{profile.allergies || 'Ninguna reportada'}</strong>
                    </p>
                    <p className="text-[11px] text-red-100">
                      Contacto SOS: <strong>{profile.emergencyContactPhone || 'Teléfono'}</strong> ({profile.emergencyContactName})
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsWalletPrintView(false)}
                className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-all cursor-pointer"
              >
                Volver a la vista digital
              </button>
            </div>
          ) : isEditing ? (
            <form onSubmit={handleSave} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                    Nombre Completo del Paciente
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej: Carlos Ramírez Morales"
                    value={profile.fullName}
                    onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                    Edad
                  </label>
                  <input
                    type="number"
                    placeholder="Ej: 34"
                    value={profile.age}
                    onChange={(e) => setProfile({ ...profile, age: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                    🩸 Grupo Sanguíneo y Factor Rh
                  </label>
                  <select
                    value={profile.bloodType}
                    onChange={(e) => setProfile({ ...profile, bloodType: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
                  >
                    {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'Desconocido'].map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                    🫀 Donante de Órganos
                  </label>
                  <div className="flex items-center gap-3 pt-1">
                    <label className="flex items-center gap-1.5 text-xs text-slate-800 font-semibold cursor-pointer">
                      <input
                        type="radio"
                        name="organDonor"
                        checked={profile.organDonor}
                        onChange={() => setProfile({ ...profile, organDonor: true })}
                        className="text-emerald-600"
                      />
                      <span>Sí, donante</span>
                    </label>
                    <label className="flex items-center gap-1.5 text-xs text-slate-800 font-semibold cursor-pointer">
                      <input
                        type="radio"
                        name="organDonor"
                        checked={!profile.organDonor}
                        onChange={() => setProfile({ ...profile, organDonor: false })}
                        className="text-emerald-600"
                      />
                      <span>No</span>
                    </label>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                  ⚠️ Alergias Críticas (Medicamentos / Alimentos / Venenos)
                </label>
                <input
                  type="text"
                  placeholder="Ej: Penicilina, AINEs, Picadura de abeja (Anafilaxia), Látex..."
                  value={profile.allergies}
                  onChange={(e) => setProfile({ ...profile, allergies: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                    🩺 Enfermedades o Condiciones Crónicas
                  </label>
                  <input
                    type="text"
                    placeholder="Ej: Diabetes tipo 1, Asma, Hipertensión, Marcapasos..."
                    value={profile.chronicConditions}
                    onChange={(e) => setProfile({ ...profile, chronicConditions: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                    💊 Medicación Habitual
                  </label>
                  <input
                    type="text"
                    placeholder="Ej: Insulina, Anticoagulantes (Warfarina), Salbutamol..."
                    value={profile.currentMedications}
                    onChange={(e) => setProfile({ ...profile, currentMedications: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="p-3 bg-red-50/60 border border-red-200 rounded-2xl space-y-2.5">
                <span className="text-xs font-black text-red-950 uppercase flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-red-700" />
                  Contacto de Emergencia Principal (ICE)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div className="sm:col-span-1">
                    <input
                      type="text"
                      placeholder="Nombre del contacto"
                      value={profile.emergencyContactName}
                      onChange={(e) => setProfile({ ...profile, emergencyContactName: e.target.value })}
                      className="w-full bg-white border border-red-200 rounded-xl px-2.5 py-1.5 text-xs text-slate-900 focus:outline-none"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      placeholder="Parentesco (Madre, Cónyuge...)"
                      value={profile.emergencyContactRelation}
                      onChange={(e) => setProfile({ ...profile, emergencyContactRelation: e.target.value })}
                      className="w-full bg-white border border-red-200 rounded-xl px-2.5 py-1.5 text-xs text-slate-900 focus:outline-none"
                    />
                  </div>
                  <div>
                    <input
                      type="tel"
                      placeholder="Teléfono (ej: +52 55...)"
                      value={profile.emergencyContactPhone}
                      onChange={(e) => setProfile({ ...profile, emergencyContactPhone: e.target.value })}
                      className="w-full bg-white border border-red-200 rounded-xl px-2.5 py-1.5 text-xs font-mono text-slate-900 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                {profile.fullName && (
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold cursor-pointer"
                  >
                    Cancelar
                  </button>
                )}
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-black flex items-center gap-1.5 shadow-2xs cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Guardar Ficha ICE</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              {/* Visual ICE Card Display */}
              <div className="p-4 bg-gradient-to-br from-red-500/10 via-white to-emerald-500/10 border-2 border-red-300 rounded-3xl shadow-sm space-y-3.5 relative overflow-hidden">
                <div className="flex items-start justify-between">
                  <div className="space-y-0.5">
                    <span className="text-[10px] uppercase font-black tracking-widest text-red-700">
                      PASAPORTE CLÍNICO DE EMERGENCIA
                    </span>
                    <h3 className="text-base font-black text-slate-900">
                      {profile.fullName || 'Paciente'}
                    </h3>
                    <p className="text-xs text-slate-600 font-medium">
                      {profile.age ? `${profile.age} años • ` : ''} Donante: {profile.organDonor ? 'Sí ✅' : 'No'}
                    </p>
                  </div>

                  <div className="px-3 py-1.5 bg-red-600 text-white rounded-2xl text-center shadow-2xs">
                    <span className="text-[9px] uppercase font-bold block opacity-80">GRUPO</span>
                    <span className="text-sm font-black tracking-wider">{profile.bloodType}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs">
                  <div className="p-2.5 bg-white/90 border border-red-200/80 rounded-xl space-y-0.5">
                    <span className="text-[10px] font-bold uppercase text-red-700 block">
                      ⚠️ ALERGIAS CONOCIDAS:
                    </span>
                    <p className="font-bold text-slate-900">
                      {profile.allergies || 'Ninguna declarada'}
                    </p>
                  </div>

                  <div className="p-2.5 bg-white/90 border border-slate-200 rounded-xl space-y-0.5">
                    <span className="text-[10px] font-bold uppercase text-slate-500 block">
                      🩺 CONDICIONES / CRÓNICAS:
                    </span>
                    <p className="font-semibold text-slate-800">
                      {profile.chronicConditions || 'Ninguna'}
                    </p>
                  </div>
                </div>

                {profile.currentMedications && (
                  <div className="p-2.5 bg-white/90 border border-slate-200 rounded-xl space-y-0.5 text-xs">
                    <span className="text-[10px] font-bold uppercase text-slate-500 block">
                      💊 MEDICACIÓN ACTUAL:
                    </span>
                    <p className="font-medium text-slate-800">
                      {profile.currentMedications}
                    </p>
                  </div>
                )}

                {profile.emergencyContactPhone && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-xl flex items-center justify-between">
                    <div className="space-y-0.5">
                      <span className="text-[10px] font-black uppercase text-red-800 block">
                        AVISAR EN CASO DE EMERGENCIA (ICE):
                      </span>
                      <p className="text-xs font-bold text-slate-900">
                        {profile.emergencyContactName} ({profile.emergencyContactRelation})
                      </p>
                    </div>
                    <a
                      href={`tel:${profile.emergencyContactPhone}`}
                      className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-black flex items-center gap-1 shadow-2xs"
                    >
                      <Phone className="w-3 h-3" />
                      <span>{profile.emergencyContactPhone}</span>
                    </a>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsEditing(true)}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                  >
                    ✏️ Editar Datos
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsWalletPrintView(true)}
                    className="px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <CreditCard className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Tarjeta de Billetera</span>
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleCopyPass}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copied ? '¡Copiado!' : 'Copiar Texto ICE'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleShare}
                    className="px-3.5 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-black flex items-center gap-1 shadow-2xs transition-colors cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>Compartir con Rescate</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="pt-3 border-t border-emerald-100 flex items-center justify-between flex-shrink-0">
          <p className="text-[10.5px] text-slate-500 font-medium">
            {user ? '☁️ Ficha sincronizada de forma segura en tu cuenta' : '🔒 Almacenada en este teléfono/navegador'}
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
