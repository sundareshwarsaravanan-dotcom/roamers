import React from 'react';
import { RoamersProvider, useRoamers } from './context/RoamersContext';
import { CameraCaptureScreen } from './screens/CameraCaptureScreen';
import { CitizenHomeScreen } from './screens/CitizenHomeScreen';
import { CitizenLoginScreen } from './screens/CitizenLoginScreen';
import { CitizenProfileScreen } from './screens/CitizenProfileScreen';
import { OfficialLoginScreen } from './screens/OfficialLoginScreen';
import { OfficialProfileScreen } from './screens/OfficialProfileScreen';
import { OfficialQueueScreen } from './screens/OfficialQueueScreen';
import { OfficialSpotVerifyScreen } from './screens/OfficialSpotVerifyScreen';
import { ReportDetailScreen } from './screens/ReportDetailScreen';
import { RewardsStatusScreen } from './screens/RewardsStatusScreen';

const RoamersRouter: React.FC = () => {
  const { screen, selectedReport } = useRoamers();

  switch (screen) {
    case 'citizen-login':
      return <CitizenLoginScreen />;
    case 'citizen-home':
      return <CitizenHomeScreen />;
    case 'citizen-camera':
      return <CameraCaptureScreen />;
    case 'citizen-rewards':
      return <RewardsStatusScreen />;
    case 'citizen-detail':
      return <ReportDetailScreen key={selectedReport.id} />;
    case 'citizen-profile':
      return <CitizenProfileScreen />;
    case 'official-login':
      return <OfficialLoginScreen />;
    case 'official-queue':
      return <OfficialQueueScreen />;
    case 'official-verify':
      return <OfficialSpotVerifyScreen key={selectedReport.id} />;
    case 'official-profile':
      return <OfficialProfileScreen />;
    default:
      return <CitizenLoginScreen />;
  }
};

export default function App() {
  return (
    <RoamersProvider>
      <RoamersRouter />
    </RoamersProvider>
  );
}
