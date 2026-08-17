import React, { useState, useEffect } from 'react';
import { 
  X, 
  Heart, 
  Award, 
  CreditCard, 
  Check, 
  TrendingUp,
  ExternalLink,
  Copy,
  QrCode,
  Settings,
  Globe,
  Coins,
  ShieldCheck,
  Zap,
  Coffee,
  CheckCircle2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Language, CurrencyCode, CurrencyConfig, DonationTier } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

interface DonationModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  hasDonated: boolean;
  onDonationSuccess: (tier: string, amount: number) => void;
}

const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  MXN: {
    code: 'MXN',
    name: 'Peso Mexicano',
    symbol: '$',
    flag: '🇲🇽',
    rateToMxn: 1,
    defaultTiers: [50, 150, 350, 800],
  },
  USD: {
    code: 'USD',
    name: 'US Dollar',
    symbol: '$',
    flag: '🇺🇸',
    rateToMxn: 18.2,
    defaultTiers: [3, 10, 25, 50],
  },
  EUR: {
    code: 'EUR',
    name: 'Euro',
    symbol: '€',
    flag: '🇪🇺',
    rateToMxn: 19.8,
    defaultTiers: [3, 10, 25, 50],
  },
  ARS: {
    code: 'ARS',
    name: 'Peso Argentino',
    symbol: '$',
    flag: '🇦🇷',
    rateToMxn: 0.019,
    defaultTiers: [3000, 9000, 20000, 50000],
  },
  COP: {
    code: 'COP',
    name: 'Peso Colombiano',
    symbol: '$',
    flag: '🇨🇴',
    rateToMxn: 0.0044,
    defaultTiers: [12000, 35000, 80000, 180000],
  },
  CLP: {
    code: 'CLP',
    name: 'Peso Chileno',
    symbol: '$',
    flag: '🇨🇱',
    rateToMxn: 0.019,
    defaultTiers: [3000, 8000, 18000, 45000],
  },
  BRL: {
    code: 'BRL',
    name: 'Real Brasileiro',
    symbol: 'R$',
    flag: '🇧🇷',
    rateToMxn: 3.25,
    defaultTiers: [15, 45, 110, 250],
  },
};

const BASE_TIERS: DonationTier[] = [
  {
    id: 'tier_coffee',
    name: { es: 'Café Solidario', en: 'Solidarity Coffee', pt: 'Café Solidário', fr: 'Café Solidaire' },
    amountMxn: 50,
    icon: '☕',
    description: { 
      es: 'Cubre 100 consultas y triajes con IA en zonas rurales', 
      en: 'Covers 100 AI triage requests in rural zones', 
      pt: 'Cobre 100 consultas de triagem com IA', 
      fr: 'Couvre 100 requêtes de triage IA' 
    },
    badge: { es: 'Colaborador', en: 'Contributor', pt: 'Colaborador', fr: 'Contributeur' },
  },
  {
    id: 'tier_server',
    name: { es: 'Soporte de Servidor', en: 'Server Sponsor', pt: 'Apoio ao Servidor', fr: 'Soutien Serveur' },
    amountMxn: 150,
    icon: '⚡',
    popular: true,
    description: { 
      es: 'Mantiene el backend activo y seguro 24/7 por una semana', 
      en: 'Keeps secure backend running 24/7 for a week', 
      pt: 'Mantém o backend seguro 24/7 por uma semana', 
      fr: 'Maintient le serveur sécurisé 24/7' 
    },
    badge: { es: 'Guardián de Salud', en: 'Health Guardian', pt: 'Guardião da Saúde', fr: 'Gardien Santé' },
  },
  {
    id: 'tier_rural_kit',
    name: { es: 'Kit Fauna Rural', en: 'Rural Fauna Kit', pt: 'Kit Fauna Rural', fr: 'Kit Faune Rurale' },
    amountMxn: 350,
    icon: '🏥',
    description: { 
      es: 'Financia investigación toxicológica y ampliación de antídotos', 
      en: 'Funds toxicological database and antivenom expansion', 
      pt: 'Financia pesquisas toxicológicas e antídotos', 
      fr: 'Finance la recherche toxicologique et les antivenins' 
    },
    badge: { es: 'Héroe Comunitario', en: 'Community Hero', pt: 'Herói Comunitário', fr: 'Héros Santé' },
  },
  {
    id: 'tier_patron',
    name: { es: 'Patrocinador Vital', en: 'Vital Sponsor', pt: 'Patrocinador Vital', fr: 'Mécène Vital' },
    amountMxn: 800,
    icon: '💎',
    description: { 
      es: 'Aporte extraordinario para infraestructura abierta permanente', 
      en: 'Extraordinary grant for open-source health access', 
      pt: 'Aporte para infraestrutura comunitária aberta', 
      fr: 'Mécénat pour l\'accès aux soins de santé' 
    },
    badge: { es: 'Mecenas Vital', en: 'Vital Patron', pt: 'Mecenas Vital', fr: 'Mécène Vital' },
  },
];

