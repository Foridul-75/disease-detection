import { motion } from "motion/react";
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Calendar, TrendingUp, Download, Share2 } from "lucide-react";
import { useState } from "react";

export function ReportsScreen() {
  const [timeRange, setTimeRange] = useState<"week" | "month">("week");

  const weeklyData = [
    { day: "Mon", heartRate: 68, glucose: 95, steps: 6500 },
    { day: "Tue", heartRate: 72, glucose: 102, steps: 8200 },
    { day: "Wed", heartRate: 70, glucose: 98, steps: 7800 },
    { day: "Thu", heartRate: 75, glucose: 110, steps: 9100 },
    { day: "Fri", heartRate: 73, glucose: 128, steps: 7200 },
    { day: "Sat", heartRate: 71, glucose: 115, steps: 10500 },
    { day: "Sun", heartRate: 69, glucose: 105, steps: 5800 },
  ];

  const monthlyData = [
    { week: "Week 1", heartRate: 70, glucose: 100, steps: 52000 },
    { week: "Week 2", heartRate: 72, glucose: 105, steps: 58000 },
    { week: "Week 3", heartRate: 71, glucose: 112, steps: 61000 },
    { week: "Week 4", heartRate: 73, glucose: 118, steps: 55000 },
  ];

  const data = timeRange === "week" ? weeklyData : monthlyData;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F8FAFB] to-white pb-24">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-6 shadow-sm">
        <h1 className="text-2xl text-[#2C3E50] mb-4">Health Reports</h1>
        
        {/* Time Range Selector */}
        <div className="flex gap-2">
          <button
            onClick={() => setTimeRange("week")}
            className={`flex-1 py-2 px-4 rounded-xl transition-all ${
              timeRange === "week"
                ? "bg-gradient-to-r from-[#4A90E2] to-[#5FA8FF] text-white shadow-md"
                : "bg-gray-100 text-[#546E7A]"
            }`}
          >
            Weekly
          </button>
          <button
            onClick={() => setTimeRange("month")}
            className={`flex-1 py-2 px-4 rounded-xl transition-all ${
              timeRange === "month"
                ? "bg-gradient-to-r from-[#4A90E2] to-[#5FA8FF] text-white shadow-md"
                : "bg-gray-100 text-[#546E7A]"
            }`}
          >
            Monthly
          </button>
        </div>
      </div>

      {/* AI Summary Card */}
      <div className="px-6 py-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-[#E3F2FD] to-white rounded-2xl p-6 shadow-lg border border-[#4A90E2]/20"
        >
          <div className="flex items-start gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-[#4A90E2] to-[#5FA8FF] rounded-xl flex items-center justify-center">
              <TrendingUp size={24} className="text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg text-[#2C3E50] mb-1">AI Health Insights</h3>
              <p className="text-sm text-[#546E7A]">Based on {timeRange === "week" ? "last 7 days" : "last 30 days"}</p>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-start gap-2">
              <span className="text-lg">✅</span>
              <p className="text-sm text-[#2C3E50]">Heart rate shows stable patterns with good variation</p>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-lg">⚠️</span>
              <p className="text-sm text-[#2C3E50]">Glucose levels trending upward - monitor diet and activity</p>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-lg">💪</span>
              <p className="text-sm text-[#2C3E50]">Activity levels are excellent - keep it up!</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Heart Rate Chart */}
      <div className="px-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl p-5 shadow-lg border border-gray-100"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg text-[#2C3E50]">Heart Rate Trend</h3>
            <div className="flex items-center gap-1 text-sm text-[#4CAF50]">
              <TrendingUp size={16} />
              <span>Normal</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={data}>
              <defs>
                <linearGradient id="heartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#EF5350" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#EF5350" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey={timeRange === "week" ? "day" : "week"} stroke="#546E7A" fontSize={12} />
              <YAxis stroke="#546E7A" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #e0e0e0",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              />
              <Area type="monotone" dataKey="heartRate" stroke="#EF5350" fill="url(#heartGradient)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Glucose Chart */}
      <div className="px-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl p-5 shadow-lg border border-gray-100"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg text-[#2C3E50]">Glucose Levels</h3>
            <div className="flex items-center gap-1 text-sm text-[#FF9800]">
              <TrendingUp size={16} />
              <span>Monitor</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey={timeRange === "week" ? "day" : "week"} stroke="#546E7A" fontSize={12} />
              <YAxis stroke="#546E7A" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #e0e0e0",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              />
              <Line type="monotone" dataKey="glucose" stroke="#FF9800" strokeWidth={3} dot={{ fill: "#FF9800", r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Activity Chart */}
      <div className="px-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl p-5 shadow-lg border border-gray-100"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg text-[#2C3E50]">Daily Steps</h3>
            <div className="flex items-center gap-1 text-sm text-[#4CAF50]">
              <TrendingUp size={16} />
              <span>Great</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={data}>
              <defs>
                <linearGradient id="stepsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4CAF50" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#4CAF50" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey={timeRange === "week" ? "day" : "week"} stroke="#546E7A" fontSize={12} />
              <YAxis stroke="#546E7A" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #e0e0e0",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              />
              <Area type="monotone" dataKey="steps" stroke="#4CAF50" fill="url(#stepsGradient)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Export Actions */}
      <div className="px-6 pb-6">
        <div className="grid grid-cols-2 gap-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-white border border-gray-200 rounded-2xl p-4 shadow-md flex items-center justify-center gap-2"
          >
            <Download size={20} className="text-[#4A90E2]" />
            <span className="text-[#2C3E50]">Download PDF</span>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-white border border-gray-200 rounded-2xl p-4 shadow-md flex items-center justify-center gap-2"
          >
            <Share2 size={20} className="text-[#4A90E2]" />
            <span className="text-[#2C3E50]">Share Report</span>
          </motion.button>
        </div>
      </div>
    </div>
  );
}
