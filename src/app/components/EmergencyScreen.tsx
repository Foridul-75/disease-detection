import { motion } from "motion/react";
import { PhoneCall, MapPin, AlertCircle, Phone, Navigation, Hospital } from "lucide-react";
import { useState } from "react";

export function EmergencyScreen() {
  const [sosActive, setSosActive] = useState(false);

  const handleSOS = () => {
    setSosActive(true);
    // Simulate emergency call
    setTimeout(() => {
      setSosActive(false);
    }, 5000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F8FAFB] to-white pb-24">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-6 shadow-sm">
        <h1 className="text-2xl text-[#2C3E50]">Emergency Services</h1>
        <p className="text-sm text-[#546E7A] mt-1">Quick access to emergency help</p>
      </div>

      {/* SOS Button */}
      <div className="px-6 py-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative"
        >
          <div className="flex flex-col items-center">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handleSOS}
              className={`w-56 h-56 rounded-full shadow-2xl flex flex-col items-center justify-center transition-all ${
                sosActive
                  ? "bg-gradient-to-br from-[#EF5350] to-[#E57373] animate-pulse"
                  : "bg-gradient-to-br from-[#FF5252] to-[#FF1744]"
              }`}
            >
              <PhoneCall size={64} className="text-white mb-3" strokeWidth={1.5} />
              <span className="text-white text-2xl">SOS</span>
              <span className="text-white/80 text-sm mt-2">
                {sosActive ? "Calling..." : "Press for Emergency"}
              </span>
            </motion.button>
            
            {sosActive && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 bg-white rounded-2xl p-4 shadow-xl border border-[#EF5350]/20 w-full max-w-md"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#EF5350] rounded-full flex items-center justify-center animate-pulse">
                    <AlertCircle size={24} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[#2C3E50] mb-1">Emergency Alert Sent</p>
                    <p className="text-sm text-[#546E7A]">Location shared with emergency contacts</p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Emergency Contacts */}
      <div className="px-6 mb-6">
        <h3 className="text-lg text-[#2C3E50] mb-4">Emergency Contacts</h3>
        <div className="space-y-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-white rounded-2xl p-4 shadow-lg border border-gray-100 flex items-center gap-4"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-[#EF5350] to-[#E57373] rounded-xl flex items-center justify-center">
              <Phone size={24} className="text-white" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-[#2C3E50]">Emergency Services</p>
              <p className="text-sm text-[#546E7A]">911</p>
            </div>
            <div className="w-10 h-10 bg-[#EF5350] rounded-full flex items-center justify-center">
              <PhoneCall size={20} className="text-white" />
            </div>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-white rounded-2xl p-4 shadow-lg border border-gray-100 flex items-center gap-4"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-[#4A90E2] to-[#5FA8FF] rounded-xl flex items-center justify-center">
              <Phone size={24} className="text-white" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-[#2C3E50]">Primary Doctor</p>
              <p className="text-sm text-[#546E7A]">Dr. Michael Chen</p>
            </div>
            <div className="w-10 h-10 bg-[#4A90E2] rounded-full flex items-center justify-center">
              <PhoneCall size={20} className="text-white" />
            </div>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-white rounded-2xl p-4 shadow-lg border border-gray-100 flex items-center gap-4"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-[#4CAF50] to-[#81C784] rounded-xl flex items-center justify-center">
              <Phone size={24} className="text-white" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-[#2C3E50]">Family Contact</p>
              <p className="text-sm text-[#546E7A]">John Johnson (Husband)</p>
            </div>
            <div className="w-10 h-10 bg-[#4CAF50] rounded-full flex items-center justify-center">
              <PhoneCall size={20} className="text-white" />
            </div>
          </motion.button>
        </div>
      </div>

      {/* Nearby Hospitals */}
      <div className="px-6 mb-6">
        <h3 className="text-lg text-[#2C3E50] mb-4">Nearby Hospitals</h3>
        <div className="space-y-3">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#EF5350] to-[#E57373] rounded-xl flex items-center justify-center">
                <Hospital size={24} className="text-white" />
              </div>
              <div className="flex-1">
                <h4 className="text-[#2C3E50] mb-1">St. Mary's Medical Center</h4>
                <div className="flex items-center gap-2 text-sm text-[#546E7A] mb-2">
                  <MapPin size={14} />
                  <span>1.2 km away • 5 min drive</span>
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 bg-gradient-to-r from-[#4A90E2] to-[#5FA8FF] text-white py-2 px-3 rounded-lg text-sm flex items-center justify-center gap-2">
                    <Navigation size={14} />
                    Navigate
                  </button>
                  <button className="flex-1 border border-[#4A90E2] text-[#4A90E2] py-2 px-3 rounded-lg text-sm flex items-center justify-center gap-2">
                    <Phone size={14} />
                    Call
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#4A90E2] to-[#5FA8FF] rounded-xl flex items-center justify-center">
                <Hospital size={24} className="text-white" />
              </div>
              <div className="flex-1">
                <h4 className="text-[#2C3E50] mb-1">City General Hospital</h4>
                <div className="flex items-center gap-2 text-sm text-[#546E7A] mb-2">
                  <MapPin size={14} />
                  <span>2.8 km away • 8 min drive</span>
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 bg-gradient-to-r from-[#4A90E2] to-[#5FA8FF] text-white py-2 px-3 rounded-lg text-sm flex items-center justify-center gap-2">
                    <Navigation size={14} />
                    Navigate
                  </button>
                  <button className="flex-1 border border-[#4A90E2] text-[#4A90E2] py-2 px-3 rounded-lg text-sm flex items-center justify-center gap-2">
                    <Phone size={14} />
                    Call
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Current Location */}
      <div className="px-6 pb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-[#E3F2FD] to-white rounded-2xl p-4 border border-[#4A90E2]/20 shadow-md"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#4A90E2] rounded-xl flex items-center justify-center">
              <MapPin size={20} className="text-white" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-[#546E7A] mb-1">Your Current Location</p>
              <p className="text-[#2C3E50]">123 Main Street, San Francisco, CA</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
