import { motion } from "motion/react";
import { Video, MessageCircle, Upload, Clock, Star, User } from "lucide-react";

export function DoctorsScreen() {
  const doctors = [
    {
      name: "Dr. Michael Chen",
      specialty: "Cardiologist",
      rating: 4.9,
      experience: "15 years",
      image: "👨‍⚕️",
      available: true,
    },
    {
      name: "Dr. Sarah Williams",
      specialty: "Endocrinologist",
      rating: 4.8,
      experience: "12 years",
      image: "👩‍⚕️",
      available: true,
    },
    {
      name: "Dr. James Rodriguez",
      specialty: "General Physician",
      rating: 4.7,
      experience: "10 years",
      image: "👨‍⚕️",
      available: false,
    },
  ];

  const upcomingAppointments = [
    {
      doctor: "Dr. Michael Chen",
      date: "Feb 25, 2026",
      time: "10:00 AM",
      type: "Video Consultation",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F8FAFB] to-white pb-24">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-6 shadow-sm">
        <h1 className="text-2xl text-[#2C3E50] mb-1">Telemedicine</h1>
        <p className="text-sm text-[#546E7A]">Connect with healthcare professionals</p>
      </div>

      {/* Quick Actions */}
      <div className="px-6 py-6">
        <div className="grid grid-cols-3 gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100 flex flex-col items-center gap-2"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-[#4A90E2] to-[#5FA8FF] rounded-xl flex items-center justify-center">
              <Video size={24} className="text-white" />
            </div>
            <span className="text-xs text-[#2C3E50] text-center">Video Call</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100 flex flex-col items-center gap-2"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-[#4CAF50] to-[#81C784] rounded-xl flex items-center justify-center">
              <MessageCircle size={24} className="text-white" />
            </div>
            <span className="text-xs text-[#2C3E50] text-center">Chat</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100 flex flex-col items-center gap-2"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-[#FF9800] to-[#FFB74D] rounded-xl flex items-center justify-center">
              <Upload size={24} className="text-white" />
            </div>
            <span className="text-xs text-[#2C3E50] text-center">Upload Rx</span>
          </motion.button>
        </div>
      </div>

      {/* Upcoming Appointments */}
      {upcomingAppointments.length > 0 && (
        <div className="px-6 mb-6">
          <h3 className="text-lg text-[#2C3E50] mb-4">Upcoming Appointments</h3>
          {upcomingAppointments.map((appointment, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-[#E3F2FD] to-white rounded-2xl p-5 shadow-lg border border-[#4A90E2]/20 mb-3"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="text-lg text-[#2C3E50] mb-1">{appointment.doctor}</h4>
                  <p className="text-sm text-[#546E7A]">{appointment.type}</p>
                </div>
                <div className="px-3 py-1 bg-[#4CAF50] text-white text-xs rounded-full">
                  Confirmed
                </div>
              </div>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-2 text-sm text-[#546E7A]">
                  <Clock size={16} />
                  <span>{appointment.date}</span>
                </div>
                <div className="text-sm text-[#546E7A]">{appointment.time}</div>
              </div>
              <div className="flex gap-2">
                <button className="flex-1 bg-gradient-to-r from-[#4A90E2] to-[#5FA8FF] text-white py-3 rounded-xl shadow-md flex items-center justify-center gap-2">
                  <Video size={18} />
                  Join Call
                </button>
                <button className="px-4 py-3 border border-gray-300 rounded-xl text-[#546E7A]">
                  Reschedule
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Available Doctors */}
      <div className="px-6 mb-6">
        <h3 className="text-lg text-[#2C3E50] mb-4">Available Doctors</h3>
        <div className="space-y-3">
          {doctors.map((doctor, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-2xl p-5 shadow-lg border border-gray-100"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="text-5xl">{doctor.image}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-lg text-[#2C3E50]">{doctor.name}</h4>
                    {doctor.available && (
                      <div className="w-2 h-2 bg-[#4CAF50] rounded-full animate-pulse" />
                    )}
                  </div>
                  <p className="text-sm text-[#546E7A] mb-2">{doctor.specialty}</p>
                  <div className="flex items-center gap-4 text-xs text-[#546E7A]">
                    <div className="flex items-center gap-1">
                      <Star size={14} className="text-[#FFB74D] fill-[#FFB74D]" />
                      <span>{doctor.rating}</span>
                    </div>
                    <span>{doctor.experience} experience</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  className={`flex-1 py-3 rounded-xl shadow-md flex items-center justify-center gap-2 ${
                    doctor.available
                      ? "bg-gradient-to-r from-[#4A90E2] to-[#5FA8FF] text-white"
                      : "bg-gray-200 text-gray-500 cursor-not-allowed"
                  }`}
                  disabled={!doctor.available}
                >
                  <Video size={18} />
                  {doctor.available ? "Consult Now" : "Unavailable"}
                </button>
                <button className="px-4 py-3 border border-[#4A90E2] text-[#4A90E2] rounded-xl flex items-center justify-center">
                  <MessageCircle size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Prescription Upload */}
      <div className="px-6 pb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-[#FFF3E0] to-white rounded-2xl p-5 shadow-lg border border-[#FF9800]/20"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-gradient-to-br from-[#FF9800] to-[#FFB74D] rounded-xl flex items-center justify-center">
              <Upload size={24} className="text-white" />
            </div>
            <div className="flex-1">
              <h4 className="text-[#2C3E50] mb-1">Upload Prescription</h4>
              <p className="text-sm text-[#546E7A]">Share your prescriptions with doctors</p>
            </div>
          </div>
          <button className="w-full bg-white border-2 border-dashed border-[#FF9800] text-[#FF9800] py-3 rounded-xl flex items-center justify-center gap-2">
            <Upload size={18} />
            Choose File
          </button>
        </motion.div>
      </div>
    </div>
  );
}