const DEFAULT_MERCADO_PAGO_LINK = 'https://link.mercadopago.com.mx/magiqcodeai';
const DEFAULT_MERCADO_PAGO_ALIAS = 'magiqcodeai.mp';

export const DonationModal: React.FC<DonationModalProps> = ({
  isOpen,
  onClose,
  lang,
  hasDonated,
  onDonationSuccess,
}) => {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.es;

  // Currency selection (Default MXN as requested)
  const [selectedCurrency, setSelectedCurrency] = useState<CurrencyCode>(() => {
    const saved = localStorage.getItem('life_live_currency') as CurrencyCode;
    return saved && CURRENCIES[saved] ? saved : 'MXN';
  });

  const [selectedTierIndex, setSelectedTierIndex] = useState<number>(1);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'mercadopago' | 'card' | 'paypal' | 'crypto'>('mercadopago');
  const [isProcessing, setIsProcessing] = useState(false);
  const [justDonated, setJustDonated] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [showQrCode, setShowQrCode] = useState(false);
  const [showConfig, setShowConfig] = useState(false);

  // Creator's Mercado Pago Link / Alias state
  const [mpLink, setMpLink] = useState<string>(() => {
    const saved = localStorage.getItem('life_live_mercadopago_link');
    if (!saved || saved.includes('lifelivehelp')) {
      localStorage.setItem('life_live_mercadopago_link', DEFAULT_MERCADO_PAGO_LINK);
      return DEFAULT_MERCADO_PAGO_LINK;
    }
    return saved;
  });
  const [mpAlias, setMpAlias] = useState<string>(() => {
    const saved = localStorage.getItem('life_live_mercadopago_alias');
    if (!saved || saved.includes('lifelivehelp')) {
      localStorage.setItem('life_live_mercadopago_alias', DEFAULT_MERCADO_PAGO_ALIAS);
      return DEFAULT_MERCADO_PAGO_ALIAS;
    }
    return saved;
  });
  const [configSaved, setConfigSaved] = useState(false);

  useEffect(() => {
    localStorage.setItem('life_live_currency', selectedCurrency);
  }, [selectedCurrency]);

  if (!isOpen) return null;

  const currentCurrencyConfig = CURRENCIES[selectedCurrency] || CURRENCIES.MXN;
  const currentTierAmounts = currentCurrencyConfig.defaultTiers;
  const activeAmount = customAmount 
    ? parseFloat(customAmount) || currentTierAmounts[selectedTierIndex] 
    : currentTierAmounts[selectedTierIndex];

  const currentTier = BASE_TIERS[selectedTierIndex] || BASE_TIERS[1];

  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('life_live_mercadopago_link', mpLink);
    localStorage.setItem('life_live_mercadopago_alias', mpAlias);
    setConfigSaved(true);
    setTimeout(() => {
      setConfigSaved(false);
      setShowConfig(false);
    }, 1500);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(mpLink);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleDonate = () => {
    setIsProcessing(true);

    // If Mercado Pago selected, open checkout link
    if (paymentMethod === 'mercadopago') {
      try {
        window.open(mpLink, '_blank', 'noopener,noreferrer');
      } catch (e) {
        console.error(e);
      }
    }

    setTimeout(() => {
      setIsProcessing(false);
      setJustDonated(true);
      onDonationSuccess(currentTier.name[lang] || currentTier.name.es, activeAmount);

      // Trigger celebratory confetti
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#009ee3', '#10b981', '#059669', '#34d399', '#f43f5e'],
      });
    }, 800);
  };

  // Monthly goal in active currency
  const goalTargetMxn = 24000;
  const goalCurrentMxn = 16800;
  const goalTargetActive = Math.round(goalTargetMxn / currentCurrencyConfig.rateToMxn);
  const goalCurrentActive = Math.round(goalCurrentMxn / currentCurrencyConfig.rateToMxn);

  return (
    <div 
      id="donation-modal-container"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in"
    >
      <div 
        id="donation-modal-card"
        className="w-full max-w-xl bg-white border border-emerald-100 rounded-3xl p-5 sm:p-6 shadow-2xl max-h-[92vh] overflow-y-auto space-y-4"
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-3.5 border-b border-emerald-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shadow-2xs">
              <Heart className="w-6 h-6 text-rose-500 fill-rose-500 animate-pulse" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 uppercase tracking-wider">
                {t.donationTitle}
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                {t.donationSubtitle}
              </p>
            </div>
          </div>
          <button
            id="close-donation-modal-btn"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-emerald-50 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Currency Selector Ribbon */}
        <div className="flex flex-wrap items-center justify-between gap-2 p-3 bg-emerald-50/70 border border-emerald-200 rounded-2xl">
          <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-950">
            <Globe className="w-4 h-4 text-emerald-700" />
            <span>{t.currencySelectorLabel}</span>
          </div>

          <div className="flex items-center gap-1 overflow-x-auto max-w-full pb-1 sm:pb-0">
            {(Object.keys(CURRENCIES) as CurrencyCode[]).map((cCode) => {
              const c = CURRENCIES[cCode];
              const isSelected = selectedCurrency === cCode;
              return (
                <button
                  key={cCode}
                  type="button"
                  onClick={() => {
                    setSelectedCurrency(cCode);
                    setCustomAmount('');
                  }}
                  className={`px-2.5 py-1 rounded-xl text-xs font-black transition-all flex items-center gap-1 cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-700 text-white shadow-2xs scale-105 ring-2 ring-emerald-300'
                      : 'bg-white text-slate-700 border border-emerald-200 hover:bg-emerald-100/60'
                  }`}
                >
                  <span>{c.flag}</span>
                  <span>{c.code}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Goal Tracker Banner */}
        <div className="p-3.5 bg-emerald-50/40 border border-emerald-200 rounded-2xl space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-emerald-950 font-bold flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-700" />
              {t.monthlyGoalLabel}
            </span>
            <span className="font-mono font-black text-emerald-800">
              {currentCurrencyConfig.symbol}{goalCurrentActive.toLocaleString()} / {currentCurrencyConfig.symbol}{goalTargetActive.toLocaleString()} {currentCurrencyConfig.code} (70%)
            </span>
          </div>
          <div className="w-full bg-emerald-100 h-2 rounded-full overflow-hidden border border-emerald-200">
            <div className="bg-emerald-600 h-full rounded-full w-[70%]" />
          </div>
        </div>

        {/* Success State */}
        {(justDonated || hasDonated) && (
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-center space-y-1.5">
            <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center mx-auto text-emerald-700">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-xs font-black text-emerald-950 uppercase tracking-wide">
              {t.donatedSuccessBadge}
            </h3>
            <p className="text-xs text-emerald-800 font-medium">
              {t.donationThanks}
            </p>
          </div>
        )}

        {/* Tiers Grid */}
        <div className="space-y-2">
          <label className="block text-xs font-black text-slate-900">
            {t.selectTier}
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {BASE_TIERS.map((tier, idx) => {
              const isSelected = selectedTierIndex === idx && !customAmount;
              const tierAmount = currentTierAmounts[idx];

              return (
                <div
                  key={tier.id}
                  onClick={() => {
                    setSelectedTierIndex(idx);
                    setCustomAmount('');
                  }}
                  className={`p-3 rounded-2xl border cursor-pointer transition-all text-center relative select-none flex flex-col justify-between ${
                    isSelected
                      ? 'bg-emerald-50 border-emerald-600 text-emerald-950 shadow-sm ring-2 ring-emerald-600/40'
                      : 'bg-white border-slate-200/90 hover:border-emerald-300 text-slate-700 shadow-2xs'
                  }`}
                >
                  {tier.popular && (
                    <span className="absolute -top-2 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-[9px] font-black px-2 py-0.2 rounded-full shadow-2xs">
                      POPULAR
                    </span>
                  )}
                  <div>
                    <div className="text-xl mb-1">{tier.icon}</div>
                    <h4 className="text-xs font-black text-slate-900">
                      {tier.name[lang] || tier.name.es}
                    </h4>
                    <div className="text-sm font-black text-emerald-700 my-1 font-mono">
                      {currentCurrencyConfig.symbol}{tierAmount.toLocaleString()} {currentCurrencyConfig.code}
                    </div>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-1 line-clamp-2 font-medium">
                    {tier.description[lang] || tier.description.es}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Custom Amount Input */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-700 font-bold whitespace-nowrap">
            {t.customAmount}
          </span>
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-emerald-800 text-xs font-mono">
              {currentCurrencyConfig.symbol}
            </span>
            <input
              type="number"
              min="1"
              max="999999"
              placeholder={`Ej: ${currentTierAmounts[1]}`}
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              className="w-full bg-emerald-50/30 border border-emerald-200 rounded-xl pl-8 pr-16 py-2 text-xs text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none font-mono font-bold"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 font-black text-slate-400 text-[11px] font-mono">
              {currentCurrencyConfig.code}
            </span>
          </div>
        </div>

        {/* Payment Methods Section with Featured Mercado Pago */}
        <div className="space-y-2">
          <label className="block text-xs font-black text-slate-900">
            Método de pago:
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {/* Mercado Pago Button */}
            <button
              type="button"
              onClick={() => setPaymentMethod('mercadopago')}
              className={`p-2.5 rounded-xl text-xs font-black flex flex-col items-center justify-center gap-1 transition-all cursor-pointer relative ${
                paymentMethod === 'mercadopago'
                  ? 'bg-[#009ee3] text-white shadow-sm ring-2 ring-[#009ee3]/50'
                  : 'bg-sky-50/70 border border-sky-200 text-sky-950 hover:bg-sky-100'
              }`}
            >
              <div className="flex items-center gap-1">
                <span className="text-base">🤝</span>
                <span className="font-black tracking-tight">Mercado Pago</span>
              </div>
              <span className={`text-[9px] font-bold uppercase ${paymentMethod === 'mercadopago' ? 'text-sky-100' : 'text-sky-700'}`}>
                MXN • SPEI • Tarjeta • OXXO
              </span>
            </button>

            {/* Credit Card / Stripe */}
            <button
              type="button"
              onClick={() => setPaymentMethod('card')}
              className={`p-2.5 rounded-xl text-xs font-bold flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                paymentMethod === 'card'
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-emerald-50'
              }`}
            >
              <span className="text-base">💳</span>
              <span className="truncate">Tarjeta Bancaria</span>
            </button>

            {/* PayPal */}
            <button
              type="button"
              onClick={() => setPaymentMethod('paypal')}
              className={`p-2.5 rounded-xl text-xs font-bold flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                paymentMethod === 'paypal'
                  ? 'bg-blue-800 text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-blue-50'
              }`}
            >
              <span className="text-base">🅿️</span>
              <span>PayPal</span>
            </button>

            {/* Crypto / Wire */}
            <button
              type="button"
              onClick={() => setPaymentMethod('crypto')}
              className={`p-2.5 rounded-xl text-xs font-bold flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                paymentMethod === 'crypto'
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-amber-50'
              }`}
            >
              <span className="text-base">🪙</span>
              <span>Cripto / SPEI</span>
            </button>
          </div>
        </div>

        {/* Mercado Pago Dedicated Box when active */}
        {paymentMethod === 'mercadopago' && (
          <div className="p-4 bg-sky-50/60 border border-sky-200 rounded-2xl space-y-3 animate-fade-in">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#009ee3] flex items-center justify-center text-white font-bold text-sm shadow-2xs">
                  MP
                </div>
                <div>
                  <h4 className="text-xs font-black text-sky-950 uppercase tracking-wide">
                    {t.mercadoPagoTitle}
                  </h4>
                  <p className="text-[11px] text-sky-800 font-medium">
                    {t.mercadoPagoSubtitle}
                  </p>
                </div>
              </div>

              {/* Creator Settings Toggle */}
              <button
                type="button"
                onClick={() => setShowConfig(!showConfig)}
                title="Configurar enlace de Mercado Pago"
                className="p-1.5 text-sky-700 hover:text-sky-950 hover:bg-sky-100 rounded-lg transition-colors cursor-pointer"
              >
                <Settings className="w-4 h-4" />
              </button>
            </div>

            {/* Creator Configuration Panel (if toggled) */}
            {showConfig && (
              <form onSubmit={handleSaveConfig} className="p-3 bg-white border border-sky-300 rounded-xl space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sky-950">{t.mercadoPagoEditConfig}</span>
                  <span className="text-[10px] text-slate-400">Guarda tu link personal</span>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Enlace de Pago de Mercado Pago:
                  </label>
                  <input
                    type="url"
                    value={mpLink}
                    onChange={(e) => setMpLink(e.target.value)}
                    placeholder="https://link.mercadopago.com.mx/..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-mono"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Alias / CLABE / CVU de Transferencia:
                  </label>
                  <input
                    type="text"
                    value={mpAlias}
                    onChange={(e) => setMpAlias(e.target.value)}
                    placeholder="ej: javier.salud.mp"
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-mono"
                  />
                </div>
                <div className="flex items-center justify-between pt-1">
                  <button
                    type="submit"
                    className="px-3 py-1.5 bg-[#009ee3] hover:bg-[#0082ba] text-white rounded-lg font-bold text-xs cursor-pointer shadow-2xs"
                  >
                    {t.mercadoPagoSaveConfig}
                  </button>
                  {configSaved && (
                    <span className="text-emerald-700 font-bold text-[11px] flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" />
                      {t.mercadoPagoConfigSaved}
                    </span>
                  )}
                </div>
              </form>
            )}

            {/* Quick Link and QR Action Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={handleCopyLink}
                className="py-2 px-3 bg-white border border-sky-300 hover:bg-sky-50 text-sky-950 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
              >
                {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5 text-sky-700" />}
                <span>{copiedLink ? t.mercadoPagoCopied : t.mercadoPagoCopyLink}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowQrCode(!showQrCode)}
                className="py-2 px-3 bg-white border border-sky-300 hover:bg-sky-50 text-sky-950 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
              >
                <QrCode className="w-3.5 h-3.5 text-sky-700" />
                <span>{showQrCode ? 'Ocultar Código QR' : t.mercadoPagoQrTitle}</span>
              </button>
            </div>

            {/* Alias / SPEI Information Banner */}
            <div className="flex items-center justify-between text-[11px] bg-white p-2.5 rounded-xl border border-sky-200">
              <span className="text-sky-950 font-semibold">
                Alias de Transferencia: <strong className="font-mono text-sky-800">{mpAlias}</strong>
              </span>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(mpAlias);
                  alert(`Alias ${mpAlias} copiado`);
                }}
                className="text-sky-700 hover:text-sky-950 font-bold underline cursor-pointer"
              >
                Copiar Alias
              </button>
            </div>

            {/* QR Code Container if opened */}
            {showQrCode && (
              <div className="p-3 bg-white rounded-2xl border border-sky-300 text-center space-y-2 animate-fade-in">
                <p className="text-xs text-sky-900 font-bold">
                  {t.mercadoPagoQrHelp}
                </p>
                <div className="flex justify-center p-2 bg-white rounded-xl inline-block border border-slate-200">
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(mpLink)}`}
                    alt="Mercado Pago QR"
                    className="w-36 h-36 rounded-lg mx-auto"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <p className="text-[10px] text-slate-500 font-mono break-all px-2">
                  {mpLink}
                </p>
              </div>
            )}
          </div>
        )}

        {/* How your support is invested */}
        <div className="p-3 bg-emerald-50/40 rounded-2xl border border-emerald-100 text-xs space-y-1">
          <span className="font-bold text-[11px] text-emerald-950 uppercase tracking-wider block">
            {t.donorPerksTitle}
          </span>
          <ul className="text-[11px] text-slate-600 space-y-0.5 list-disc list-inside font-medium">
            <li>{t.donorPerk1}</li>
            <li>{t.donorPerk2}</li>
            <li>{t.donorPerk3}</li>
          </ul>
        </div>

        {/* Main Action Button */}
        <button
          id="submit-donation-btn"
          onClick={handleDonate}
          disabled={isProcessing}
          className={`w-full py-3.5 px-4 text-white rounded-xl text-xs font-black flex items-center justify-center gap-2 shadow-md hover:shadow-lg active:scale-98 transition-all cursor-pointer ${
            paymentMethod === 'mercadopago'
              ? 'bg-[#009ee3] hover:bg-[#0089c7]'
              : 'bg-emerald-600 hover:bg-emerald-700'
          }`}
        >
          {paymentMethod === 'mercadopago' ? (
            <ExternalLink className="w-4 h-4 text-white" />
          ) : (
            <Heart className="w-4 h-4 text-white fill-white" />
          )}
          <span>
            {isProcessing
              ? 'Abriendo pago seguro...'
              : paymentMethod === 'mercadopago'
                ? `${t.mercadoPagoPayBtn} (${currentCurrencyConfig.symbol}${activeAmount.toLocaleString()} ${currentCurrencyConfig.code})`
                : `Donar ${currentCurrencyConfig.symbol}${activeAmount.toLocaleString()} ${currentCurrencyConfig.code} (${currentTier.badge[lang] || currentTier.badge.es})`}
          </span>
        </button>
      </div>
    </div>
  );
};
