import React, { useState } from 'react';
import { AppImage } from '../components/AppImage';
import { PortalShell } from '../components/PortalShell';
import { useRoamers } from '../context/RoamersContext';
import { ASSETS } from '../data/initialData';
import { ReportStatus } from '../types/roamers';

type FilterTab = 'all' | ReportStatus;

export const RewardsStatusScreen: React.FC = () => {
  const { citizen, citizenStats, reports, navigate } = useRoamers();
  const [filter, setFilter] = useState<FilterTab>('all');

  const verifiedList = reports.filter((r) => r.status === 'verified');
  const pendingList = reports.filter((r) => r.status === 'pending');
  const rejectedList = reports.filter((r) => r.status === 'rejected');

  const filteredReports =
    filter === 'all' ? reports : reports.filter((r) => r.status === filter);

  const tabs: { id: FilterTab; label: string; count: number }[] = [
    { id: 'all', label: 'All', count: reports.length },
    { id: 'verified', label: 'Verified', count: verifiedList.length },
    { id: 'pending', label: 'Pending', count: pendingList.length },
    { id: 'rejected', label: 'Rejected', count: rejectedList.length },
  ];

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
              Rewards &amp; Reports
            </h1>
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
              {citizen.name} • {citizen.city}
            </span>
          </div>
        </div>

        <AppImage
          src={ASSETS.logo}
          alt="Roamers"
          className="h-8 w-14 object-contain bg-light-surface-container-lowest rounded border border-light-outline-variant dark:border-dark-outline-variant shrink-0 lg:hidden"
          fallbackIcon="add_road"
        />
      </header>

      {/* Main Content */}
      <main className="flex-1 px-page-margin py-gutter-lg flex flex-col gap-gutter-lg">
        {/* Reward Wallet Summary Card */}
        <article className="w-full rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-start justify-between gap-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-primary-container dark:text-dark-on-primary-container">
                Total Rewards Earned
              </span>
              <span className="font-display text-display-lg-mobile text-light-on-primary dark:text-dark-on-primary tabular-nums">
                ₹{citizenStats.totalEarned}
              </span>
            </div>
            <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container shrink-0">
              <span
                className="material-symbols-outlined text-[14px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                verified
              </span>
              <span className="font-label text-label-sm tabular-nums">
                {citizenStats.verifiedCount} Verified
              </span>
            </span>
          </div>

          <div className="pt-gutter-sm border-t border-light-on-primary/20 dark:border-dark-on-primary/20 flex items-center justify-between gap-gutter-sm">
            <div className="flex flex-col">
              <span className="font-label text-label-sm text-light-on-primary-container dark:text-dark-on-primary-container">
                Payout UPI
              </span>
              <span className="font-mono text-mono-sm text-light-on-primary dark:text-dark-on-primary">
                {citizen.upiId}
              </span>
            </div>
            <span className="font-label text-label-sm text-light-on-primary-container dark:text-dark-on-primary-container tabular-nums">
              ₹1–₹10 / tick
            </span>
          </div>
        </article>

        {/* Status Filter Chips */}
        <section aria-label="Filter reports by verification status" className="flex flex-col gap-gutter-sm">
          <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Report status filter">
            {tabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(tab.id)}
                  className={`inline-flex items-center gap-gutter-xs min-h-[36px] px-gutter-md py-gutter-xs rounded-full border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container border-light-primary dark:border-dark-primary'
                      : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low hover:dark:bg-dark-surface-container-low'
                  }`}
                >
                  <span className="font-label text-label-md tabular-nums">
                    {tab.label} ({tab.count})
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Report Status List */}
        <section
          aria-label="Submitted reports list"
          className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md"
        >
          {filteredReports.length === 0 ? (
            <div className="md:col-span-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-[28px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                inbox
              </span>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                No reports match this status filter.
              </p>
            </div>
          ) : (
            filteredReports.map((report) => {
              const isVerified = report.status === 'verified';
              const isRejected = report.status === 'rejected';
              return (
                <article
                  key={report.id}
                  onClick={() => navigate('citizen-detail', report.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      navigate('citizen-detail', report.id);
                    }
                  }}
                  className="w-full rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-sm hover:bg-light-surface-container-low hover:dark:bg-dark-surface-container-low transition-colors cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-gutter-sm">
                    <div className="flex flex-col gap-gutter-xs min-w-0">
                      <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums truncate">
                        {report.code} • {report.shortDateLabel}
                      </span>
                      <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate">
                        {report.category} • {report.shortLocation}
                      </h2>
                    </div>

                    {isVerified ? (
                      <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container shrink-0">
                        <span
                          className="material-symbols-outlined text-[14px]"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                          aria-hidden="true"
                        >
                          verified
                        </span>
                        <span className="font-label text-label-sm">Verified</span>
                      </span>
                    ) : isRejected ? (
                      <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container shrink-0">
                        <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                          cancel
                        </span>
                        <span className="font-label text-label-sm">Rejected</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-warning border border-light-outline-variant dark:border-dark-outline-variant shrink-0">
                        <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                          schedule
                        </span>
                        <span className="font-label text-label-sm">Not Verified Yet</span>
                      </span>
                    )}
                  </div>

                  <div className="pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-gutter-sm">
                    <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums truncate">
                      {isVerified
                        ? `${report.officialName || 'Inspector K. Selvam'} • ${report.distanceKm} km`
                        : isRejected
                        ? 'Spot clear on inspection'
                        : `Official en route • ${report.distanceKm} km`}
                    </span>
                    <span
                      className={`font-label text-label-md tabular-nums shrink-0 ${
                        isVerified
                          ? 'text-success'
                          : isRejected
                          ? 'text-light-error dark:text-dark-error'
                          : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                      }`}
                    >
                      {isVerified
                        ? `+₹${report.rewardAmount} Credited`
                        : isRejected
                        ? '₹0'
                        : `Est. ${report.estimatedReward}`}
                    </span>
                  </div>
                </article>
              );
            })
          )}
        </section>
      </main>
    </PortalShell>
  );
};
