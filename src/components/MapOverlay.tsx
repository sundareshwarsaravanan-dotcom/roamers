import React from 'react';

interface MapOverlayProps {
  location: string;
  coordinates: string;
  lat: number;
  lng: number;
  pinX?: number;
  pinY?: number;
  actionLabel?: string;
  actionIcon?: string;
  badgeText?: string;
  onClose?: () => void;
  closeLabel?: string;
  compact?: boolean;
  onPinMove?: (pinX: number, pinY: number) => void;
}

export const MapOverlay: React.FC<MapOverlayProps> = ({
  location,
  coordinates,
  lat,
  lng,
  pinX = 51,
  pinY = 50,
  actionLabel = 'Open in Google Maps',
  actionIcon = 'open_in_new',
  badgeText,
  onClose,
  closeLabel = 'Photo',
  compact = false,
  onPinMove,
}) => {
  const mapsUrl = `https://maps.google.com/?q=${lat},${lng}`;
  const svgX = (pinX / 100) * 320;
  const svgY = (pinY / 100) * 160;

  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!onPinMove) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = Math.max(10, Math.min(90, Math.round(((e.clientX - rect.left) / rect.width) * 100)));
    const yPct = Math.max(15, Math.min(85, Math.round(((e.clientY - rect.top) / rect.height) * 100)));
    onPinMove(xPct, yPct);
  };

  return (
    <div className="w-full h-full bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest flex flex-col justify-between p-gutter-md">
      <div className="flex items-center justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-xs min-w-0">
          <span
            className="material-symbols-outlined text-[18px] text-accent-coral shrink-0"
            style={{ fontVariationSettings: "'FILL' 1" }}
            aria-hidden="true"
          >
            location_on
          </span>
          <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface truncate">
            {location}
          </span>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label={`Back to ${closeLabel.toLowerCase()}`}
            className="inline-flex items-center gap-gutter-xs min-h-[32px] px-gutter-sm rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container hover:dark:bg-dark-surface-container transition-colors shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
              photo_camera
            </span>
            <span className="font-label text-label-sm">{closeLabel}</span>
          </button>
        )}
      </div>

      <div className="relative flex-1 my-gutter-sm rounded overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container min-h-[130px]">
        <svg
          viewBox="0 0 320 160"
          className={`w-full h-full ${onPinMove ? 'cursor-crosshair' : ''}`}
          aria-label={`Google Maps exact spot for ${location}`}
          onClick={handleSvgClick}
        >
          <rect width="320" height="160" className="fill-[#EAEFEC] dark:fill-[#1B211F]" />
          <path
            d="M0 42 L320 55 M0 118 L320 100 M85 0 L105 160 M225 0 L205 160 M278 0 L286 160"
            className="stroke-white dark:stroke-[#262B2A]"
            strokeWidth="10"
            fill="none"
          />
          <path
            d="M0 80 L320 76"
            className="stroke-[#D8E5E1] dark:stroke-[#313634]"
            strokeWidth="18"
            fill="none"
          />
          <path
            d="M0 80 L320 76"
            className="stroke-white dark:stroke-[#3D4946]"
            strokeWidth="8"
            fill="none"
          />
          <path
            d="M0 108 L320 112"
            stroke="#00897B"
            strokeWidth="3"
            strokeDasharray="6 5"
            fill="none"
            opacity="0.45"
          />
          <circle cx={svgX} cy={svgY} r="24" fill="#FF5A4E" opacity="0.18" />
          <g transform={`translate(${svgX}, ${svgY})`}>
            <path
              d="M0 0 C-8 -12 -13 -18 -13 -25 A13 13 0 1 1 13 -25 C13 -18 8 -12 0 0 Z"
              fill="#FF5A4E"
            />
            <circle cx="0" cy="-25" r="5" fill="#FFFFFF" />
          </g>
        </svg>

        {badgeText && (
          <span className="absolute top-2.5 left-2.5 px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-lowest/95 text-light-on-surface dark:text-dark-on-surface font-label text-label-sm border border-light-outline-variant dark:border-dark-outline-variant">
            {badgeText}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between gap-gutter-sm">
        <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums truncate">
          {coordinates}
        </span>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-gutter-xs ${
            compact ? 'min-h-[32px] px-gutter-md' : 'min-h-[36px] px-gutter-md'
          } rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:bg-light-primary-container hover:dark:bg-dark-primary-container transition-colors shrink-0 whitespace-nowrap`}
        >
          <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
            {actionIcon}
          </span>
          <span className="font-label text-label-sm">{actionLabel}</span>
        </a>
      </div>
    </div>
  );
};
