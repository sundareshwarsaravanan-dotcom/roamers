import React, { useEffect, useRef, useState } from 'react';
import { AppImage } from '../components/AppImage';
import { MapOverlay } from '../components/MapOverlay';
import { useRoamers } from '../context/RoamersContext';
import { ASSETS, PUDUCHERRY_SPOTS } from '../data/initialData';
import { IssueCategory } from '../types/roamers';

const CATEGORIES: IssueCategory[] = ['Pothole', 'Broken Road', 'Waterlogging', 'Streetlight Out'];

const SCENE_PHOTOS = [
  { url: ASSETS.potholePhoto, label: 'Pothole on Anna Salai, Puducherry' },
  { url: ASSETS.waterloggingPhoto, label: 'Waterlogging on Kamaraj Salai, Puducherry' },
  { url: ASSETS.brokenRoadPhoto, label: 'Broken asphalt on Mission St, Puducherry' },
];

export const CameraCaptureScreen: React.FC = () => {
  const { navigate, prepareDraftReport, citizen } = useRoamers();
  const [viewMode, setViewMode] = useState<'camera' | 'maps'>('camera');
  const [flashMode, setFlashMode] = useState<'flash_auto' | 'flash_on' | 'flash_off'>('flash_auto');
  const [selectedCategory, setSelectedCategory] = useState<IssueCategory>('Pothole');
  const [captured, setCaptured] = useState(false);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [uploadedPhoto, setUploadedPhoto] = useState<string | null>(null);
  const [spotIndex, setSpotIndex] = useState(0);
  const [customPin, setCustomPin] = useState<{ x: number; y: number } | null>(null);
  const [liveCameraActive, setLiveCameraActive] = useState(false);
  const [shutterFlash, setShutterFlash] = useState(false);
  const [citizenNote, setCitizenNote] = useState('');

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const activeSpot = PUDUCHERRY_SPOTS[spotIndex];
  const activePhotoUrl = uploadedPhoto || SCENE_PHOTOS[sceneIndex].url;

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  const cycleFlash = () => {
    const order: Array<'flash_auto' | 'flash_on' | 'flash_off'> = [
      'flash_auto',
      'flash_on',
      'flash_off',
    ];
    setFlashMode(order[(order.indexOf(flashMode) + 1) % order.length]);
  };

  const handleSwitchCameraOrScene = async () => {
    setUploadedPhoto(null);
    if (!liveCameraActive && navigator.mediaDevices?.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' },
        });
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setLiveCameraActive(true);
        return;
      } catch {
        // Fall back to cycling sample Puducherry street scenes
      }
    } else if (liveCameraActive && streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
      setLiveCameraActive(false);
    }
    setSceneIndex((prev) => (prev + 1) % SCENE_PHOTOS.length);
  };

  const handleFileSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedPhoto(reader.result);
        setLiveCameraActive(false);
        setCaptured(true);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCaptureShutter = () => {
    if (flashMode !== 'flash_off') {
      setShutterFlash(true);
      setTimeout(() => setShutterFlash(false), 140);
    }

    if (liveCameraActive && videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth || 640;
      canvas.height = videoRef.current.videoHeight || 480;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
        setUploadedPhoto(canvas.toDataURL('image/jpeg', 0.85));
      }
    }
    setCaptured(true);
  };

  const handleUsePhoto = () => {
    prepareDraftReport({
      photoUrl: activePhotoUrl,
      category: selectedCategory,
      location: activeSpot.location,
      shortLocation: activeSpot.shortLocation,
      coordinates: citizen.settings.autoTagGps ? activeSpot.coordinates : 'GPS tagging paused',
      lat: activeSpot.lat,
      lng: activeSpot.lng,
      mapPinX: customPin ? customPin.x : activeSpot.pinX,
      mapPinY: customPin ? customPin.y : activeSpot.pinY,
      citizenNote,
    });
  };

  return (
    <div className="min-h-screen bg-light-inverse-surface text-light-inverse-on-surface flex flex-col items-center justify-center md:p-gutter-lg">
      <div className="relative w-full min-h-screen md:min-h-[760px] md:max-h-[860px] max-w-[430px] md:max-w-3xl bg-light-inverse-surface md:rounded-lg md:border md:border-dark-outline-variant flex flex-col justify-between overflow-hidden">
        {/* Live Camera / Photo Viewfinder Background */}
        {liveCameraActive ? (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <AppImage
            src={activePhotoUrl}
            alt={SCENE_PHOTOS[sceneIndex].label}
            className="absolute inset-0 w-full h-full object-cover"
            fallbackIcon="photo_camera"
          />
        )}
        <div className="absolute inset-0 bg-light-inverse-surface/35 pointer-events-none" />
        {shutterFlash && (
          <div className="absolute inset-0 bg-white/80 pointer-events-none z-30 transition-opacity" />
        )}

        {/* Top Camera Controls Bar */}
        <header className="relative z-10 px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-sm">
          <button
            type="button"
            onClick={() => navigate('citizen-home')}
            aria-label="Close camera"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-inverse-surface/90 text-light-inverse-on-surface hover:bg-light-inverse-surface transition-colors cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>

          {/* Top Segmented Camera | Google Maps Toggle */}
          <div
            role="tablist"
            aria-label="Viewfinder mode"
            className="inline-flex items-center p-1 rounded-full bg-light-inverse-surface/90 border border-dark-outline-variant"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'camera'}
              onClick={() => setViewMode('camera')}
              className={`inline-flex items-center gap-gutter-xs min-h-8 px-gutter-md rounded-full font-label text-label-sm transition-colors cursor-pointer whitespace-nowrap ${
                viewMode === 'camera'
                  ? 'bg-dark-primary text-dark-on-primary'
                  : 'text-dark-on-surface hover:text-dark-primary'
              }`}
            >
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                photo_camera
              </span>
              <span>Camera</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'maps'}
              onClick={() => setViewMode('maps')}
              className={`inline-flex items-center gap-gutter-xs min-h-8 px-gutter-md rounded-full font-label text-label-sm transition-colors cursor-pointer whitespace-nowrap ${
                viewMode === 'maps'
                  ? 'bg-dark-primary text-dark-on-primary'
                  : 'text-dark-on-surface hover:text-dark-primary'
              }`}
            >
              <span
                className="material-symbols-outlined text-[15px] text-accent-coral"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                location_on
              </span>
              <span>Google Maps</span>
            </button>
          </div>

          <button
            type="button"
            onClick={cycleFlash}
            aria-label="Toggle flash"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-inverse-surface/90 text-light-inverse-on-surface hover:bg-light-inverse-surface transition-colors cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              {flashMode}
            </span>
          </button>
        </header>

        {/* Center View: Camera Reticle OR Full Google Maps Pin View */}
        {viewMode === 'camera' ? (
          <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-page-margin gap-gutter-md pointer-events-none">
            <div
              className={`w-64 h-48 md:w-80 md:h-56 border-2 rounded-md flex items-center justify-center transition-colors ${
                captured
                  ? 'border-dark-primary bg-dark-primary/10'
                  : 'border-light-inverse-on-surface/80'
              }`}
            >
              <span
                className={`w-3 h-3 rounded-full border-2 ${
                  captured ? 'border-dark-primary bg-dark-primary' : 'border-light-inverse-on-surface/80'
                }`}
              />
            </div>
            <span className="px-gutter-md py-gutter-xs rounded-full bg-light-inverse-surface/85 text-light-inverse-on-surface">
              <span className="font-label text-label-sm">
                {captured
                  ? `Photo ready • ${selectedCategory} (${activeSpot.shortLocation})`
                  : 'Frame the road problem clearly'}
              </span>
            </span>
          </main>
        ) : (
          <section className="relative z-10 flex-1 flex flex-col justify-between px-page-margin py-gutter-md gap-gutter-sm">
            {/* Quick Spot Selector */}
            <div className="flex items-center gap-gutter-xs overflow-x-auto pb-gutter-xs">
              {PUDUCHERRY_SPOTS.map((spot, idx) => (
                <button
                  key={spot.shortLocation}
                  type="button"
                  onClick={() => {
                    setSpotIndex(idx);
                    setCustomPin(null);
                  }}
                  className={`shrink-0 min-h-[32px] px-gutter-md rounded-full font-label text-label-sm border transition-colors cursor-pointer whitespace-nowrap ${
                    spotIndex === idx
                      ? 'bg-dark-primary text-dark-on-primary border-dark-primary'
                      : 'bg-light-inverse-surface/90 text-dark-on-surface border-dark-outline-variant'
                  }`}
                >
                  {spot.shortLocation}
                </button>
              ))}
            </div>

            <div className="w-full flex-1 rounded-md overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant shadow-lg">
              <MapOverlay
                location={activeSpot.location}
                coordinates={activeSpot.coordinates}
                lat={activeSpot.lat}
                lng={activeSpot.lng}
                pinX={customPin ? customPin.x : activeSpot.pinX}
                pinY={customPin ? customPin.y : activeSpot.pinY}
                badgeText="10–20 km official range • Tap map to adjust pin"
                actionLabel="Open Maps"
                onPinMove={(x, y) => setCustomPin({ x, y })}
              />
            </div>
          </section>
        )}

        {/* Bottom Camera Dock */}
        <footer className="relative z-10 bg-light-inverse-surface/95 border-t border-dark-outline-variant px-page-margin py-gutter-lg flex flex-col gap-gutter-md">
          {/* GPS Coordinates & Reward Range */}
          <div className="flex items-center justify-between gap-gutter-sm">
            <button
              type="button"
              onClick={() => setViewMode(viewMode === 'camera' ? 'maps' : 'camera')}
              className="inline-flex items-center gap-gutter-xs text-dark-on-surface hover:text-dark-primary transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px] text-dark-primary" aria-hidden="true">
                gps_fixed
              </span>
              <span className="font-mono text-mono-sm tabular-nums">{activeSpot.coordinates}</span>
            </button>

            <span className="font-label text-label-sm text-dark-primary tabular-nums">
              Reward: ₹1–₹10
            </span>
          </div>

          {/* Quick Issue Category Strip */}
          <div
            className="flex items-center gap-gutter-xs overflow-x-auto pb-gutter-xs"
            role="group"
            aria-label="Quick issue type"
          >
            {CATEGORIES.map((category) => {
              const selected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSelectedCategory(category)}
                  className={`shrink-0 min-h-[32px] px-gutter-md rounded-full font-label text-label-sm transition-colors cursor-pointer whitespace-nowrap ${
                    selected
                      ? 'bg-dark-primary text-dark-on-primary'
                      : 'bg-dark-surface-container-high text-dark-on-surface hover:bg-dark-surface-container-highest'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={handleFileSelected}
          />

          {!captured ? (
            <div className="flex items-center justify-around gap-gutter-md pt-gutter-xs">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                aria-label="Open recent photo or upload"
                title="Upload road photo"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant hover:border-dark-primary transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  photo_library
                </span>
              </button>

              <button
                type="button"
                onClick={handleCaptureShutter}
                aria-label="Capture road issue photo"
                className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-light-surface-container-lowest text-light-primary border-4 border-dark-primary hover:bg-light-secondary-container active:scale-95 transition-all cursor-pointer"
              >
                <span
                  className="material-symbols-outlined text-[28px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  photo_camera
                </span>
              </button>

              <button
                type="button"
                onClick={handleSwitchCameraOrScene}
                aria-label="Switch camera or street view"
                title="Switch camera / sample scene"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant hover:border-dark-primary transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  cameraswitch
                </span>
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
              <input
                type="text"
                value={citizenNote}
                onChange={(e) => setCitizenNote(e.target.value)}
                placeholder={`Optional landmark note for ${activeSpot.shortLocation}...`}
                className="w-full min-h-[40px] px-gutter-md rounded bg-dark-surface-container-high text-dark-on-surface placeholder:text-dark-on-surface-variant border border-dark-outline-variant focus:border-dark-primary focus:outline-none text-body-sm"
              />
              <div className="grid grid-cols-2 gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => {
                    setCaptured(false);
                    setUploadedPhoto(null);
                  }}
                  className="inline-flex items-center justify-center gap-gutter-xs min-h-[44px] px-gutter-md rounded-full bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant hover:bg-dark-surface-container-highest transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    refresh
                  </span>
                  <span className="font-label text-label-md">Retake</span>
                </button>
                <button
                  type="button"
                  onClick={handleUsePhoto}
                  className="inline-flex items-center justify-center gap-gutter-xs min-h-[44px] px-gutter-md rounded-full bg-dark-primary text-dark-on-primary hover:bg-dark-primary-container transition-colors cursor-pointer"
                >
                  <span className="font-label text-label-md">Use Photo</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          )}
        </footer>
      </div>
    </div>
  );
};
