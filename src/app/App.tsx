import { useState } from "react";
import { SplashScreen } from "./components/SplashScreen";
import { OnboardingScreen } from "./components/OnboardingScreen";
import { DevicePairing } from "./components/DevicePairing";
import { Dashboard } from "./components/Dashboard";
import { ReportsScreen } from "./components/ReportsScreen";
import { EmergencyScreen } from "./components/EmergencyScreen";
import { DoctorsScreen } from "./components/DoctorsScreen";
import { ProfileScreen } from "./components/ProfileScreen";
import { AnalysisScreen } from "./components/AnalysisScreen";
import { BottomNavigation } from "./components/BottomNavigation";
import { OfflineBanner } from "./components/OfflineBanner";

type AppFlow = "splash" | "onboarding" | "pairing" | "app";
type ActiveTab = "home" | "analysis" | "reports" | "emergency" | "doctors" | "profile";

function App() {
  const [appFlow, setAppFlow] = useState<AppFlow>("splash");
  const [onboardingSlide, setOnboardingSlide] = useState(0);
  const [activeTab, setActiveTab] = useState<ActiveTab>("home");

  const handleSplashComplete = () => {
    setAppFlow("onboarding");
  };

  const handleOnboardingNext = () => {
    if (onboardingSlide < 3) {
      setOnboardingSlide(onboardingSlide + 1);
    } else {
      setAppFlow("pairing");
    }
  };

  const handleOnboardingSkip = () => {
    setAppFlow("pairing");
  };

  const handlePairingComplete = () => {
    setAppFlow("app");
  };

  const renderScreen = () => {
    switch (activeTab) {
      case "home":
        return <Dashboard onNavigateToAnalysis={() => setActiveTab("analysis")} />;
      case "analysis":
        return <AnalysisScreen />;
      case "reports":
        return <ReportsScreen />;
      case "emergency":
        return <EmergencyScreen />;
      case "doctors":
        return <DoctorsScreen />;
      case "profile":
        return <ProfileScreen />;
      default:
        return <Dashboard onNavigateToAnalysis={() => setActiveTab("analysis")} />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Mobile Container */}
      <div className="max-w-md mx-auto bg-white shadow-2xl min-h-screen relative">
        <OfflineBanner />
        
        {appFlow === "splash" && <SplashScreen onComplete={handleSplashComplete} />}
        
        {appFlow === "onboarding" && (
          <OnboardingScreen
            currentSlide={onboardingSlide}
            onNext={handleOnboardingNext}
            onSkip={handleOnboardingSkip}
          />
        )}

        {appFlow === "pairing" && <DevicePairing onComplete={handlePairingComplete} />}

        {appFlow === "app" && (
          <>
            {renderScreen()}
            <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
          </>
        )}
      </div>
    </div>
  );
}

export default App;