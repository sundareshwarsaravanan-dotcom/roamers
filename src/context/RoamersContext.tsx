import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  ASSETS,
  INITIAL_CITIZEN,
  INITIAL_OFFICIAL,
  INITIAL_REPORTS,
  PUDUCHERRY_SPOTS,
} from '../data/initialData';
import {
  CitizenAccount,
  DraftCapture,
  IssueCategory,
  OfficialAccount,
  RoadReport,
  ScreenId,
} from '../types/roamers';

interface RoamersContextValue {
  screen: ScreenId;
  navigate: (nextScreen: ScreenId, reportId?: string) => void;
  goBack: () => void;
  isDark: boolean;
  toggleDarkMode: () => void;
  citizen: CitizenAccount;
  updateCitizenPhone: (phone: string) => void;
  updateCitizenUpi: (upiId: string) => void;
  toggleCitizenSetting: (key: keyof CitizenAccount['settings']) => void;
  official: OfficialAccount;
  updateOfficialCredentials: (idCode: string, phone: string) => void;
  updateOfficialRadius: (radius: string) => void;
  updateOfficialPasscode: () => void;
  toggleOfficialSetting: (key: keyof OfficialAccount['settings']) => void;
  reports: RoadReport[];
  selectedReport: RoadReport;
  selectedReportId: string;
  draftReport: RoadReport | null;
  prepareDraftReport: (draft: DraftCapture) => void;
  submitDraftReport: (note: string) => RoadReport | null;
  verifyReport: (reportId: string, amount: number, officialNote: string) => void;
  rejectReport: (reportId: string, officialNote: string) => void;
  citizenStats: {
    totalReports: number;
    verifiedCount: number;
    pendingCount: number;
    rejectedCount: number;
    totalEarned: number;
  };
  officialStats: {
    verifiedCount: number;
    rejectedCount: number;
    pendingCount: number;
  };
}

const STORAGE_KEY = 'roamers_app_state_v1';

const RoamersContext = createContext<RoamersContextValue | null>(null);

