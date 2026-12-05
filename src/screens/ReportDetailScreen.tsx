import React, { useState } from 'react';
import { AppImage } from '../components/AppImage';
import { MapOverlay } from '../components/MapOverlay';
import { PortalShell } from '../components/PortalShell';
import { useRoamers } from '../context/RoamersContext';
import { ASSETS } from '../data/initialData';

export const ReportDetailScreen: React.FC = () => {
  const { selectedReport, draftReport, submitDraftReport, goBack, navigate } = useRoamers();
  const [showMaps, setShowMaps] = useState(false);
  const [copied, setCopied] = useState(false);
  const [justSubmitted, setJustSubmitted] = useState(false);
  const [draftNote, setDraftNote] = useState(selectedReport.citizenNote);

  const isDraft = Boolean(draftReport && draftReport.id === selectedReport.id && !justSubmitted);
  const report = selectedReport;

  const handleSubmitDraft = () => {
    if (isDraft) {
      submitDraftReport(draftNote);
    }
    setJustSubmitted(true);
  };

  const handleShare = async () => {
    const shareText = `Roamers Road Report ${report.code}: ${report.category} at ${report.location} (${report.coordinates})`;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareText);
      }
    } catch {}
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const mapsUrl = `https://maps.google.com/?q=${report.lat},${report.lng}`;
  const isVerified = report.status === 'verified';
  const isRejected = report.status === 'rejected';

  return (
    <PortalShell portal="citizen" showBottomNav={false}>
      {/* Contextual Header */}
      <header className="sticky top-0 z-20 bg-light-surface dark:bg-dark-surface border-b border-light-outline-variant dark:border-dark-outline-variant px-page-margin py-gutter-md flex items-center justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-md min-w-0">
          <button
            type="button"
            onClick={goBack}
            aria-label="Go back"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low hover:dark:bg-dark-surface-container-low transition-colors cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_back
            </span>
          </button>
          <div className="flex flex-col min-w-0">
            <h1 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface tabular-nums truncate">
              Report {report.code}
            </h1>
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
              {report.location}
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

      {/* Main Detail Content */}
      <main className="flex-1 px-page-margin py-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-start">
        {/* Left Column: Evidence Photo with Google Maps Overlay Toggle + Compact Strip */}
        <div className="md:col-span-6 flex flex-col gap-gutter-md">
          <section aria-label="Submitted road evidence" className="flex flex-col gap-gutter-sm">
            <div className="relative w-full aspect-[4/3] rounded-md overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant bg-light-inverse-surface">
              <AppImage
                src={report.photoUrl}
                alt={`Reported ${report.category.toLowerCase()} on ${report.location}`}
                className="w-full h-full object-cover"
                fallbackIcon="photo_camera"
              />

              {showMaps ? (
                <div className="absolute inset-0">
                  <MapOverlay
                    location={report.location}
                    coordinates={report.coordinates}
                    lat={report.lat}
                    lng={report.lng}
                    pinX={report.mapPinX}
                    pinY={report.mapPinY}
                    compact
                    onClose={() => setShowMaps(false)}
                    closeLabel="Photo"
                  />
                </div>
              ) : (
                <>
                  {/* Status Badge */}
                  <div className="absolute top-gutter-md left-gutter-md">
                    {isDraft ? (
                      <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-inverse-surface/90 text-light-inverse-on-surface border border-dark-outline-variant">
                        <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                          photo_camera
                        </span>
                        <span className="font-label text-label-sm">Ready to Submit</span>
                      </span>
                    ) : isVerified ? (
                      <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container border border-light-primary dark:border-dark-primary">
                        <span
                          className="material-symbols-outlined text-[14px]"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                          aria-hidden="true"
                        >
                          verified
                        </span>
                        <span className="font-label text-label-sm">Verified Tick Issued</span>
                      </span>
                    ) : isRejected ? (
                      <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container">
                        <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                          cancel
                        </span>
                        <span className="font-label text-label-sm">Rejected</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-lowest/95 text-warning border border-light-outline-variant dark:border-dark-outline-variant">
                        <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                          schedule
                        </span>
                        <span className="font-label text-label-sm">Not Verified Yet</span>
                      </span>
                    )}
                  </div>

                  {/* Bottom-left Google Maps Toggle Pill */}
                  <div className="absolute bottom-gutter-md left-gutter-md">
                    <button
                      type="button"
                      onClick={() => setShowMaps(true)}
                      className="inline-flex items-center justify-center gap-gutter-xs min-h-[36px] px-gutter-md py-gutter-xs rounded-full bg-light-inverse-surface/90 text-light-inverse-on-surface hover:bg-light-inverse-surface transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        map
                      </span>
                      <span className="font-label text-label-md">Google Maps</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          </section>

          {/* Compact 2-Column Expected Reward & Official Range Strip */}
          <section aria-label="Expected reward summary" className="grid grid-cols-2 gap-gutter-sm">
            <article className="rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {isVerified ? 'Reward Credited' : 'Expected Reward'}
              </span>
              <span
                className={`font-title text-title-md tabular-nums ${
                  justSubmitted || isVerified
                    ? 'text-success'
                    : isRejected
                    ? 'text-light-error dark:text-dark-error'
                    : 'text-light-primary dark:text-dark-primary'
                }`}
              >
                {justSubmitted
                  ? 'Submitted'
                  : isVerified
                  ? `+₹${report.rewardAmount}`
                  : isRejected
                  ? '₹0'
                  : report.estimatedReward}
              </span>
            </article>
            <article className="rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Official Range
              </span>
              <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                {report.distanceKm} km
              </span>
            </article>
          </section>
        </div>

        {/* Right Column: Verification Details & Secondary Actions */}
        <div className="md:col-span-6 flex flex-col gap-gutter-lg">
          <article className="w-full rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <header className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                Verification Details
              </h2>
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                {report.timestampLabel}
              </span>
            </header>

            <dl className="grid grid-cols-1 gap-gutter-md">
              <div className="flex items-start justify-between gap-gutter-md">
                <dt className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Issue Category
                </dt>
                <dd className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  {report.category}
                </dd>
              </div>

              <div className="flex items-start justify-between gap-gutter-md">
                <dt className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Verified Official
                </dt>
                <dd className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface text-right">
                  {report.officialName || 'Awaiting local official'}
                </dd>
              </div>

              <div className="flex items-start justify-between gap-gutter-md">
                <dt className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  GPS Coordinates
                </dt>
                <dd className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  {report.coordinates}
                </dd>
              </div>

              <div className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
                <dt className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Citizen Note
                </dt>
                {isDraft ? (
                  <dd>
                    <textarea
                      rows={2}
                      value={draftNote}
                      onChange={(e) => setDraftNote(e.target.value)}
                      placeholder="Add landmark or lane details..."
                      className="w-full rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant p-gutter-sm text-body-md focus:border-light-primary focus:dark:border-dark-primary focus:outline-none"
                    />
                  </dd>
                ) : (
                  <dd className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface text-pretty">
                    {report.citizenNote}
                  </dd>
                )}
              </div>

              {report.officialNote && (
                <div className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
                  <dt className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Official Inspection Note
                  </dt>
                  <dd className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface text-pretty">
                    {report.officialNote}
                  </dd>
                </div>
              )}
            </dl>
          </article>

          {/* Secondary Quick Actions */}
          <section aria-label="Secondary report actions" className="grid grid-cols-2 gap-gutter-sm">
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-xs min-h-[44px] px-gutter-md rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low hover:dark:bg-dark-surface-container-low transition-colors"
            >
              <span
                className="material-symbols-outlined text-[18px] text-light-primary dark:text-dark-primary"
                aria-hidden="true"
              >
                open_in_new
              </span>
              <span className="font-label text-label-md">Google Maps</span>
            </a>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center justify-center gap-gutter-xs min-h-[44px] px-gutter-md rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low hover:dark:bg-dark-surface-container-low transition-colors cursor-pointer"
            >
              <span
                className="material-symbols-outlined text-[18px] text-light-primary dark:text-dark-primary"
                aria-hidden="true"
              >
                {copied ? 'check' : 'share'}
              </span>
              <span className="font-label text-label-md">
                {copied ? 'Link Copied' : 'Share Report'}
              </span>
            </button>
          </section>
        </div>
      </main>

      {/* Bottom Sticky Primary Action */}
      <footer className="sticky bottom-0 z-20 bg-light-surface dark:bg-dark-surface border-t border-light-outline-variant dark:border-dark-outline-variant px-page-margin py-gutter-md">
        {isDraft ? (
          <button
            type="button"
            onClick={handleSubmitDraft}
            className="w-full inline-flex items-center justify-center gap-gutter-sm min-h-[44px] px-gutter-xl py-gutter-md rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:bg-light-primary-container hover:dark:bg-dark-primary-container transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              send
            </span>
            <span className="font-label text-label-lg">Submit Report</span>
          </button>
        ) : justSubmitted ? (
          <div className="grid grid-cols-2 gap-gutter-sm">
            <button
              type="button"
              disabled
              className="inline-flex items-center justify-center gap-gutter-xs min-h-[44px] px-gutter-md rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container opacity-90 cursor-default"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                check_circle
              </span>
              <span className="font-label text-label-lg">Submitted</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('citizen-rewards')}
              className="inline-flex items-center justify-center gap-gutter-xs min-h-[44px] px-gutter-md rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:bg-light-primary-container hover:dark:bg-dark-primary-container transition-colors cursor-pointer"
            >
              <span className="font-label text-label-lg">View Status</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => navigate('citizen-rewards')}
            className="w-full inline-flex items-center justify-center gap-gutter-sm min-h-[44px] px-gutter-xl py-gutter-md rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:bg-light-primary-container hover:dark:bg-dark-primary-container transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              fact_check
            </span>
            <span className="font-label text-label-lg">Back to Rewards &amp; Reports</span>
          </button>
        )}
      </footer>
    </PortalShell>
  );
};
