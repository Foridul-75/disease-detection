import { motion } from "motion/react";
import { LucideIcon } from "lucide-react";

interface HealthMetricCardProps {
  icon: LucideIcon;
  title: string;
  value: string;
  unit: string;
  status: "normal" | "warning" | "danger";
  trend?: "up" | "down" | "stable";
  percentage?: number;
}

export function HealthMetricCard({
  icon: Icon,
  title,
  value,
  unit,
  status,
  trend,
  percentage = 0,
}: HealthMetricCardProps) {
  const statusColors = {
    normal: "from-[#4CAF50] to-[#81C784]",
    warning: "from-[#FF9800] to-[#FFB74D]",
    danger: "from-[#EF5350] to-[#E57373]",
  };

  const bgColors = {
    normal: "bg-gradient-to-br from-[#E8F5E9] to-white",
    warning: "bg-gradient-to-br from-[#FFF3E0] to-white",
    danger: "bg-gradient-to-br from-[#FFEBEE] to-white",
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${bgColors[status]} rounded-2xl p-5 shadow-lg border border-gray-100 transition-all`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className={`w-12 h-12 bg-gradient-to-br ${statusColors[status]} rounded-xl flex items-center justify-center shadow-md`}>
          <Icon size={24} className="text-white" strokeWidth={2} />
        </div>
        {trend && (
          <div className="flex items-center gap-1">
            <span className={`text-xs ${status === "normal" ? "text-[#4CAF50]" : status === "warning" ? "text-[#FF9800]" : "text-[#EF5350]"}`}>
              {trend === "up" ? "↑" : trend === "down" ? "↓" : "→"}
            </span>
          </div>
        )}
      </div>
      <p className="text-sm text-[#546E7A] mb-1">{title}</p>
      <div className="flex items-baseline gap-2">
        <span className="text-3xl text-[#2C3E50]">{value}</span>
        <span className="text-sm text-[#546E7A]">{unit}</span>
      </div>
      {percentage > 0 && (
        <div className="mt-3">
          <div className="w-full bg-gray-200 rounded-full h-1.5">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${percentage}%` }}
              transition={{ duration: 1, delay: 0.2 }}
              className={`h-1.5 rounded-full bg-gradient-to-r ${statusColors[status]}`}
            />
          </div>
        </div>
      )}
    </motion.div>
  );
}