export const RoamersProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [screen, setScreen] = useState<ScreenId>('citizen-login');
  const [history, setHistory] = useState<ScreenId[]>([]);
  const [selectedReportId, setSelectedReportId] = useState<string>(INITIAL_REPORTS[0].id);
  const [draftReport, setDraftReport] = useState<RoadReport | null>(null);

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('roamers_theme') === 'dark';
    } catch {
      return false;
    }
  });

  const [citizen, setCitizen] = useState<CitizenAccount>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.citizen) return parsed.citizen;
      }
    } catch {}
    return INITIAL_CITIZEN;
  });

  const [official, setOfficial] = useState<OfficialAccount>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.official) return parsed.official;
      }
    } catch {}
    return INITIAL_OFFICIAL;
  });

  const [reports, setReports] = useState<RoadReport[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.reports) && parsed.reports.length > 0) {
          return parsed.reports;
        }
      }
    } catch {}
    return INITIAL_REPORTS;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('roamers_theme', isDark ? 'dark' : 'light');
    } catch {}
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ citizen, official, reports })
      );
    } catch {}
  }, [citizen, official, reports]);

  const navigate = (nextScreen: ScreenId, reportId?: string) => {
    if (reportId) {
      setSelectedReportId(reportId);
      setDraftReport(null);
    } else if (nextScreen === 'official-verify') {
      const firstPending = reports.find((r) => r.status === 'pending');
      if (firstPending) {
        setSelectedReportId(firstPending.id);
        setDraftReport(null);
      }
    }
    setHistory((prev) => [...prev.slice(-12), screen]);
    setScreen(nextScreen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goBack = () => {
    if (history.length > 0) {
      const prev = history[history.length - 1];
      setHistory((h) => h.slice(0, -1));
      setScreen(prev);
      return;
    }
    if (screen.startsWith('official-')) {
      setScreen('official-queue');
    } else {
      setScreen('citizen-home');
    }
  };

  const toggleDarkMode = () => {
    setIsDark((prev) => !prev);
  };

  const updateCitizenPhone = (phone: string) => {
    const trimmed = phone.trim();
    if (!trimmed) return;
    setCitizen((prev) => ({ ...prev, phone: trimmed }));
  };

  const updateCitizenUpi = (upiId: string) => {
    const trimmed = upiId.trim();
    if (!trimmed) return;
    setCitizen((prev) => ({ ...prev, upiId: trimmed }));
  };

  const toggleCitizenSetting = (key: keyof CitizenAccount['settings']) => {
    setCitizen((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        [key]: !prev.settings[key],
      },
    }));
  };

  const updateOfficialCredentials = (idCode: string, phone: string) => {
    setOfficial((prev) => ({
      ...prev,
      idCode: idCode.trim() || prev.idCode,
      phone: phone.trim() || prev.phone,
    }));
  };

  const updateOfficialRadius = (dispatchRadius: string) => {
    setOfficial((prev) => ({ ...prev, dispatchRadius }));
  };

  const updateOfficialPasscode = () => {
    setOfficial((prev) => ({
      ...prev,
      passcodeLastUpdated: 'Passcode updated just now',
    }));
  };

  const toggleOfficialSetting = (key: keyof OfficialAccount['settings']) => {
    setOfficial((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        [key]: !prev.settings[key],
      },
    }));
  };

  const prepareDraftReport = (draft: DraftCapture) => {
    const randomNum = Math.floor(4822 + Math.random() * 170);
    const spotMatch =
      PUDUCHERRY_SPOTS.find((s) => s.location === draft.location) || PUDUCHERRY_SPOTS[0];
    const newDraft: RoadReport = {
      id: `rmr-${randomNum}-${Date.now().toString().slice(-4)}`,
      code: `#RMR-${randomNum}`,
      category: draft.category as IssueCategory,
      location: draft.location,
      shortLocation: draft.shortLocation,
      coordinates: draft.coordinates,
      lat: draft.lat,
      lng: draft.lng,
      distanceKm: spotMatch.distanceKm,
      status: 'pending',
      rewardAmount: null,
      estimatedReward: '₹1–₹10',
      citizenName: citizen.name,
      citizenNote:
        draft.citizenNote.trim() ||
        `Spotted ${draft.category.toLowerCase()} near ${draft.shortLocation}. Needs road inspection.`,
      officialName: null,
      officialNote: null,
      timestampLabel: 'Just now',
      shortDateLabel: 'Today',
      photoUrl: draft.photoUrl || ASSETS.potholePhoto,
      mapPinX: draft.mapPinX,
      mapPinY: draft.mapPinY,
      isSubmitted: false,
    };
    setDraftReport(newDraft);
    setSelectedReportId(newDraft.id);
    setHistory((prev) => [...prev.slice(-12), screen]);
    setScreen('citizen-detail');
  };

  const submitDraftReport = (note: string): RoadReport | null => {
    if (!draftReport) return null;
    const finalized: RoadReport = {
      ...draftReport,
      citizenNote: note.trim() || draftReport.citizenNote,
      isSubmitted: true,
      timestampLabel: 'Today, just now',
    };
    setReports((prev) => [finalized, ...prev]);
    setDraftReport(null);
    setSelectedReportId(finalized.id);
    return finalized;
  };

  const verifyReport = (reportId: string, amount: number, officialNote: string) => {
    setReports((prev) =>
      prev.map((r) =>
        r.id === reportId
          ? {
              ...r,
              status: 'verified',
              rewardAmount: amount,
              officialName: official.name,
              officialNote:
                officialNote.trim() ||
                `Verified on-site within ${official.dispatchRadius}.`,
            }
          : r
      )
    );
  };

  const rejectReport = (reportId: string, officialNote: string) => {
    setReports((prev) =>
      prev.map((r) =>
        r.id === reportId
          ? {
              ...r,
              status: 'rejected',
              rewardAmount: 0,
              officialName: official.name,
              officialNote:
                officialNote.trim() || 'Spot clear on inspection — no road issue found.',
            }
          : r
      )
    );
  };

  const selectedReport = useMemo(() => {
    if (draftReport && draftReport.id === selectedReportId) {
      return draftReport;
    }
    return reports.find((r) => r.id === selectedReportId) || reports[0];
  }, [draftReport, reports, selectedReportId]);

  const citizenStats = useMemo(() => {
    const listVerified = reports.filter((r) => r.status === 'verified');
    const listPending = reports.filter((r) => r.status === 'pending');
    const listRejected = reports.filter((r) => r.status === 'rejected');
    const listEarned = listVerified.reduce((acc, r) => acc + (r.rewardAmount || 0), 0);

    return {
      totalReports: citizen.baseReportsCount + reports.length,
      verifiedCount: citizen.baseVerifiedCount + listVerified.length,
      pendingCount: listPending.length,
      rejectedCount: listRejected.length,
      totalEarned: citizen.baseEarnedAmount + listEarned,
    };
  }, [citizen, reports]);

  const officialStats = useMemo(() => {
    const listVerified = reports.filter((r) => r.status === 'verified').length;
    const listRejected = reports.filter((r) => r.status === 'rejected').length;
    const listPending = reports.filter((r) => r.status === 'pending').length;

    return {
      verifiedCount: official.baseVerifiedCount + listVerified,
      rejectedCount: official.baseRejectedCount + listRejected,
      pendingCount: listPending,
    };
  }, [official, reports]);

  return (
    <RoamersContext.Provider
      value={{
        screen,
        navigate,
        goBack,
        isDark,
        toggleDarkMode,
        citizen,
        updateCitizenPhone,
        updateCitizenUpi,
        toggleCitizenSetting,
        official,
        updateOfficialCredentials,
        updateOfficialRadius,
        updateOfficialPasscode,
        toggleOfficialSetting,
        reports,
        selectedReport,
        selectedReportId,
        draftReport,
        prepareDraftReport,
        submitDraftReport,
        verifyReport,
        rejectReport,
        citizenStats,
        officialStats,
      }}
    >
      {children}
    </RoamersContext.Provider>
  );
};

export function useRoamers() {
  const ctx = useContext(RoamersContext);
  if (!ctx) {
    throw new Error('useRoamers must be used inside RoamersProvider');
  }
  return ctx;
}
