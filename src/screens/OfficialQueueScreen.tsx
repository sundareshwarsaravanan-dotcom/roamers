import React, { useState } from 'react';
import { AppImage } from '../components/AppImage';
import { PortalShell } from '../components/PortalShell';
import { useRoamers } from '../context/RoamersContext';
import { ASSETS } from '../data/initialData';
import { ReportStatus } from '../types/roamers';

type QueueFilter = 'all' | ReportStatus;

export const OfficialQueueScreen: React.FC = () => {
  const { official, officialStats, reports, navigate } = useRoamers();
  const [filter, setFilter] = useState<QueueFilter>('all');

  const pendingList = reports.filter((r) => r.status === 'pending');
  const verifiedList = reports.filter((r) => r.status === 'verified');
  const rejectedList = reports.filter((r) => r.status === 'rejected');

  // Sort pending reports first in 'all' view for rapid official triage
  const sortedAll = [...pendingList, ...verifiedList, ...rejectedList];
  const filteredReports =
    filter === 'all' ? sortedAll : reports.filter((r) => r.status === filter);

  const tabs: { id: QueueFilter; label: string; count: number }[] = [
    { id: 'all', label: 'All', count: reports.length },
    { id: 'pending', label: 'Yet to Verify', count: pendingList.length },
    { id: 'verified', label: 'Verified', count: verifiedList.length },
    { id: 'rejected', label: 'Rejected', count: rejectedList.length },
  ];

  return (
    <PortalShell portal="official">
      {/* Top Official Header */}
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
              {official.name}
            </h1>
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums truncate">
              {official.badgeCode} • {official.zoneLabel}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate('official-profile')}
          aria-label="Open official profile and settings"
          className="inline-flex items-center justify-center rounded-full border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary hover:dark:border-dark-primary transition-colors cursor-pointer shrink-0"
        >
          <AppImage
            src={official.avatarUrl}
            alt={`${official.name} profile`}
            className="w-10 h-10 rounded-full object-cover"
            fallbackIcon="badge"
          />
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-page-margin py-gutter-lg flex flex-col gap-gutter-lg">
        {/* Official Zone Summary Card */}
        <article className="w-full rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-start justify-between gap-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-primary-container dark:text-dark-on-primary-container">
                Official Inspections
              </span>
              <span className="font-display text-display-lg-mobile text-light-on-primary dark:text-dark-on-primary tabular-nums">
                {officialStats.verifiedCount} Verified
              </span>
            </div>
            <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container shrink-0">
              <span
                className="material-symbols-outlined text-[14px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                radar
              </span>
              <span className="font-label text-label-sm tabular-nums">10–20 km</span>
            </span>
          </div>

          <div className="pt-gutter-sm border-t border-light-on-primary/20 dark:border-dark-on-primary/20 flex items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-sm text-light-on-primary-container dark:text-dark-on-primary-container tabular-nums">
              {officialStats.pendingCount}{' '}
              {officialStats.pendingCount === 1 ? 'spot' : 'spots'} awaiting on-site check
            </span>
            <span className="font-label text-label-sm text-light-on-primary dark:text-dark-on-primary tabular-nums">
              ₹1–₹10 / tick
            </span>
          </div>
        </article>

        {/* Submission Status Filter Chips */}
        <section
          aria-label="Filter submissions by inspection status"
          className="flex flex-col gap-gutter-sm"
        >
          <div
            className="flex flex-wrap items-center gap-gutter-sm"
            role="group"
            aria-label="Submission status filter"
          >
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

        {/* Submissions List */}
        <section
          aria-label="Citizen submissions list"
          className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md"
        >
          {filteredReports.length === 0 ? (
            <div className="md:col-span-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-[28px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                task_alt
              </span>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                No submissions in this filter.
              </p>
            </div>
          ) : (
            filteredReports.map((report) => {
              const isPending = report.status === 'pending';
              const isVerified = report.status === 'verified';
              return (
                <article
                  key={report.id}
                  onClick={() => navigate('official-verify', report.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      navigate('official-verify', report.id);
                    }
                  }}
                  className="w-full rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-sm hover:bg-light-surface-container-low hover:dark:bg-dark-surface-container-low transition-colors cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-gutter-sm">
                    <div className="flex flex-col gap-gutter-xs min-w-0">
                      <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums truncate">
                        {report.code} • {report.distanceKm} km
                      </span>
                      <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate">
                        {report.category} • {report.shortLocation}
                      </h2>
                    </div>

                    {isPending ? (
                      <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-warning border border-light-outline-variant dark:border-dark-outline-variant shrink-0">
                        <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                          schedule
                        </span>
                        <span className="font-label text-label-sm">Yet to Verify</span>
                      </span>
                    ) : isVerified ? (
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
                    ) : (
                      <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container shrink-0">
                        <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                          cancel
                        </span>
                        <span className="font-label text-label-sm">Rejected</span>
                      </span>
                    )}
                  </div>

                  <div className="pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-gutter-sm">
                    <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                      {isPending || isVerified
                        ? `By ${report.citizenName} • ${report.shortDateLabel}`
                        : 'Spot clear on inspection'}
                    </span>

                    {isPending ? (
                      <span className="inline-flex items-center gap-1 text-light-primary dark:text-dark-primary font-label text-label-md shrink-0">
                        <span>Inspect Spot</span>
                        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                          arrow_forward
                        </span>
                      </span>
                    ) : isVerified ? (
                      <span className="font-label text-label-md text-success tabular-nums shrink-0">
                        Tick Issued • ₹{report.rewardAmount}
                      </span>
                    ) : (
                      <span className="font-label text-label-md text-light-error dark:text-dark-error tabular-nums shrink-0">
                        ₹0
                      </span>
                    )}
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
