import React, { useState } from 'react';
import { AppImage } from '../components/AppImage';
import { useRoamers } from '../context/RoamersContext';
import { ASSETS } from '../data/initialData';

export const OfficialLoginScreen: React.FC = () => {
  const { official, updateOfficialCredentials, navigate } = useRoamers();
  const [idCode, setIdCode] = useState(official.idCode || '409218');
  const [phone, setPhone] = useState(official.phone || '98400 12345');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (idCode.replace(/\D/g, '').length < 6) {
      setError('Enter your 6-digit Official ID code.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setError('Enter your registered 10-digit official phone number.');
      return;
    }
    setError('');
    updateOfficialCredentials(idCode, phone);
    navigate('official-queue');
  };

  return (
    <div className="min-h-screen bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface flex flex-col justify-between">
      <div className="w-full max-w-[420px] md:max-w-4xl mx-auto px-page-margin py-gutter-xl flex-1 flex flex-col justify-between gap-gutter-lg">
        {/* Main Split on Desktop */}
        <div className="flex-1 flex flex-col md:grid md:grid-cols-2 md:items-center gap-gutter-xl">
          {/* Official Brand Header */}
          <header className="pt-gutter-lg md:pt-0 flex flex-col items-center md:items-start text-center md:text-left gap-gutter-md">
            <div className="w-full max-w-[240px] rounded-md overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest">
              <AppImage
                src={ASSETS.logo}
                alt="Roamers — Find. Rectify. Solve."
                className="w-full h-28 object-contain bg-light-surface-container-lowest"
                fallbackIcon="add_road"
                fallbackLabel="Roamers"
              />
            </div>

            <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container border border-light-primary dark:border-dark-primary">
              <span
                className="material-symbols-outlined text-[16px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                verified_user
              </span>
              <span className="font-label text-label-md">Verified Official Portal</span>
            </span>

            <div className="flex flex-col gap-gutter-xs max-w-sm">
              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                Official sign in
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                Inspect road reports within your 10–20 km zone and submit verified tick reports.
              </p>
            </div>
          </header>

          {/* Official Credentials Card */}
          <main className="w-full max-w-[400px] mx-auto md:mx-0 md:ml-auto">
            <form
              onSubmit={handleSubmit}
              className="rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-lg"
            >
              {/* 6-Digit Official ID Code */}
              <label className="w-full flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  6-Digit Official ID
                </span>
                <div className="relative flex items-center">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant absolute left-gutter-md pointer-events-none"
                  >
                    badge
                  </span>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={idCode}
                    onChange={(e) => setIdCode(e.target.value)}
                    placeholder="e.g., 409218"
                    className="w-full min-h-[44px] pl-10 pr-gutter-md py-gutter-sm rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant placeholder:dark:text-dark-on-surface-variant border border-light-outline-variant dark:border-dark-outline-variant focus:border-light-primary focus:dark:border-dark-primary focus:outline-none focus:ring-1 focus:ring-light-primary focus:dark:ring-dark-primary font-mono text-body-md tabular-nums tracking-widest"
                  />
                </div>
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  6-digit login code issued by your PWD or municipal division
                </span>
              </label>

              {/* Official Phone Number */}
              <label className="w-full flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  Official Phone Number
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
                    placeholder="98400 12345"
                    className="w-full min-h-[44px] px-gutter-md py-gutter-sm rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant placeholder:dark:text-dark-on-surface-variant border border-light-outline-variant dark:border-dark-outline-variant focus:border-light-primary focus:dark:border-dark-primary focus:outline-none focus:ring-1 focus:ring-light-primary focus:dark:ring-dark-primary font-mono text-body-md tabular-nums"
                  />
                </div>
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Registered mobile number for your 10–20 km verification zone
                </span>
              </label>

              {error && (
                <p className="font-body text-body-sm text-light-error dark:text-dark-error" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-gutter-sm min-h-[44px] px-gutter-xl py-gutter-md rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:bg-light-primary-container hover:dark:bg-dark-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  login
                </span>
                <span className="font-label text-label-lg">Sign In as Official</span>
              </button>
            </form>
          </main>
        </div>

        {/* Switch to Citizen Login Footer */}
        <footer className="flex flex-col items-center text-center gap-gutter-xs pb-gutter-md">
          <button
            type="button"
            onClick={() => navigate('citizen-login')}
            className="inline-flex items-center gap-gutter-xs min-h-[36px] px-gutter-md rounded-full text-light-primary dark:text-dark-primary hover:bg-light-surface-container-low hover:dark:bg-dark-surface-container-low transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              person
            </span>
            <span className="font-label text-label-md">
              Not an official? Switch to Citizen Login
            </span>
          </button>
        </footer>
      </div>
    </div>
  );
};
