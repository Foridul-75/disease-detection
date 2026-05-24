import { motion } from "motion/react";
import { Heart, Droplets, Thermometer, Activity, Wind, AlertCircle, User, Bell } from "lucide-react";
import { HealthMetricCard } from "./HealthMetricCard";
import { ProgressRing } from "./ProgressRing";

interface Props {
  onNavigateToAnalysis: () => void;
}

export function Dashboard({ onNavigateToAnalysis }: Props) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F8FAFB] to-white pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#4A90E2] to-[#5FA8FF] px-6 pt-12 pb-8 rounded-b-3xl shadow-lg">
        <div className="flex justify-between items-center mb-6">
          <div>
            <p className="text-white/80 text-sm">Welcome back,</p>
            <h1 className="text-white text-2xl">Sarah Johnson</h1>
          </div>
          <div className="flex gap-3">
            <button className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
              <Bell size={20} className="text-white" />
            </button>
            <button className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
              <User size={20} className="text-white" />
            </button>
          </div>
        </div>

        {/* Device Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <Activity size={20} className="text-white" />
              </div>
              <div>
                <p className="text-white text-sm">HealthSense Pro X1</p>
                <p className="text-white/70 text-xs">Connected • Battery 94%</p>
              </div>
            </div>
            <div className="w-3 h-3 bg-[#4CAF50] rounded-full animate-pulse shadow-lg" />
          </div>
        </motion.div>
      </div>

      {/* Health Score Overview */}
      <div className="px-6 -mt-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100"
        >
          <h3 className="text-lg text-[#2C3E50] mb-4">Today's Health Score</h3>
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <ProgressRing percentage={87} size={100} strokeWidth={10} color="#4CAF50" value="87" label="Excellent" />
            </div>
            <div className="flex-1 space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-[#4CAF50] rounded-full" />
                <span className="text-sm text-[#546E7A]">Vitals: Normal</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-[#4CAF50] rounded-full" />
                <span className="text-sm text-[#546E7A]">Activity: Good</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-[#FF9800] rounded-full" />
                <span className="text-sm text-[#546E7A]">Sleep: Fair</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* AI Risk Alert */}
      <div className="px-6 mb-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-r from-[#FFF3E0] to-[#FFE0B2] rounded-2xl p-4 border border-[#FF9800]/20 shadow-md"
        >
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-[#FF9800] rounded-xl flex items-center justify-center flex-shrink-0">
              <AlertCircle size={20} className="text-white" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="text-[#2C3E50]">AI Risk Detection</h4>
                <span className="px-2 py-0.5 bg-[#FF9800] text-white text-xs rounded-full">Medium Risk</span>
              </div>
              <p className="text-sm text-[#546E7A] mb-2">
                Slightly elevated glucose levels detected. Consider consulting your doctor.
              </p>
              <button className="text-sm text-[#FF9800] underline">View Details →</button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Vital Signs Grid */}
      <div className="px-6 mb-6">
        <h3 className="text-lg text-[#2C3E50] mb-4">Vital Signs</h3>
        <div className="grid grid-cols-2 gap-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <HealthMetricCard
              icon={Heart}
              title="Heart Rate"
              value="72"
              unit="bpm"
              status="normal"
              trend="stable"
              percentage={72}
            />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <HealthMetricCard
              icon={Droplets}
              title="Oxygen Level"
              value="98"
              unit="%"
              status="normal"
              trend="up"
              percentage={98}
            />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <HealthMetricCard
              icon={Thermometer}
              title="Temperature"
              value="36.8"
              unit="°C"
              status="normal"
              trend="stable"
              percentage={80}
            />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            <HealthMetricCard
              icon={Activity}
              title="Blood Pressure"
              value="120/80"
              unit="mmHg"
              status="normal"
              trend="down"
              percentage={70}
            />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
            <HealthMetricCard
              icon={Droplets}
              title="Glucose"
              value="128"
              unit="mg/dL"
              status="warning"
              trend="up"
              percentage={85}
            />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
            <HealthMetricCard
              icon={Wind}
              title="Respiratory"
              value="16"
              unit="br/min"
              status="normal"
              trend="stable"
              percentage={75}
            />
          </motion.div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-6 mb-6">
        <h3 className="text-lg text-[#2C3E50] mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onNavigateToAnalysis}
            className="bg-gradient-to-br from-[#4A90E2] to-[#5FA8FF] text-white rounded-2xl p-4 shadow-lg text-left"
          >
            <div className="text-2xl mb-2">🧠</div>
            <p className="text-sm">AI Analysis</p>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-gradient-to-br from-[#4CAF50] to-[#81C784] text-white rounded-2xl p-4 shadow-lg text-left"
          >
            <div className="text-2xl mb-2">👨‍⚕️</div>
            <p className="text-sm">Consult Doctor</p>
          </motion.button>
        </div>
      </div>
    </div>
  );
}
