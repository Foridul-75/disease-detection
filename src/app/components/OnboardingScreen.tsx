import { motion } from "motion/react";
import { Activity, Shield, Bell, Users } from "lucide-react";

interface OnboardingSlideProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  gradient: string;
}

const OnboardingSlide = ({ icon, title, description, gradient }: OnboardingSlideProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col items-center justify-center h-full px-8 text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        className={`w-32 h-32 rounded-full ${gradient} flex items-center justify-center mb-8 shadow-xl`}
      >
        <div className="text-white">{icon}</div>
      </motion.div>
      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-3xl mb-4 text-[#2C3E50]"
      >
        {title}
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-lg text-[#546E7A] leading-relaxed"
      >
        {description}
      </motion.p>
    </motion.div>
  );
};

interface OnboardingScreenProps {
  currentSlide: number;
  onNext: () => void;
  onSkip: () => void;
}

export function OnboardingScreen({ currentSlide, onNext, onSkip }: OnboardingScreenProps) {
  const slides = [
    {
      icon: <Activity size={64} strokeWidth={1.5} />,
      title: "Real-Time Monitoring",
      description: "Track your vital signs 24/7 with our AI-powered biosensor device. Get instant insights into your health.",
      gradient: "bg-gradient-to-br from-[#4A90E2] to-[#5FA8FF]",
    },
    {
      icon: <Shield size={64} strokeWidth={1.5} />,
      title: "Early Disease Detection",
      description: "Our AI analyzes your health data and predicts potential risks before symptoms appear.",
      gradient: "bg-gradient-to-br from-[#4CAF50] to-[#81C784]",
    },
    {
      icon: <Bell size={64} strokeWidth={1.5} />,
      title: "Smart Alerts & SOS",
      description: "Receive timely health alerts and instant emergency assistance with one-tap SOS and location sharing.",
      gradient: "bg-gradient-to-br from-[#FF9800] to-[#FFB74D]",
    },
    {
      icon: <Users size={64} strokeWidth={1.5} />,
      title: "Family Care",
      description: "Monitor your loved ones' health remotely and connect with doctors through telemedicine.",
      gradient: "bg-gradient-to-br from-[#9C27B0] to-[#BA68C8]",
    },
  ];

  return (
    <div className="h-screen bg-gradient-to-b from-white to-[#F8FAFB] flex flex-col">
      {/* Progress Indicators */}
      <div className="flex justify-center gap-2 pt-16 pb-8">
        {slides.map((_, index) => (
          <motion.div
            key={index}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              index === currentSlide ? "w-8 bg-[#4A90E2]" : "w-1.5 bg-gray-300"
            }`}
            initial={{ scale: 0.8 }}
            animate={{ scale: index === currentSlide ? 1 : 0.8 }}
          />
        ))}
      </div>

      {/* Slide Content */}
      <div className="flex-1 relative overflow-hidden">
        <motion.div
          key={currentSlide}
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          <OnboardingSlide {...slides[currentSlide]} />
        </motion.div>
      </div>

      {/* Navigation Buttons */}
      <div className="p-8 flex justify-between items-center">
        <button
          onClick={onSkip}
          className="text-[#546E7A] px-6 py-3 rounded-full transition-colors hover:bg-gray-100"
        >
          Skip
        </button>
        <button
          onClick={onNext}
          className="bg-gradient-to-r from-[#4A90E2] to-[#5FA8FF] text-white px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all"
        >
          {currentSlide === slides.length - 1 ? "Get Started" : "Next"}
        </button>
      </div>
    </div>
  );
}
