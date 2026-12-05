import React, { useState } from 'react';
import { AppImage } from '../components/AppImage';
import { PortalShell } from '../components/PortalShell';
import { ToggleSwitch } from '../components/ToggleSwitch';
import { useRoamers } from '../context/RoamersContext';
import { ASSETS } from '../data/initialData';

export const CitizenProfileScreen: React.FC = () => {
  const {
    citizen,
    citizenStats,
    isDark,
    toggleDarkMode,
    updateCitizenUpi,
    toggleCitizenSetting,
    navigate,
  } = useRoamers();

  const [editingUpi, setEditingUpi] = useState(false);
  const [upiDraft, setUpiDraft] = useState(citizen.upiId);

  const handleSaveUpi = () => {
    if (upiDraft.trim()) {
      updateCitizenUpi(upiDraft.trim());
    }
    setEditingUpi(false);
  };

  return (
    <PortalShell portal="citizen">
      {/* Contextual Header */}
      <header className="sticky top-0 z-20 bg-light-surface dark:bg-dark-surface border-b border-light-outline-variant dark:border-dark-outline-variant px-page-margin py-gutter-md flex items-center justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-md min-w-0">
          <button
            type="button"
            onClick={() => navigate('citizen-home')}
            aria-label="Go back"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low hover:dark:bg-dark-surface-container-low transition-colors cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_back
            </span>
          </button>
          <div className="flex flex-col min-w-0">
            <h1 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface truncate">
              Profile &amp; Settings
            </h1>
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
              Citizen Account
            </span>
          </div>
        </div>

        <AppImage
          src={ASSETS.logo}
          alt="Roamers"
          className="h-9 w-20 p-1 object-contain bg-light-surface-container-lowest rounded border border-light-outline-variant dark:border-dark-outline-variant shrink-0 lg:hidden"
          fallbackIcon="add_road"
        />
      </header>

      {/* Main Profile & Settings Content */}
      <main className="flex-1 px-page-margin py-gutter-lg flex flex-col gap-gutter-lg">
        {/* Profile Identity Block */}
        <article className="w-full rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center gap-gutter-md">
            <AppImage
              src={citizen.avatarUrl}
              alt={citizen.name}
              className="w-16 h-16 rounded-full object-cover border border-light-outline-variant dark:border-dark-outline-variant shrink-0"
              fallbackIcon="person"
            />
            <div className="flex flex-col gap-gutter-xs min-w-0">
              <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface truncate">
                {citizen.name}
              </h2>
              <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                {citizen.handle} • {citizen.city}
              </span>
              <span className="inline-flex items-center gap-gutter-xs self-start px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container">
                <span
                  className="material-symbols-outlined text-[14px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  verified
                </span>
                <span className="font-label text-label-sm">Verified Citizen</span>
              </span>
            </div>
          </div>

          <div className="pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant grid grid-cols-3 gap-gutter-sm text-center">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                {citizenStats.totalReports}
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Reports
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-title text-title-md text-light-primary dark:text-dark-primary tabular-nums">
                {citizenStats.verifiedCount}
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Verified Ticks
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-title text-title-md text-success tabular-nums">
                ₹{citizenStats.totalEarned}
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Earned
              </span>
            </div>
          </div>
        </article>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          {/* Payout & Camera Preferences */}
          <section aria-label="Payout and camera preferences" className="flex flex-col gap-gutter-sm">
            <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
              Payout &amp; Camera
            </h2>

            <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
              {/* UPI Payout ID */}
              <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <div className="flex items-center gap-gutter-sm min-w-0">
                    <span
                      className="material-symbols-outlined text-[20px] text-light-primary dark:text-dark-primary shrink-0"
                      aria-hidden="true"
                    >
                      account_balance_wallet
                    </span>
                    <div className="flex flex-col min-w-0">
                      <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                        UPI Payout ID
                      </span>
                      <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                        {citizen.upiId}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setUpiDraft(citizen.upiId);
                      setEditingUpi(!editingUpi);
                    }}
                    className="inline-flex items-center justify-center min-h-[32px] px-gutter-md rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-primary dark:text-dark-primary border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container hover:dark:bg-dark-surface-container transition-colors cursor-pointer shrink-0"
                  >
                    <span className="font-label text-label-md">
                      {editingUpi ? 'Cancel' : 'Edit'}
                    </span>
                  </button>
                </div>

                {editingUpi && (
                  <div className="flex items-center gap-gutter-sm pt-gutter-xs">
                    <input
                      type="text"
                      value={upiDraft}
                      onChange={(e) => setUpiDraft(e.target.value)}
                      placeholder="yourname@okaxis"
                      className="flex-1 min-h-[40px] px-gutter-md rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-mono text-mono-sm focus:border-light-primary focus:dark:border-dark-primary focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleSaveUpi}
                      className="min-h-[40px] px-gutter-md rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md cursor-pointer"
                    >
                      Save
                    </button>
                  </div>
                )}
              </div>

              {/* Auto-tag GPS on camera */}
              <div className="p-gutter-lg flex items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-[20px] text-accent-cobalt shrink-0"
                    aria-hidden="true"
                  >
                    gps_fixed
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                      Auto-tag GPS on camera
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Attach exact road pin to photos
                    </span>
                  </div>
                </div>
                <ToggleSwitch
                  checked={citizen.settings.autoTagGps}
                  onChange={() => toggleCitizenSetting('autoTagGps')}
                  label="Toggle auto-tag GPS"
                />
              </div>

              {/* Google Maps overlay */}
              <div className="p-gutter-lg flex items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-[20px] text-light-primary dark:text-dark-primary shrink-0"
                    aria-hidden="true"
                  >
                    map
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                      Google Maps overlay
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Preview spot map inside report
                    </span>
                  </div>
                </div>
                <ToggleSwitch
                  checked={citizen.settings.googleMapsOverlay}
                  onChange={() => toggleCitizenSetting('googleMapsOverlay')}
                  label="Toggle Google Maps overlay"
                />
              </div>

              {/* Dark Mode */}
              <div className="p-gutter-lg flex items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-[20px] text-light-primary dark:text-dark-primary shrink-0"
                    aria-hidden="true"
                  >
                    dark_mode
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                      Dark mode
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Use dark theme across all screens
                    </span>
                  </div>
                </div>
                <ToggleSwitch
                  checked={isDark}
                  onChange={toggleDarkMode}
                  label="Toggle dark mode"
                />
              </div>
            </div>
          </section>

          {/* Notifications */}
          <section aria-label="Notification settings" className="flex flex-col gap-gutter-sm">
            <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
              Notifications
            </h2>

            <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
              <div className="p-gutter-lg flex items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-[20px] text-light-primary dark:text-dark-primary shrink-0"
                    aria-hidden="true"
                  >
                    directions_car
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                      Official dispatch alerts
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      When an official within 10–20 km accepts
                    </span>
                  </div>
                </div>
                <ToggleSwitch
                  checked={citizen.settings.dispatchAlerts}
                  onChange={() => toggleCitizenSetting('dispatchAlerts')}
                  label="Toggle official dispatch alerts"
                />
              </div>

              <div className="p-gutter-lg flex items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-[20px] text-success shrink-0"
                    aria-hidden="true"
                  >
                    verified
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                      Verified tick &amp; ₹1–₹10 payout
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Instant alert when reward is credited
                    </span>
                  </div>
                </div>
                <ToggleSwitch
                  checked={citizen.settings.payoutAlerts}
                  onChange={() => toggleCitizenSetting('payoutAlerts')}
                  label="Toggle verified tick payout alerts"
                />
              </div>
            </div>
          </section>
        </div>

        {/* Destructive Action Isolated at Bottom */}
        <section aria-label="Account session" className="pt-gutter-sm">
          <button
            type="button"
            onClick={() => navigate('citizen-login')}
            className="w-full md:w-auto md:min-w-[240px] inline-flex items-center justify-center gap-gutter-sm min-h-[44px] px-gutter-xl py-gutter-md rounded-full bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container hover:bg-light-error hover:dark:bg-dark-error hover:text-light-on-error hover:dark:text-dark-on-error transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              logout
            </span>
            <span className="font-label text-label-lg">Sign Out</span>
          </button>
        </section>
      </main>
    </PortalShell>
  );
};
