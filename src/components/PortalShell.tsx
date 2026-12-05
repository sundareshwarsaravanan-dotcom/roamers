import React from 'react';
import { ASSETS } from '../data/initialData';
import { useRoamers } from '../context/RoamersContext';
import { ScreenId } from '../types/roamers';
import { AppImage } from './AppImage';

interface PortalShellProps {
  portal: 'citizen' | 'official';
  showBottomNav?: boolean;
  children: React.ReactNode;
}

export const PortalShell: React.FC<PortalShellProps> = ({
  portal,
  showBottomNav = true,
  children,
}) => {
  const { screen, navigate, citizen, official, isDark, toggleDarkMode } = useRoamers();

  const citizenNav: { id: ScreenId; label: string; icon: string }[] = [
    { id: 'citizen-home', label: 'Home', icon: 'home' },
    { id: 'citizen-camera', label: 'Camera', icon: 'photo_camera' },
    { id: 'citizen-rewards', label: 'Rewards', icon: 'payments' },
    { id: 'citizen-profile', label: 'Profile', icon: 'person' },
  ];

  const officialNav: { id: ScreenId; label: string; icon: string }[] = [
    { id: 'official-queue', label: 'Queue', icon: 'fact_check' },
    { id: 'official-verify', label: 'Verify Spot', icon: 'verified' },
    { id: 'official-profile', label: 'Profile', icon: 'badge' },
  ];

  const navItems = portal === 'citizen' ? citizenNav : officialNav;

  return (
    <div className="min-h-screen bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface flex flex-col lg:flex-row">
      {/* Desktop Left Navigation Rail */}
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col lg:justify-between lg:sticky lg:top-0 lg:h-screen border-r border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest p-gutter-lg">
        <div className="flex flex-col gap-gutter-xl">
          <div className="flex items-center gap-gutter-md px-gutter-xs">
            <AppImage
              src={ASSETS.logo}
              alt="Roamers — Find. Rectify. Solve."
              className="h-10 w-20 object-contain bg-light-surface-container-lowest rounded border border-light-outline-variant dark:border-dark-outline-variant"
              fallbackIcon="add_road"
              fallbackLabel="Roamers"
            />
            <div className="flex flex-col min-w-0">
              <span className="font-display text-title-md text-light-on-surface dark:text-dark-on-surface truncate">
                Roamers
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                {portal === 'citizen' ? 'Citizen Portal' : 'Official Portal'}
              </span>
            </div>
          </div>

          <nav
            aria-label={portal === 'citizen' ? 'Citizen navigation' : 'Official navigation'}
            className="flex flex-col gap-gutter-xs"
          >
            {navItems.map((item) => {
              const active =
                screen === item.id ||
                (item.id === 'citizen-rewards' && screen === 'citizen-detail');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`w-full flex items-center gap-gutter-md min-h-[44px] px-gutter-md rounded-md text-left transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-semibold'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low hover:dark:bg-dark-surface-container-low hover:text-light-on-surface hover:dark:text-dark-on-surface'
                  }`}
                >
                  <span
                    className="material-symbols-outlined text-[20px]"
                    style={active ? { fontVariationSettings: "'FILL' 1" } : undefined}
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <span className="font-label text-label-lg">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-col gap-gutter-sm pt-gutter-lg border-t border-light-outline-variant dark:border-dark-outline-variant">
          <button
            type="button"
            onClick={toggleDarkMode}
            className="w-full flex items-center justify-between min-h-[40px] px-gutter-md rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container hover:dark:bg-dark-surface-container transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center gap-gutter-sm font-label text-label-md">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                {isDark ? 'light_mode' : 'dark_mode'}
              </span>
              <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
            </span>
          </button>

          <button
            type="button"
            onClick={() =>
              navigate(portal === 'citizen' ? 'official-login' : 'citizen-login')
            }
            className="w-full flex items-center gap-gutter-sm min-h-[40px] px-gutter-md rounded-md text-light-primary dark:text-dark-primary hover:bg-light-surface-container-low hover:dark:bg-dark-surface-container-low transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              {portal === 'citizen' ? 'admin_panel_settings' : 'person'}
            </span>
            <span className="font-label text-label-md whitespace-nowrap">
              {portal === 'citizen' ? 'Official Portal' : 'Citizen Portal'}
            </span>
          </button>

          <div className="flex items-center gap-gutter-sm px-gutter-xs pt-gutter-xs">
            <AppImage
              src={portal === 'citizen' ? citizen.avatarUrl : official.avatarUrl}
              alt={portal === 'citizen' ? citizen.name : official.name}
              className="w-9 h-9 rounded-full object-cover border border-light-outline-variant dark:border-dark-outline-variant shrink-0"
              fallbackIcon="person"
            />
            <div className="flex flex-col min-w-0">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface truncate">
                {portal === 'citizen' ? citizen.name : official.name}
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                {portal === 'citizen' ? citizen.city : official.badgeCode}
              </span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <div className="flex-1 w-full max-w-[430px] md:max-w-3xl lg:max-w-5xl mx-auto flex flex-col">
          {children}
        </div>

        {/* Mobile Bottom Navigation Shell */}
        {showBottomNav && (
          <nav
            aria-label={portal === 'citizen' ? 'Primary navigation' : 'Official navigation'}
            className={`lg:hidden sticky bottom-0 z-20 w-full max-w-[430px] md:max-w-3xl mx-auto bg-light-surface dark:bg-dark-surface border-t border-light-outline-variant dark:border-dark-outline-variant px-gutter-sm py-gutter-sm grid ${
              portal === 'citizen' ? 'grid-cols-4' : 'grid-cols-3'
            } gap-gutter-xs`}
          >
            {navItems.map((item) => {
              const active = screen === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs rounded cursor-pointer transition-colors ${
                    active
                      ? 'text-light-primary dark:text-dark-primary'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface hover:dark:text-dark-on-surface'
                  }`}
                >
                  <span
                    className="material-symbols-outlined text-[22px]"
                    style={active ? { fontVariationSettings: "'FILL' 1" } : undefined}
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <span className="font-label text-label-sm">{item.label}</span>
                </button>
              );
            })}
          </nav>
        )}
      </div>
    </div>
  );
};
