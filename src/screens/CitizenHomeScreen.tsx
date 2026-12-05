import React from 'react';
import { AppImage } from '../components/AppImage';
import { PortalShell } from '../components/PortalShell';
import { useRoamers } from '../context/RoamersContext';
import { ASSETS } from '../data/initialData';

export const CitizenHomeScreen: React.FC = () => {
  const { citizen, citizenStats, reports, navigate } = useRoamers();

  const recentReports = reports.slice(0, 3);

  return (
    <PortalShell portal="citizen">
      {/* Top App Header */}
      <header className="sticky top-0 z-20 bg-light-surface dark:bg-dark-surface border-b border-light-outline-variant dark:border-dark-outline-variant px-page-margin py-gutter-md flex items-center justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-md min-w-0">
          <AppImage
            src={ASSETS.logo}
            alt="Roamers"
            className="h-9 w-16 object-contain bg-light-surface-container-lowest rounded border border-light-outline-variant dark:border-dark-outline-variant shrink-0 lg:hidden"
            fallbackIcon="add_road"
          />
          <div className="flex flex-col min-w-0">
            <h1 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate">
              Hi, {citizen.name}
            </h1>
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
              {citizen.city} • 3 officials nearby
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate('citizen-profile')}
          aria-label="Open profile and account settings"
          className="inline-flex items-center justify-center rounded-full border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary hover:dark:border-dark-primary transition-colors cursor-pointer shrink-0"
        >
          <AppImage
            src={citizen.avatarUrl}
            alt={`${citizen.name} profile`}
            className="w-10 h-10 rounded-full object-cover"
            fallbackIcon="person"
          />
        </button>
      </header>

      {/* Main Home Content */}
      <main className="flex-1 px-page-margin py-gutter-lg flex flex-col gap-gutter-lg">
        {/* Hero + Summary Responsive Split on Desktop */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-stretch">
          {/* Camera-First Hero Action Card */}
          <article className="md:col-span-7 w-full rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary p-gutter-lg flex flex-col justify-between gap-gutter-md">
            <div className="flex items-start justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-primary-container dark:text-dark-on-primary-container">
                  Find. Rectify. Solve.
                </span>
                <h2 className="font-headline text-headline-lg-mobile text-light-on-primary dark:text-dark-on-primary text-balance">
                  Spot a road issue?
                </h2>
                <p className="font-body text-body-sm text-light-on-primary-container dark:text-dark-on-primary-container text-pretty">
                  Snap a photo with GPS &amp; Google Maps pin. Officials within 10–20 km verify &amp; reward ₹1–₹10.
                </p>
              </div>
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container shrink-0">
                <span
                  className="material-symbols-outlined text-[24px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  photo_camera
                </span>
              </span>
            </div>

            <button
              type="button"
              onClick={() => navigate('citizen-camera')}
              className="w-full inline-flex items-center justify-center gap-gutter-sm min-h-[44px] px-gutter-xl py-gutter-md rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-primary dark:text-dark-primary hover:bg-light-secondary-container hover:dark:bg-dark-secondary-container transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                add_a_photo
              </span>
              <span className="font-label text-label-lg">Capture Road Issue</span>
            </button>
          </article>

          {/* Quick-Access Summary Grid: Rewards + Report Status */}
          <section
            aria-label="Rewards and report status summary"
            className="md:col-span-5 grid grid-cols-2 md:grid-cols-1 gap-gutter-sm items-stretch"
          >
            <button
              type="button"
              onClick={() => navigate('citizen-rewards')}
              className="h-full text-left rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-sm hover:bg-light-surface-container-low hover:dark:bg-dark-surface-container-low transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between w-full">
                <span
                  className="material-symbols-outlined text-[20px] text-success"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  account_balance_wallet
                </span>
                <span
                  className="material-symbols-outlined text-[16px] text-light-on-surface-variant dark:text-dark-on-surface-variant"
                  aria-hidden="true"
                >
                  chevron_right
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-md text-success tabular-nums">
                  ₹{citizenStats.totalEarned}
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  Rewards • {citizenStats.verifiedCount} verified
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate('citizen-rewards')}
              className="h-full text-left rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-sm hover:bg-light-surface-container-low hover:dark:bg-dark-surface-container-low transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between w-full">
                <span
                  className="material-symbols-outlined text-[20px] text-light-primary dark:text-dark-primary"
                  aria-hidden="true"
                >
                  fact_check
                </span>
                <span
                  className="material-symbols-outlined text-[16px] text-light-on-surface-variant dark:text-dark-on-surface-variant"
                  aria-hidden="true"
                >
                  chevron_right
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  {citizenStats.totalReports} Reports
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  {citizenStats.pendingCount} pending • {citizenStats.rejectedCount} rejected
                </span>
              </div>
            </button>
          </section>
        </div>

        {/* Recent Reports Section */}
        <section aria-label="Recent road reports" className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
              Recent Reports
            </h2>
            <button
              type="button"
              onClick={() => navigate('citizen-rewards')}
              className="inline-flex items-center gap-gutter-xs text-light-primary dark:text-dark-primary hover:underline cursor-pointer"
            >
              <span className="font-label text-label-md">View All</span>
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm">
            {recentReports.map((report) => {
              const isVerified = report.status === 'verified';
              const isRejected = report.status === 'rejected';
              return (
                <button
                  key={report.id}
                  type="button"
                  onClick={() => navigate('citizen-detail', report.id)}
                  className="w-full text-left rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex items-center gap-gutter-md hover:bg-light-surface-container-low hover:dark:bg-dark-surface-container-low transition-colors cursor-pointer"
                >
                  {isVerified ? (
                    <AppImage
                      src={report.photoUrl}
                      alt={`${report.category} on ${report.shortLocation}`}
                      className="w-16 h-16 rounded object-cover border border-light-outline-variant dark:border-dark-outline-variant shrink-0"
                      fallbackIcon="photo_camera"
                    />
                  ) : (
                    <span
                      className={`inline-flex items-center justify-center w-12 h-12 rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant shrink-0 ${
                        isRejected
                          ? 'text-light-error dark:text-dark-error'
                          : 'text-warning'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                        {isRejected ? 'cancel' : 'schedule'}
                      </span>
                    </span>
                  )}

                  <div className="flex-1 min-w-0 flex flex-col gap-gutter-xs">
                    <div className="flex items-center justify-between gap-gutter-xs">
                      <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums truncate">
                        {report.code}
                        {!isVerified ? ` • ${report.shortLocation}` : ''}
                      </span>
                      {isVerified ? (
                        <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container shrink-0">
                          <span
                            className="material-symbols-outlined text-[12px]"
                            style={{ fontVariationSettings: "'FILL' 1" }}
                            aria-hidden="true"
                          >
                            verified
                          </span>
                          <span className="font-label text-label-sm">Verified</span>
                        </span>
                      ) : isRejected ? (
                        <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container shrink-0">
                          <span className="font-label text-label-sm">Rejected</span>
                        </span>
                      ) : null}
                    </div>

                    <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate">
                      {isVerified
                        ? `${report.category} • ${report.shortLocation}`
                        : report.category}
                    </h3>

                    <span
                      className={`font-label text-label-sm tabular-nums truncate ${
                        isVerified
                          ? 'text-success'
                          : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                      }`}
                    >
                      {isVerified
                        ? `+₹${report.rewardAmount} Reward • Official ${report.distanceKm} km`
                        : isRejected
                        ? 'Spot clear • ₹0'
                        : `Not Verified Yet • Est. ${report.estimatedReward}`}
                    </span>
                  </div>

                  {!isVerified && (
                    <span
                      className="material-symbols-outlined text-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0"
                      aria-hidden="true"
                    >
                      chevron_right
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </section>
      </main>
    </PortalShell>
  );
};
