import React, { useRef, useState } from 'react';
import { AppImage } from '../components/AppImage';
import { useRoamers } from '../context/RoamersContext';
import { ASSETS } from '../data/initialData';

export const CitizenLoginScreen: React.FC = () => {
  const { citizen, updateCitizenPhone, navigate } = useRoamers();
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState(citizen.phone || '98765 43210');
  const [otp, setOtp] = useState(['4', '8', '2', '1']);
  const [error, setError] = useState('');
  const otpRefs = useRef<Array<HTMLInputElement | null>>([]);

  const handleSendOtp = () => {
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Enter a valid 10-digit mobile number.');
      return;
    }
    setError('');
    setStep('otp');
  };

  const handleOtpChange = (index: number, value: string) => {
    const clean = value.replace(/\D/g, '').slice(-1);
    const next = [...otp];
    next[index] = clean;
    setOtp(next);
    if (clean && index < 3) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    if (otp.some((d) => !d)) {
      setError('Enter all 4 digits of your verification code.');
      return;
    }
    setError('');
    updateCitizenPhone(phone);
    navigate('citizen-home');
  };

  return (
    <div className="min-h-screen bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface flex flex-col justify-between">
      <div className="w-full max-w-[420px] md:max-w-4xl mx-auto px-page-margin py-gutter-lg flex-1 flex flex-col justify-between gap-gutter-lg">
        {/* Top Utility Bar */}
        <div className="flex items-center justify-between gap-gutter-sm">
          <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Citizen Portal
          </span>
          <button
            type="button"
            onClick={() => navigate('official-login')}
            aria-label="Verified Official Login"
            title="Verified Official Login"
            className="inline-flex items-center justify-center gap-gutter-xs min-w-[40px] h-10 px-gutter-sm rounded bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-secondary-container hover:dark:bg-dark-secondary-container hover:text-light-primary hover:dark:text-dark-primary transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              admin_panel_settings
            </span>
            <span className="hidden md:inline font-label text-label-md">Official Login</span>
          </button>
        </div>

        {/* Main Content Grid */}
        <div className="flex-1 flex flex-col md:grid md:grid-cols-2 md:items-center gap-gutter-xl py-gutter-md">
          {/* Brand Hero */}
          <header className="flex flex-col items-center md:items-start text-center md:text-left gap-gutter-md">
            <div className="w-full max-w-[260px] rounded-md overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest">
              <AppImage
                src={ASSETS.logo}
                alt="Roamers — Find. Rectify. Solve."
                className="w-full h-32 object-contain bg-light-surface-container-lowest"
                fallbackIcon="add_road"
                fallbackLabel="Roamers"
              />
            </div>
            <div className="flex flex-col gap-gutter-xs max-w-sm">
              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                Sign in with your phone
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                Report road issues using your camera and earn ₹1–₹10 once verified by local officials.
              </p>
            </div>
          </header>

          {/* Phone / OTP Entry Card */}
          <main className="w-full max-w-[400px] mx-auto md:mx-0 md:ml-auto">
            {step === 'phone' ? (
              <section
                aria-label="Phone number login"
                className="rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-lg"
              >
                <label className="w-full flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                    Mobile number
                  </span>
                  <div className="flex items-center gap-gutter-sm">
                    <span className="inline-flex items-center justify-center min-h-[44px] px-gutter-md rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">
                      +91
                    </span>
                    <input
                      type="tel"
                      inputMode="numeric"
                      maxLength={11}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="98765 43210"
                      aria-describedby="phone-hint"
                      className="w-full min-h-[44px] px-gutter-md py-gutter-sm rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant placeholder:dark:text-dark-on-surface-variant border border-light-outline-variant dark:border-dark-outline-variant focus:border-light-primary focus:dark:border-dark-primary focus:outline-none focus:ring-1 focus:ring-light-primary focus:dark:ring-dark-primary font-mono text-body-md tabular-nums"
                    />
                  </div>
                  <span
                    id="phone-hint"
                    className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
                  >
                    We&apos;ll send a one-time 4-digit SMS code to verify your number.
                  </span>
                </label>

                {error && (
                  <p className="font-body text-body-sm text-light-error dark:text-dark-error" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="button"
                  onClick={handleSendOtp}
                  className="w-full inline-flex items-center justify-center gap-gutter-sm min-h-[44px] px-gutter-xl py-gutter-md rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:bg-light-primary-container hover:dark:bg-dark-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    sms
                  </span>
                  <span className="font-label text-label-lg">Send Verification Code</span>
                </button>
              </section>
            ) : (
              <section
                aria-label="Enter verification code"
                className="rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-lg"
              >
                <div className="flex items-center justify-between gap-gutter-sm">
                  <div className="flex flex-col gap-gutter-xs">
                    <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      Enter 4-digit code
                    </h2>
                    <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                      Sent to +91 {phone}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setError('');
                      setStep('phone');
                    }}
                    className="inline-flex items-center justify-center min-h-[32px] px-gutter-md rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-primary dark:text-dark-primary border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container hover:dark:bg-dark-surface-container transition-colors cursor-pointer"
                  >
                    <span className="font-label text-label-md">Edit</span>
                  </button>
                </div>

                <div
                  className="grid grid-cols-4 gap-gutter-sm"
                  role="group"
                  aria-label="One-time passcode digits"
                >
                  {otp.map((digit, i) => (
                    <input
                      key={i}
                      ref={(el) => {
                        otpRefs.current[i] = el;
                      }}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      aria-label={`Digit ${i + 1}`}
                      value={digit}
                      onChange={(e) => handleOtpChange(i, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(i, e)}
                      className="h-12 text-center rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant focus:border-light-primary focus:dark:border-dark-primary focus:outline-none focus:ring-1 focus:ring-light-primary focus:dark:ring-dark-primary font-mono text-title-lg text-light-on-surface dark:text-dark-on-surface tabular-nums"
                    />
                  ))}
                </div>

                {error && (
                  <p className="font-body text-body-sm text-light-error dark:text-dark-error" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="button"
                  onClick={handleVerify}
                  className="w-full inline-flex items-center justify-center gap-gutter-sm min-h-[44px] px-gutter-xl py-gutter-md rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:bg-light-primary-container hover:dark:bg-dark-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    verified_user
                  </span>
                  <span className="font-label text-label-lg">Verify &amp; Continue</span>
                </button>
              </section>
            )}
          </main>
        </div>

        {/* Trust Footer */}
        <footer className="flex flex-col items-center text-center gap-gutter-xs pb-gutter-md">
          <div className="inline-flex items-center gap-gutter-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <span
              className="material-symbols-outlined text-[16px] text-light-primary dark:text-dark-primary"
              aria-hidden="true"
            >
              lock
            </span>
            <span className="font-body text-body-sm">
              Your phone number is used only for report updates and UPI rewards.
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
};
