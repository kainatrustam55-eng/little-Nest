import React, { useEffect, useState } from 'react';
import { SCHOOL_INFO } from '../data/schoolData';
import { X, Mail, CheckCircle2, Sparkles, Calendar, ArrowRight, Loader2, Tag } from 'lucide-react';

interface AdmissionsNewsletterPopupProps {
  isMainPage: boolean;
  onOpenApply: () => void;
  onScrollTo: (id: string) => void;
}

const SESSION_DISMISS_KEY = 'littlenest_newsletter_popup_dismissed';
const SUBSCRIBED_KEY = 'littlenest_newsletter_subscribed';

export const AdmissionsNewsletterPopup: React.FC<AdmissionsNewsletterPopupProps> = ({
  isMainPage,
  onOpenApply,
  onScrollTo,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [selectedProgram, setSelectedProgram] = useState('Playgroup (2–3 Yrs)');
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [posterError, setPosterError] = useState(false);

  useEffect(() => {
    if (!isMainPage) return;

    try {
      const alreadySubscribed = window.localStorage.getItem(SUBSCRIBED_KEY) === 'true';
      const dismissedThisSession = window.sessionStorage.getItem(SESSION_DISMISS_KEY) === 'true';
      if (alreadySubscribed || dismissedThisSession) {
        return;
      }
    } catch {
      // Ignore storage access errors in restricted browsers
    }

    const timer = window.setTimeout(() => {
      setIsOpen(true);
    }, 5500);

    return () => window.clearTimeout(timer);
  }, [isMainPage]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    try {
      window.sessionStorage.setItem(SESSION_DISMISS_KEY, 'true');
    } catch {
      // Ignore storage error
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail) return;

    setSubmitting(true);
    setErrorMsg('');

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${SCHOOL_INFO.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          email: trimmedEmail,
          program_interest: selectedProgram,
          offer_claimed: '25% OFF on Admission Fee (Session 2026-27)',
          _subject: '25% OFF Admission Fee Discount & Parent Signup (2026-27) - Little Nest Montessori',
          _template: 'table',
          source: 'Admissions 25% OFF Newsletter Popup (littlenestschool.com)',
        }),
      });

      if (!response.ok) {
        throw new Error('Subscription request failed');
      }

      setSubscribed(true);
      try {
        window.localStorage.setItem(SUBSCRIBED_KEY, 'true');
        window.localStorage.setItem('littlenest_subscriber_email', trimmedEmail);
      } catch {
        // Ignore storage error
      }
    } catch {
      setErrorMsg('Could not send right now. Please try again or reach us directly on WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-5 bg-stone-950/65 backdrop-blur-xs animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admissions-newsletter-heading"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="relative w-full max-w-4xl bg-[#FFFDF9] rounded-3xl overflow-hidden shadow-2xl border-2 border-amber-200 max-h-[92vh] overflow-y-auto">
        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-white/95 hover:bg-rose-50 text-stone-700 hover:text-[#F43F5E] border border-stone-200 shadow-md flex items-center justify-center transition-all cursor-pointer"
          aria-label="Close admissions newsletter popup"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          {/* Left Column: Admissions Open 2026-27 Pamphlet Image */}
          <div className="md:col-span-6 bg-gradient-to-br from-amber-50 via-rose-50/70 to-sky-50 flex items-center justify-center p-3 sm:p-4 border-b md:border-b-0 md:border-r border-amber-100">
            <div className="w-full max-w-md aspect-square rounded-2xl overflow-hidden bg-white shadow-md border border-white">
              {!posterError ? (
                <img
                  src="/little-nest-admissions-2026.webp"
                  alt="Little Nest Montessori Admissions Open 2026-27 Pamphlet for Playgroup, Nursery and Kindergarten in Sector I-14/3 Islamabad"
                  width={900}
                  height={900}
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (!img.src.endsWith('/little-nest-admissions-2026.png')) {
                      img.src = '/little-nest-admissions-2026.png';
                    } else {
                      setPosterError(true);
                    }
                  }}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-amber-100 via-rose-100 to-sky-100">
                  <div className="font-child text-2xl font-extrabold text-[#1E3A8A]">
                    Little Nest Montessori
                  </div>
                  <div className="mt-2 font-child text-lg font-extrabold text-[#F43F5E]">
                    Admissions Open 2026–27
                  </div>
                  <p className="mt-2 text-xs font-semibold text-stone-700">
                    Playgroup • Nursery • Kindergarten · Sector I-14/3, Islamabad
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Prominent Admission Fee Discount Offer & Email Sign-Up */}
          <div className="md:col-span-6 p-5 sm:p-7 flex flex-col justify-center bg-white">
            {subscribed ? (
              <div className="text-center space-y-4 py-3">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-extrabold uppercase tracking-wider">
                  <Tag className="w-3.5 h-3.5 text-rose-600" />
                  <span>25% OFF Admission Fee Reserved</span>
                </div>
                <h2 className="text-2xl font-extrabold text-[#1E3A8A]">
                  Your 25% OFF Discount &amp; Admissions Guide Are On the Way!
                </h2>
                <p className="text-sm text-stone-600 leading-relaxed">
                  We have registered <strong className="text-stone-900">{email}</strong> for{' '}
                  <strong className="text-[#BE123C]">25% OFF on Admission Fee</strong> for{' '}
                  <strong className="text-stone-900">{selectedProgram}</strong> (Session 2026–27). Mention your email when booking a campus visit or applying online!
                </p>

                <div className="pt-2 flex flex-col sm:flex-row gap-2.5 justify-center">
                  <button
                    type="button"
                    onClick={() => {
                      handleClose();
                      onOpenApply();
                    }}
                    className="px-5 py-3 rounded-full font-bold text-xs text-white bg-[#E11D48] hover:bg-[#BE123C] transition-all shadow-sm cursor-pointer inline-flex items-center justify-center gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Apply Online &amp; Claim 25% OFF</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      handleClose();
                      onScrollTo('book-visit');
                    }}
                    className="px-5 py-3 rounded-full font-bold text-xs text-[#1E3A8A] bg-sky-50 hover:bg-sky-100 border border-sky-200 transition-all cursor-pointer inline-flex items-center justify-center gap-1.5"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Book Campus Visit</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Prominent 25% OFF Admission Fee Callout Banner */}
                <div className="rounded-2xl bg-gradient-to-r from-[#6D28D9] via-[#DB2777] to-[#E11D48] p-4 sm:p-5 text-white shadow-lg border-2 border-amber-300/80">
                  <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-amber-200">
                    <Tag className="w-3.5 h-3.5 shrink-0" />
                    <span>Limited-Time Admissions 2026–27 Offer</span>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center px-3 py-1 rounded-xl bg-amber-300 text-stone-950 font-child text-2xl sm:text-3xl font-black tracking-tight shadow-sm">
                      25% OFF
                    </span>
                    <span className="font-child text-xl sm:text-2xl font-black leading-tight text-white">
                      on Admission Fee!
                    </span>
                  </div>
                  <p className="mt-2 text-xs font-medium text-rose-50 leading-snug">
                    Join our parent newsletter below to unlock <strong className="text-amber-200 font-extrabold">25% OFF your child’s admission fee</strong> &amp; receive the 2026–27 fee schedule.
                  </p>
                </div>

                <div>
                  <h2
                    id="admissions-newsletter-heading"
                    className="text-xl sm:text-2xl font-extrabold text-[#1E3A8A] leading-tight"
                  >
                    Claim 25% OFF Your Admission Fee
                  </h2>
                  <p className="mt-1.5 text-xs sm:text-sm text-stone-600 leading-relaxed">
                    Enter your email to receive your <strong className="text-[#BE123C] font-bold">25% OFF admission voucher</strong>, full fee structure &amp; morning tour invite in Sector I-14/3, Islamabad.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3.5">
                  {/* Age Group / Program Interest */}
                  <div role="group" aria-labelledby="newsletter-program-label">
                    <p id="newsletter-program-label" className="block text-xs font-bold text-stone-800 mb-1.5">
                      Select Child’s Program:
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {['Playgroup (2–3 Yrs)', 'Nursery (3–4 Yrs)', 'Kindergarten (4–6 Yrs)'].map(
                        (prog) => {
                          const shortLabel = prog.split(' ')[0];
                          const ageHint = prog.match(/\(([^)]+)\)/)?.[1] || '';
                          const active = selectedProgram === prog;
                          return (
                            <button
                              key={prog}
                              type="button"
                              onClick={() => setSelectedProgram(prog)}
                              className={`py-2 px-2 rounded-xl text-center border transition-all cursor-pointer ${
                                active
                                  ? 'bg-[#1E3A8A] text-white border-[#1E3A8A] shadow-xs'
                                  : 'bg-stone-50 text-stone-700 border-stone-200 hover:border-sky-300'
                              }`}
                            >
                              <span className="block text-xs font-bold leading-tight">{shortLabel}</span>
                              <span
                                className={`block text-[10px] mt-0.5 ${
                                  active ? 'text-sky-100' : 'text-stone-600'
                                }`}
                              >
                                {ageHint}
                              </span>
                            </button>
                          );
                        }
                      )}
                    </div>
                  </div>

                  {/* Email Input */}
                  <div>
                    <label
                      htmlFor="newsletter-popup-email"
                      className="block text-xs font-bold text-stone-800 mb-1"
                    >
                      Parent Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="newsletter-popup-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="parent@example.com"
                        className="w-full pl-10 pr-4 py-3 text-sm rounded-2xl border border-stone-300 focus:border-[#1E3A8A] focus:ring-2 focus:ring-sky-200 focus:outline-hidden bg-stone-50/60"
                      />
                    </div>
                  </div>

                  {errorMsg && (
                    <div className="text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 px-5 rounded-full font-bold text-sm text-white bg-gradient-to-r from-[#E11D48] to-[#BE123C] hover:from-[#BE123C] hover:to-[#9F1239] transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Unlocking Offer...</span>
                      </>
                    ) : (
                      <>
                        <span>Claim 25% OFF Admission Fee</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>

                {/* Quick Direct Links */}
                <div className="pt-2 border-t border-stone-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-stone-500">
                  <span className="font-semibold text-stone-700">25% OFF valid on limited Session 2026–27 seats.</span>
                  <button
                    type="button"
                    onClick={() => {
                      handleClose();
                      onOpenApply();
                    }}
                    className="font-bold text-[#1E3A8A] hover:text-[#F43F5E] underline cursor-pointer"
                  >
                    Enroll Directly →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
