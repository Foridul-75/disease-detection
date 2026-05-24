import { motion } from "motion/react";
import { User, Users, Bell, Pill, Settings, LogOut, ChevronRight, Shield, FileText } from "lucide-react";

export function ProfileScreen() {
  const familyMembers = [
    { name: "John Johnson", relation: "Husband", age: 52, status: "normal" },
    { name: "Emma Johnson", relation: "Daughter", age: 24, status: "normal" },
    { name: "Robert Johnson", relation: "Father", age: 78, status: "warning" },
  ];

  const medications = [
    { name: "Metformin", dosage: "500mg", time: "Morning, Evening", nextDose: "Today, 8:00 PM" },
    { name: "Lisinopril", dosage: "10mg", time: "Morning", nextDose: "Tomorrow, 8:00 AM" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F8FAFB] to-white pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#4A90E2] to-[#5FA8FF] px-6 pt-12 pb-8 rounded-b-3xl shadow-lg">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-4xl shadow-lg">
            👩
          </div>
          <div className="flex-1">
            <h2 className="text-white text-2xl mb-1">Sarah Johnson</h2>
            <p className="text-white/80 text-sm">sarah.j@email.com</p>
            <p className="text-white/80 text-sm">Age: 48 • Female</p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="px-6 -mt-6 mb-6">
        <div className="grid grid-cols-3 gap-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100 text-center"
          >
            <div className="text-2xl text-[#4A90E2] mb-1">87</div>
            <div className="text-xs text-[#546E7A]">Health Score</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100 text-center"
          >
            <div className="text-2xl text-[#4CAF50] mb-1">145</div>
            <div className="text-xs text-[#546E7A]">Days Active</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100 text-center"
          >
            <div className="text-2xl text-[#FF9800] mb-1">3</div>
            <div className="text-xs text-[#546E7A]">Family Members</div>
          </motion.div>
        </div>
      </div>

      {/* Family Monitoring */}
      <div className="px-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg text-[#2C3E50]">Family Monitoring</h3>
          <button className="text-sm text-[#4A90E2]">+ Add Member</button>
        </div>
        <div className="space-y-3">
          {familyMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100 flex items-center gap-4"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-[#4A90E2] to-[#5FA8FF] rounded-full flex items-center justify-center text-2xl">
                {index === 0 ? "👨" : index === 1 ? "👩" : "👴"}
              </div>
              <div className="flex-1">
                <h4 className="text-[#2C3E50] mb-1">{member.name}</h4>
                <p className="text-sm text-[#546E7A]">{member.relation} • {member.age} years</p>
              </div>
              <div className={`px-3 py-1 rounded-full text-xs ${
                member.status === "normal"
                  ? "bg-[#E8F5E9] text-[#4CAF50]"
                  : "bg-[#FFF3E0] text-[#FF9800]"
              }`}>
                {member.status === "normal" ? "Normal" : "Monitor"}
              </div>
              <ChevronRight size={20} className="text-[#546E7A]" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Medicine Reminders */}
      <div className="px-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg text-[#2C3E50]">Medicine Reminders</h3>
          <button className="text-sm text-[#4A90E2]">+ Add Medicine</button>
        </div>
        <div className="space-y-3">
          {medications.map((med, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-gradient-to-br from-[#E8F5E9] to-white rounded-2xl p-4 shadow-lg border border-[#4CAF50]/20"
            >
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-[#4CAF50] to-[#81C784] rounded-xl flex items-center justify-center">
                  <Pill size={24} className="text-white" />
                </div>
                <div className="flex-1">
                  <h4 className="text-[#2C3E50] mb-1">{med.name}</h4>
                  <p className="text-sm text-[#546E7A] mb-2">{med.dosage} • {med.time}</p>
                  <div className="flex items-center gap-2 text-xs text-[#4CAF50]">
                    <Bell size={12} />
                    <span>Next: {med.nextDose}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Settings Menu */}
      <div className="px-6 mb-6">
        <h3 className="text-lg text-[#2C3E50] mb-4">Settings</h3>
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          <button className="w-full px-5 py-4 flex items-center gap-4 border-b border-gray-100 hover:bg-gray-50 transition-colors">
            <div className="w-10 h-10 bg-gradient-to-br from-[#4A90E2] to-[#5FA8FF] rounded-xl flex items-center justify-center">
              <User size={20} className="text-white" />
            </div>
            <span className="flex-1 text-left text-[#2C3E50]">Personal Information</span>
            <ChevronRight size={20} className="text-[#546E7A]" />
          </button>

          <button className="w-full px-5 py-4 flex items-center gap-4 border-b border-gray-100 hover:bg-gray-50 transition-colors">
            <div className="w-10 h-10 bg-gradient-to-br from-[#4CAF50] to-[#81C784] rounded-xl flex items-center justify-center">
              <Bell size={20} className="text-white" />
            </div>
            <span className="flex-1 text-left text-[#2C3E50]">Notifications</span>
            <ChevronRight size={20} className="text-[#546E7A]" />
          </button>

          <button className="w-full px-5 py-4 flex items-center gap-4 border-b border-gray-100 hover:bg-gray-50 transition-colors">
            <div className="w-10 h-10 bg-gradient-to-br from-[#FF9800] to-[#FFB74D] rounded-xl flex items-center justify-center">
              <Shield size={20} className="text-white" />
            </div>
            <span className="flex-1 text-left text-[#2C3E50]">Privacy & Security</span>
            <ChevronRight size={20} className="text-[#546E7A]" />
          </button>

          <button className="w-full px-5 py-4 flex items-center gap-4 border-b border-gray-100 hover:bg-gray-50 transition-colors">
            <div className="w-10 h-10 bg-gradient-to-br from-[#9C27B0] to-[#BA68C8] rounded-xl flex items-center justify-center">
              <FileText size={20} className="text-white" />
            </div>
            <span className="flex-1 text-left text-[#2C3E50]">Medical Records</span>
            <ChevronRight size={20} className="text-[#546E7A]" />
          </button>

          <button className="w-full px-5 py-4 flex items-center gap-4 border-b border-gray-100 hover:bg-gray-50 transition-colors">
            <div className="w-10 h-10 bg-gradient-to-br from-[#546E7A] to-[#78909C] rounded-xl flex items-center justify-center">
              <Settings size={20} className="text-white" />
            </div>
            <span className="flex-1 text-left text-[#2C3E50]">App Settings</span>
            <ChevronRight size={20} className="text-[#546E7A]" />
          </button>

          <button className="w-full px-5 py-4 flex items-center gap-4 hover:bg-gray-50 transition-colors">
            <div className="w-10 h-10 bg-gradient-to-br from-[#EF5350] to-[#E57373] rounded-xl flex items-center justify-center">
              <LogOut size={20} className="text-white" />
            </div>
            <span className="flex-1 text-left text-[#EF5350]">Log Out</span>
            <ChevronRight size={20} className="text-[#546E7A]" />
          </button>
        </div>
      </div>

      {/* App Version */}
      <div className="px-6 pb-6 text-center">
        <p className="text-sm text-[#546E7A]">HealthSense v1.0.0</p>
        <p className="text-xs text-[#546E7A] mt-1">© 2026 HealthSense. All rights reserved.</p>
      </div>
    </div>
  );
}
