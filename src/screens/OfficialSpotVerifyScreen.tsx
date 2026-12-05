import React, { useState } from 'react';
import { AppImage } from '../components/AppImage';
import { MapOverlay } from '../components/MapOverlay';
import { PortalShell } from '../components/PortalShell';
import { useRoamers } from '../context/RoamersContext';
import { ASSETS } from '../data/initialData';

const REWARD_AMOUNTS = [2, 5, 8, 10];

export const OfficialSpotVerifyScreen: React.FC = () => {
  const {
    reports,
    selectedReport,
    verifyReport,
    rejectReport,
    navigate,
  } = useRoamers();

  // If official opened Verify Spot directly from nav and current selected is already done, show first pending if available
  const pendingFallback = reports.find((r) => r.status === 'pending') || selectedReport;
  const targetReport =
    selectedReport.id ? selectedReport : pendingFallback;

  const [showMaps, setShowMaps] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState<number>(8);
  const [inspectionNote, setInspectionNote] = useState(targetReport.officialNote || '');
  const [decision, setDecision] = useState<'verified' | 'rejected' | null>(null);

  const handleApprove = () => {
    verifyReport(targetReport.id, selectedAmount, inspectionNote);
    setDecision('verified');
  };

  const handleReject = () => {
    rejectReport(targetReport.id, inspectionNote);
    setDecision('rejected');
  };

  return (
    <PortalShell portal="official" showBottomNav={false}>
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
            <h1 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface tabular-nums truncate">
              Verify {targetReport.code}
            </h1>
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums truncate">
              {targetReport.distanceKm} km away • Within 10–20 km zone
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

      {decision === null ? (
        <>
          {/* Main Spot Check Content */}
          <main className="flex-1 px-page-margin py-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-start">
            {/* Citizen's Provided Image + Google Maps Toggle */}
            <section
              aria-label="Citizen evidence photo and spot map"
              className="md:col-span-6 flex flex-col gap-gutter-sm"
            >
              <div className="relative w-full aspect-[4/3] rounded-md overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant bg-light-inverse-surface">
                <AppImage
                  src={targetReport.photoUrl}
                  alt={`Citizen photo of ${targetReport.category.toLowerCase()} on ${targetReport.location}`}
                  className="w-full h-full object-cover"
                  fallbackIcon="photo_camera"
                />

                {showMaps ? (
                  <div className="absolute inset-0">
                    <MapOverlay
                      location={targetReport.location}
                      coordinates={targetReport.coordinates}
                      lat={targetReport.lat}
                      lng={targetReport.lng}
                      pinX={targetReport.mapPinX}
                      pinY={targetReport.mapPinY}
                      actionLabel="Navigate"
                      actionIcon="directions"
                      compact
                      onClose={() => setShowMaps(false)}
                      closeLabel="Photo"
                    />
                  </div>
                ) : (
                  <>
                    <div className="absolute top-gutter-md left-gutter-md">
                      <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-inverse-surface/90 text-light-inverse-on-surface">
                        <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                          photo_camera
                        </span>
                        <span className="font-label text-label-sm">
                          Citizen Photo • {targetReport.category}
                        </span>
                      </span>
                    </div>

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

            {/* Right Column: Report Details + Reward Selector + Note */}
            <div className="md:col-span-6 flex flex-col gap-gutter-lg">
              {/* Citizen Report Details Card */}
              <article className="w-full rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    {targetReport.location}
                  </h2>
                  <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0">
                    By {targetReport.citizenName}
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  {targetReport.citizenNote}
                </p>
              </article>

              {/* Reward Amount Selector (₹1–₹10) */}
              <section aria-label="Select citizen reward amount" className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between">
                  <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    Award on Verified Tick
                  </h2>
                  <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    ₹1–₹10 range
                  </span>
                </div>

                <div
                  className="grid grid-cols-4 gap-gutter-sm"
                  role="group"
                  aria-label="Reward amount options"
                >
                  {REWARD_AMOUNTS.map((amt) => {
                    const active = selectedAmount === amt;
                    return (
                      <button
                        key={amt}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedAmount(amt)}
                        className={`min-h-[40px] rounded-full border font-label text-label-md tabular-nums transition-colors cursor-pointer ${
                          active
                            ? 'bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container border-light-primary dark:border-dark-primary'
                            : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low hover:dark:bg-dark-surface-container-low'
                        }`}
                      >
                        ₹{amt}
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Official Inspection Note */}
              <label className="w-full flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  On-site inspection note
                </span>
                <input
                  type="text"
                  value={inspectionNote}
                  onChange={(e) => setInspectionNote(e.target.value)}
                  placeholder="e.g., Confirmed deep pothole, repair crew scheduled"
                  className="w-full min-h-[44px] px-gutter-md py-gutter-sm rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant placeholder:dark:text-dark-on-surface-variant border border-light-outline-variant dark:border-dark-outline-variant focus:border-light-primary focus:dark:border-dark-primary focus:outline-none focus:ring-1 focus:ring-light-primary focus:dark:ring-dark-primary text-body-md"
                />
              </label>
            </div>
          </main>

          {/* Bottom Sticky Official Decision Actions */}
          <footer className="sticky bottom-0 z-20 bg-light-surface dark:bg-dark-surface border-t border-light-outline-variant dark:border-dark-outline-variant px-page-margin py-gutter-md flex flex-col md:flex-row gap-gutter-sm">
            <button
              type="button"
              onClick={handleApprove}
              className="w-full md:flex-1 inline-flex items-center justify-center gap-gutter-sm min-h-[44px] px-gutter-xl py-gutter-md rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:bg-light-primary-container hover:dark:bg-dark-primary-container transition-colors cursor-pointer"
            >
              <span
                className="material-symbols-outlined text-[20px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                verified
              </span>
              <span className="font-label text-label-lg tabular-nums">
                Submit Verified Tick • ₹{selectedAmount}
              </span>
            </button>

            <button
              type="button"
              onClick={handleReject}
              className="w-full md:flex-1 inline-flex items-center justify-center gap-gutter-sm min-h-[40px] px-gutter-xl py-gutter-sm rounded-full bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container hover:bg-light-error hover:dark:bg-dark-error hover:text-light-on-error hover:dark:text-dark-on-error transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                cancel
              </span>
              <span className="font-label text-label-md">Reject — No Issue Found</span>
            </button>
          </footer>
        </>
      ) : (
        /* Result Confirmation State */
        <section className="flex-1 px-page-margin py-gutter-xl flex flex-col items-center justify-center text-center gap-gutter-lg">
          <div
            className={`w-16 h-16 rounded-full flex items-center justify-center ${
              decision === 'verified'
                ? 'bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container'
                : 'bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container'
            }`}
          >
            <span
              className="material-symbols-outlined text-[32px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              {decision === 'verified' ? 'verified' : 'cancel'}
            </span>
          </div>

          <div className="flex flex-col gap-gutter-xs max-w-xs">
            <h2 className="font-headline text-headline-lg-mobile text-light-on-surface dark:text-dark-on-surface text-balance">
              {decision === 'verified' ? 'Verified Tick Submitted' : 'Report Rejected'}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              {decision === 'verified'
                ? `Report ${targetReport.code} is verified on-site. ${targetReport.citizenName} has been awarded ₹${selectedAmount}.`
                : `Report ${targetReport.code} was marked as no issue found on-site. No reward issued.`}
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('official-queue')}
            className="w-full max-w-xs inline-flex items-center justify-center gap-gutter-sm min-h-[44px] px-gutter-xl py-gutter-md rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:bg-light-primary-container hover:dark:bg-dark-primary-container transition-colors cursor-pointer"
          >
            <span className="font-label text-label-lg">Back to Spot Queue</span>
          </button>
        </section>
      )}
    </PortalShell>
  );
};
