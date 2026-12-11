import { useEffect } from 'react';
import {
  CheckCircle2,
  LogIn,
  MessageCircle,
  ShieldCheck,
  Ticket,
  UserPlus,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getLocalizedService } from '../utils/localize';
import { buildWhatsAppLink } from '../utils/validation';

export function BookingModal() {
  const {
    data,
    locale,
    bookingModalOpen,
    bookingInitialServiceId,
    closeBookingModal,
    navigate,
    t,
  } = useApp();

  useEffect(() => {
    if (!bookingModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeBookingModal();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [bookingModalOpen, closeBookingModal]);

  if (!bookingModalOpen) return null;

  const services = data?.services || [];
  const categories = data?.categories || [];
  const selectedService = bookingInitialServiceId
    ? services.find((s) => s.id === Number(bookingInitialServiceId))
    : undefined;
  const localizedService = selectedService
    ? getLocalizedService(selectedService, locale, categories)
    : null;

  const handleGoToPortal = (mode: 'register' | 'login') => {
    const params = new URLSearchParams({ mode });
    if (selectedService) {
      params.set('service_id', String(selectedService.id));
    }
    closeBookingModal();
    navigate(`/portal?${params.toString()}`);
  };

  const whatsappMessage = localizedService
    ? t('booking_gate.wa_prefill_service').replace('{service}', localizedService.name)
    : t('booking_gate.wa_prefill');

  const whatsappAdminUrl = buildWhatsAppLink(
    data?.settings.whatsapp_number || '628214959955',
    whatsappMessage
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={closeBookingModal}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#123B67]/55 backdrop-blur-xs p-2.5 sm:p-4 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl max-h-[calc(100dvh-1.25rem)] sm:max-h-[90dvh] flex flex-col bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden my-auto animate-tp-scale-in"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 sm:gap-4 px-4 sm:px-6 py-4 sm:py-5 border-b border-slate-200 bg-[#F8FAFC] shrink-0">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#1687C9]/10 text-[#1687C9] flex items-center justify-center shrink-0 mt-0.5">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2 id="booking-modal-title" className="text-base sm:text-lg font-bold text-[#123B67] leading-snug">
                {t('booking_gate.title')}
              </h2>
              <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                {t('booking_gate.subtitle')}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeBookingModal}
            aria-label={t('booking.close')}
            className="p-2 text-slate-500 hover:text-[#123B67] rounded-lg hover:bg-slate-200/60 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 space-y-4 sm:space-y-5 flex-1 overflow-y-auto">
          {localizedService && (
            <div className="px-4 py-3 rounded-xl bg-sky-50 border border-sky-200 space-y-0.5">
              <span className="block text-[11px] font-semibold uppercase tracking-wide text-[#1687C9]">
                {t('booking_gate.selected_service')}
              </span>
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <span className="text-sm font-bold text-[#123B67]">
                  {localizedService.name}
                </span>
                {localizedService.price_label && (
                  <span className="text-xs font-semibold text-[#1687C9]">
                    {localizedService.price_label}
                  </span>
                )}
              </div>
            </div>
          )}

          <p className="text-sm text-slate-700 leading-relaxed">
            {t('booking_gate.intro')}
          </p>

          <ul className="space-y-2.5 bg-slate-50 border border-slate-200/80 rounded-xl p-4">
            <li className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
              <CheckCircle2 className="w-4 h-4 text-[#1687C9] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{t('booking_gate.benefit_1')}</span>
            </li>
            <li className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
              <CheckCircle2 className="w-4 h-4 text-[#1687C9] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{t('booking_gate.benefit_2')}</span>
            </li>
            <li className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
              <Ticket className="w-4 h-4 text-[#1687C9] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{t('booking_gate.benefit_3')}</span>
            </li>
          </ul>

          {/* Primary Account Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => handleGoToPortal('register')}
              data-testid="booking-gate-register-btn"
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#1687C9] hover:bg-[#123B67] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <UserPlus className="w-4 h-4" aria-hidden="true" />
              <span>{t('booking_gate.register_btn')}</span>
            </button>
            <button
              type="button"
              onClick={() => handleGoToPortal('login')}
              data-testid="booking-gate-login-btn"
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-[#123B67] text-sm font-semibold transition-colors cursor-pointer"
            >
              <LogIn className="w-4 h-4" aria-hidden="true" />
              <span>{t('booking_gate.login_btn')}</span>
            </button>
          </div>

          {/* WhatsApp Admin Support Section */}
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 space-y-3">
            <div className="space-y-1">
              <p className="text-xs sm:text-sm font-bold text-emerald-950">
                {t('booking_gate.question_title')}
              </p>
              <p className="text-xs text-emerald-900/90 leading-relaxed">
                {t('booking_gate.question_desc')}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <a
                href={whatsappAdminUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="booking-gate-whatsapp-btn"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{t('booking_gate.whatsapp_btn')}</span>
              </a>
              <button
                type="button"
                onClick={closeBookingModal}
                className="px-3 py-2 text-xs font-medium text-slate-600 hover:text-[#123B67] rounded-lg cursor-pointer"
              >
                {t('booking.close')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
