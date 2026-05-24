import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Bluetooth, Wifi, CheckCircle2, Loader2 } from "lucide-react";

interface DevicePairingProps {
  onComplete: () => void;
}

export function DevicePairing({ onComplete }: DevicePairingProps) {
  const [step, setStep] = useState(0);
  const [isScanning, setIsScanning] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);

  const startPairing = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setStep(1);
    }, 2500);
  };

  const connectDevice = () => {
    setIsConnecting(true);
    setTimeout(() => {
      setIsConnecting(false);
      setStep(2);
      setTimeout(onComplete, 2000);
    }, 2500);
  };

  return (
    <div className="h-screen bg-gradient-to-b from-white to-[#F8FAFB] flex flex-col items-center justify-center px-8">
      {step === 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-40 h-40 bg-gradient-to-br from-[#4A90E2] to-[#5FA8FF] rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl"
          >
            <Bluetooth size={80} className="text-white" strokeWidth={1.5} />
          </motion.div>
          <h2 className="text-3xl mb-4 text-[#2C3E50]">Connect Your Device</h2>
          <p className="text-lg text-[#546E7A] mb-8 leading-relaxed max-w-md">
            Make sure your biosensor device is turned on and nearby
          </p>
          <button
            onClick={startPairing}
            className="bg-gradient-to-r from-[#4A90E2] to-[#5FA8FF] text-white px-12 py-4 rounded-full shadow-lg hover:shadow-xl transition-all text-lg"
          >
            Scan for Devices
          </button>
        </motion.div>
      )}

      {step === 1 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md"
        >
          {isScanning ? (
            <div className="text-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                className="w-24 h-24 border-4 border-[#4A90E2] border-t-transparent rounded-full mx-auto mb-6"
              />
              <p className="text-xl text-[#546E7A]">Scanning for devices...</p>
            </div>
          ) : (
            <>
              <h2 className="text-2xl mb-6 text-[#2C3E50] text-center">Available Devices</h2>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100 hover:border-[#4A90E2] transition-all cursor-pointer"
                onClick={connectDevice}
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#4A90E2] to-[#5FA8FF] rounded-xl flex items-center justify-center">
                    <Wifi size={32} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg text-[#2C3E50] mb-1">HealthSense Pro X1</h3>
                    <p className="text-sm text-[#546E7A]">Signal: Strong • Battery: 94%</p>
                  </div>
                  <div className="w-3 h-3 bg-[#4CAF50] rounded-full animate-pulse" />
                </div>
              </motion.div>
            </>
          )}
        </motion.div>
      )}

      {step === 2 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          {isConnecting ? (
            <>
              <Loader2 size={80} className="text-[#4A90E2] mx-auto mb-6 animate-spin" />
              <p className="text-xl text-[#546E7A]">Connecting to device...</p>
            </>
          ) : (
            <>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="w-40 h-40 bg-gradient-to-br from-[#4CAF50] to-[#81C784] rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl"
              >
                <CheckCircle2 size={80} className="text-white" strokeWidth={1.5} />
              </motion.div>
              <h2 className="text-3xl mb-4 text-[#2C3E50]">Connected!</h2>
              <p className="text-lg text-[#546E7A]">Your device is ready to monitor your health</p>
            </>
          )}
        </motion.div>
      )}
    </div>
  );
}
