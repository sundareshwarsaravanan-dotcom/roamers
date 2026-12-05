import React, { useState } from 'react';
import { AppImage } from '../components/AppImage';
import { PortalShell } from '../components/PortalShell';
import { ToggleSwitch } from '../components/ToggleSwitch';
import { useRoamers } from '../context/RoamersContext';
import { ASSETS } from '../data/initialData';

const RADIUS_OPTIONS = [
  '5–10 km around Puducherry',
  '10–20 km around Puducherry',
  '20–30 km around Puducherry',
];

export const OfficialProfileScreen: React.FC = () => {
  const {
    official,
    officialStats,
    isDark,
    toggleDarkMode,
    updateOfficialRadius,
    updateOfficialPasscode,
    toggleOfficialSetting,
    navigate,
  } = useRoamers();

  const [editingRadius, setEditingRadius] = useState(false);
  const [changingPasscode, setChangingPasscode] = useState(false);
  const [passcodeInput, setPasscodeInput] = useState('');

  const handleSavePasscode = () => {
    if (passcodeInput.trim().length >= 4) {
      updateOfficialPasscode();
      setPasscodeInput('');
      setChangingPasscode(false);
    }
  };

  return (
    <PortalShell portal="official">
      {/* Contextual Header */}
      <header className="sticky top-0 z-20 bg-light-surface dark:bg-dark-surface border-b border-light-outline-variant dark:border-dark-outline-variant px-page-margin py-gutter-md flex items-center justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-md min-w-0">
          <button
            type="button"
            onClick={() => navigate('official-queue')}
            aria-label="Go back"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low hover:dark:bg-dark-surface-container-low transition-colors cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_back
            </span>
          </button>
          <div className="flex flex-col min-w-0">
            <h1 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface truncate">
              Official Profile
            </h1>
            <span className="font-label text-label-sm text-light-primary dark:text-dark-primary truncate">
              Officials-Only Access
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

      {/* Main Official Profile & Settings Content */}
      <main className="flex-1 px-page-margin py-gutter-lg flex flex-col gap-gutter-lg">
        {/* Official Identity Block */}
        <article className="w-full rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center gap-gutter-md">
            <AppImage
              src={official.avatarUrl}
              alt={official.name}
              className="w-16 h-16 rounded-full object-cover border border-light-outline-variant dark:border-dark-outline-variant shrink-0"
              fallbackIcon="badge"
            />
            <div className="flex flex-col gap-gutter-xs min-w-0">
              <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface truncate">
                {official.name}
              </h2>
              <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                {official.badgeCode} • Zone 2
              </span>
              <span className="inline-flex items-center gap-gutter-xs self-start px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container border border-light-primary dark:border-dark-primary">
                <span
                  className="material-symbols-outlined text-[14px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  verified_user
                </span>
                <span className="font-label text-label-sm">Verified Official</span>
              </span>
            </div>
          </div>

          <div className="pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant grid grid-cols-3 gap-gutter-sm text-center">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-title text-title-md text-light-primary dark:text-dark-primary tabular-nums">
                {officialStats.verifiedCount}
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Verified Ticks
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                {officialStats.rejectedCount}
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Rejected
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                {official.dispatchRadius.split(' ')[0]} km
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Range
              </span>
            </div>
          </div>
        </article>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          {/* Inspection & Dispatch Zone Settings */}
          <section aria-label="Inspection and zone settings" className="flex flex-col gap-gutter-sm">
            <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
              Inspection &amp; Zone
            </h2>

            <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
              {/* Active Division & Range */}
              <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <div className="flex items-center gap-gutter-sm min-w-0">
                    <span
                      className="material-symbols-outlined text-[20px] text-light-primary dark:text-dark-primary shrink-0"
                      aria-hidden="true"
                    >
                      radar
                    </span>
                    <div className="flex flex-col min-w-0">
                      <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                        Active Dispatch Radius
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums truncate">
                        {official.dispatchRadius}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditingRadius(!editingRadius)}
                    className="inline-flex items-center justify-center min-h-[32px] px-gutter-md rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-primary dark:text-dark-primary border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container hover:dark:bg-dark-surface-container transition-colors cursor-pointer shrink-0"
                  >
                    <span className="font-label text-label-md">
                      {editingRadius ? 'Done' : 'Edit'}
                    </span>
                  </button>
                </div>

                {editingRadius && (
                  <div className="flex flex-wrap gap-gutter-xs pt-gutter-xs">
                    {RADIUS_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          updateOfficialRadius(opt);
                          setEditingRadius(false);
                        }}
                        className={`min-h-[32px] px-gutter-md rounded-full border font-label text-label-sm cursor-pointer ${
                          official.dispatchRadius === opt
                            ? 'bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container border-light-primary dark:border-dark-primary'
                            : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border-light-outline-variant dark:border-dark-outline-variant'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* On-Duty Spot Alerts */}
              <div className="p-gutter-lg flex items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-[20px] text-light-primary dark:text-dark-primary shrink-0"
                    aria-hidden="true"
                  >
                    notifications_active
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                      On-duty spot alerts
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Notify when a citizen submits nearby
                    </span>
                  </div>
                </div>
                <ToggleSwitch
                  checked={official.settings.onDutyAlerts}
                  onChange={() => toggleOfficialSetting('onDutyAlerts')}
                  label="Toggle on-duty spot alerts"
                />
              </div>

              {/* Live GPS Match at Spot */}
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
                      On-site GPS lock
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Confirm arrival before verified tick
                    </span>
                  </div>
                </div>
                <ToggleSwitch
                  checked={official.settings.onSiteGpsLock}
                  onChange={() => toggleOfficialSetting('onSiteGpsLock')}
                  label="Toggle on-site GPS lock"
                />
              </div>

              {/* Google Maps Navigation */}
              <div className="p-gutter-lg flex items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-[20px] text-light-primary dark:text-dark-primary shrink-0"
                    aria-hidden="true"
                  >
                    directions
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                      Google Maps navigation
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Open turn-by-turn route to report pin
                    </span>
                  </div>
                </div>
                <ToggleSwitch
                  checked={official.settings.googleMapsNav}
                  onChange={() => toggleOfficialSetting('googleMapsNav')}
                  label="Toggle Google Maps navigation"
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

          {/* Official Portal Security */}
          <section aria-label="Official portal security" className="flex flex-col gap-gutter-sm">
            <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
              Portal Security
            </h2>

            <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <span
                    className="material-symbols-outlined text-[20px] text-light-primary dark:text-dark-primary shrink-0"
                    aria-hidden="true"
                  >
                    lock
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                      Official Passcode
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                      {official.passcodeLastUpdated}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setChangingPasscode(!changingPasscode)}
                  className="inline-flex items-center justify-center min-h-[32px] px-gutter-md rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-primary dark:text-dark-primary border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container hover:dark:bg-dark-surface-container transition-colors cursor-pointer shrink-0"
                >
                  <span className="font-label text-label-md">
                    {changingPasscode ? 'Cancel' : 'Change'}
                  </span>
                </button>
              </div>

              {changingPasscode && (
                <div className="flex items-center gap-gutter-sm pt-gutter-xs">
                  <input
                    type="password"
                    inputMode="numeric"
                    maxLength={6}
                    value={passcodeInput}
                    onChange={(e) => setPasscodeInput(e.target.value)}
                    placeholder="New 4–6 digit passcode"
                    className="flex-1 min-h-[40px] px-gutter-md rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-mono text-mono-sm focus:border-light-primary focus:dark:border-dark-primary focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleSavePasscode}
                    className="min-h-[40px] px-gutter-md rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md cursor-pointer"
                  >
                    Save
                  </button>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Destructive Sign Out Isolated at Bottom */}
        <section aria-label="Official session" className="pt-gutter-sm">
          <button
            type="button"
            onClick={() => navigate('official-login')}
            className="w-full md:w-auto md:min-w-[260px] inline-flex items-center justify-center gap-gutter-sm min-h-[44px] px-gutter-xl py-gutter-md rounded-full bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container hover:bg-light-error hover:dark:bg-dark-error hover:text-light-on-error hover:dark:text-dark-on-error transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              logout
            </span>
            <span className="font-label text-label-lg">Sign Out of Official Portal</span>
          </button>
        </section>
      </main>
    </PortalShell>
  );
};
