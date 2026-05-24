import { motion, AnimatePresence } from "motion/react";
import { WifiOff, RefreshCw } from "lucide-react";
import { useState, useEffect } from "react";

export function OfflineBanner() {
  const [isOffline, setIsOffline] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  useEffect(() => {
    // Simulate offline detection
    const handleOffline = () => setIsOffline(true);
    const handleOnline = () => {
      setIsOffline(false);
      setIsSyncing(true);
      setTimeout(() => setIsSyncing(false), 3000);
    };

    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);

    return () => {
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
    };
  }, []);

  return (
    <AnimatePresence>
      {(isOffline || isSyncing) && (
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          className="fixed top-0 left-0 right-0 z-50"
        >
          <div className="max-w-md mx-auto">
            <div
              className={`mx-4 mt-4 px-4 py-3 rounded-2xl shadow-lg flex items-center gap-3 ${
                isOffline
                  ? "bg-gradient-to-r from-[#FF9800] to-[#FFB74D]"
                  : "bg-gradient-to-r from-[#4CAF50] to-[#81C784]"
              }`}
            >
              {isOffline ? (
                <WifiOff size={20} className="text-white" />
              ) : (
                <RefreshCw size={20} className="text-white animate-spin" />
              )}
              <div className="flex-1">
                <p className="text-white text-sm">
                  {isOffline ? "You're offline" : "Syncing data..."}
                </p>
                <p className="text-white/80 text-xs">
                  {isOffline ? "Data will sync when connection is restored" : "Your health data is being updated"}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
