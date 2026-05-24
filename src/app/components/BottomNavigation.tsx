import { motion } from "motion/react";
import { Home, Brain, FileText, AlertCircle, User } from "lucide-react";

interface BottomNavigationProps {
  activeTab: "home" | "analysis" | "reports" | "emergency" | "profile";
  onTabChange: (tab: "home" | "analysis" | "reports" | "emergency" | "profile") => void;
}

export function BottomNavigation({ activeTab, onTabChange }: BottomNavigationProps) {
  const tabs = [
    { id: "home" as const, icon: Home, label: "Home" },
    { id: "analysis" as const, icon: Brain, label: "Analysis" },
    { id: "reports" as const, icon: FileText, label: "Reports" },
    { id: "emergency" as const, icon: AlertCircle, label: "SOS" },
    { id: "profile" as const, icon: User, label: "Profile" },
  ];

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50"
    >
      <div className="max-w-md mx-auto px-4 py-2">
        <div className="flex items-center justify-around">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            const isEmergency = tab.id === "emergency";

            return (
              <motion.button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className="flex flex-col items-center gap-1 py-2 px-3 rounded-xl transition-all relative"
                whileTap={{ scale: 0.9 }}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className={`absolute inset-0 ${
                      isEmergency
                        ? "bg-gradient-to-br from-[#FFEBEE] to-[#FFCDD2]"
                        : "bg-gradient-to-br from-[#E3F2FD] to-[#BBDEFB]"
                    } rounded-xl`}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <div className="relative z-10">
                  <Icon
                    size={24}
                    className={`transition-colors ${
                      isActive
                        ? isEmergency
                          ? "text-[#EF5350]"
                          : "text-[#4A90E2]"
                        : "text-[#546E7A]"
                    }`}
                    strokeWidth={isActive ? 2.5 : 2}
                  />
                </div>
                <span
                  className={`text-xs relative z-10 transition-colors ${
                    isActive
                      ? isEmergency
                        ? "text-[#EF5350]"
                        : "text-[#4A90E2]"
                      : "text-[#546E7A]"
                  }`}
                >
                  {tab.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
