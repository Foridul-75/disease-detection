import { motion } from "motion/react";
import { useState } from "react";
import { Brain, MessageCircle, Activity, FileText, ArrowLeft } from "lucide-react";
import { KitResultAnalyzer } from "./KitResultAnalyzer";
import { ManualSymptomInput } from "./ManualSymptomInput";
import { AIChatbot } from "./AIChatbot";

type ViewMode = "select" | "kit" | "manual" | "results";

interface AnalysisResult {
  type: "manual" | "kit";
  diseases: Array<{
    name: string;
    risk: string;
    confidence: number;
    stage?: string;
    indicators: string[];
  }>;
  recommendations: string[];
  timestamp: Date;
}

export function AnalysisScreen() {
  const [viewMode, setViewMode] = useState<ViewMode>("select");
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const [manualAnalysisResult, setManualAnalysisResult] = useState<AnalysisResult | null>(null);

  const handleManualAnalysis = (symptoms: any[], conditions: string[]) => {
    setTimeout(() => {
      const result: AnalysisResult = {
        type: "manual",
        diseases: [],
        recommendations: [],
        timestamp: new Date(),
      };

      // Analyze symptoms for cancer
      const cancerSymptoms = symptoms.filter(s =>
        s.name.toLowerCase().includes("lump") ||
        s.name.toLowerCase().includes("weight loss") ||
        s.name.toLowerCase().includes("fatigue") ||
        s.name.toLowerCase().includes("night sweats")
      );

      if (cancerSymptoms.length > 0) {
        const hasSevereSymptoms = cancerSymptoms.some(s => s.severity === "severe");
        result.diseases.push({
          name: "Cancer (Suspected)",
          risk: hasSevereSymptoms ? "high" : "medium",
          confidence: cancerSymptoms.length * 20 + (hasSevereSymptoms ? 20 : 0),
          stage: "Possible Stage 1 (Early Detection)",
          indicators: cancerSymptoms.map(s => `${s.name} (${s.severity}) for ${s.duration}`),
        });
        result.recommendations.push(
          "Immediate oncology consultation recommended",
          "Schedule comprehensive cancer screening tests",
          "Get tumor marker blood tests",
          "Consider CT/MRI imaging if not done recently"
        );
      }

      // Analyze for cardiovascular disease
      const cardiacSymptoms = symptoms.filter(s =>
        s.name.toLowerCase().includes("chest pain") ||
        s.name.toLowerCase().includes("shortness of breath") ||
        s.name.toLowerCase().includes("palpitation") ||
        s.name.toLowerCase().includes("irregular heartbeat")
      );

      if (cardiacSymptoms.length > 0) {
        result.diseases.push({
          name: "Cardiovascular Disease Risk",
          risk: "high",
          confidence: 75,
          stage: "Early Warning Signs",
          indicators: cardiacSymptoms.map(s => `${s.name} (${s.severity}) for ${s.duration}`),
        });
        result.recommendations.push(
          "URGENT: Seek immediate cardiology consultation",
          "Get ECG and echocardiogram",
          "Monitor blood pressure daily",
          "If severe chest pain, call emergency services"
        );
      }

      // Analyze for diabetes
      const diabetesSymptoms = symptoms.filter(s =>
        s.name.toLowerCase().includes("thirst") ||
        s.name.toLowerCase().includes("urination") ||
        s.name.toLowerCase().includes("blurred vision") ||
        s.name.toLowerCase().includes("numbness")
      );

      if (diabetesSymptoms.length > 0 || conditions.some(c => c.toLowerCase().includes("diabetes"))) {
        result.diseases.push({
          name: "Type 2 Diabetes",
          risk: "medium",
          confidence: 70,
          stage: "Pre-diabetic / Early Stage",
          indicators: diabetesSymptoms.map(s => `${s.name} (${s.severity}) for ${s.duration}`),
        });
        result.recommendations.push(
          "Schedule HbA1c and fasting glucose tests",
          "Consult endocrinologist",
          "Begin glucose monitoring",
          "Adjust diet to reduce sugar intake"
        );
      }

      // General analysis
      if (result.diseases.length === 0) {
        result.diseases.push({
          name: "General Health Concern",
          risk: "low",
          confidence: 50,
          indicators: symptoms.map(s => `${s.name} (${s.severity}) for ${s.duration}`),
        });
        result.recommendations.push(
          "Monitor symptoms for changes",
          "Maintain symptom diary",
          "Consult general practitioner if symptoms worsen",
          "Stay hydrated and get adequate rest"
        );
      }

      setManualAnalysisResult(result);
      setViewMode("results");
    }, 2000);
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "low": return "text-[#4CAF50] bg-[#E8F5E9]";
      case "medium": return "text-[#FF9800] bg-[#FFF3E0]";
      case "high": return "text-[#F44336] bg-[#FFEBEE]";
      case "critical": return "text-[#D32F2F] bg-[#FFCDD2]";
      default: return "text-[#546E7A] bg-[#ECEFF1]";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F8FAFB] to-white pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#4A90E2] to-[#5FA8FF] px-6 pt-12 pb-8 rounded-b-3xl shadow-lg">
        <div className="flex items-center gap-4 mb-4">
          {viewMode !== "select" && (
            <button
              onClick={() => setViewMode("select")}
              className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center"
            >
              <ArrowLeft size={20} className="text-white" />
            </button>
          )}
          <div className="flex-1">
            <h1 className="text-white text-2xl">AI Health Analysis</h1>
            <p className="text-white/80 text-sm">Bioroxion Disease Detection System</p>
          </div>
        </div>
      </div>

      <div className="px-6 -mt-6">
        {/* Mode Selection */}
        {viewMode === "select" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setViewMode("kit")}
              className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100 cursor-pointer"
            >
              <div className="flex items-center gap-4 mb-3">
                <div className="w-14 h-14 bg-gradient-to-br from-[#4A90E2] to-[#5FA8FF] rounded-2xl flex items-center justify-center">
                  <Activity size={28} className="text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-[#2C3E50] text-lg mb-1">Kit Result Analysis</h3>
                  <p className="text-sm text-[#546E7A]">Analyze biomarker test results from your detection kit</p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <span className="text-xs text-[#546E7A]">Real-time biomarker analysis</span>
                <span className="text-[#4A90E2]">→</span>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setViewMode("manual")}
              className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100 cursor-pointer"
            >
              <div className="flex items-center gap-4 mb-3">
                <div className="w-14 h-14 bg-gradient-to-br from-[#4CAF50] to-[#81C784] rounded-2xl flex items-center justify-center">
                  <FileText size={28} className="text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-[#2C3E50] text-lg mb-1">Manual Symptom Input</h3>
                  <p className="text-sm text-[#546E7A]">Input symptoms manually for AI analysis</p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <span className="text-xs text-[#546E7A]">AI-powered symptom analysis</span>
                <span className="text-[#4CAF50]">→</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-r from-[#FF9800] to-[#FFB74D] rounded-2xl p-6 text-white"
            >
              <div className="flex items-start gap-3">
                <Brain size={24} className="flex-shrink-0 mt-1" />
                <div>
                  <h4 className="mb-2">AI-Powered Detection</h4>
                  <p className="text-sm text-white/90">
                    Our advanced AI analyzes your data to detect early signs of diabetes, cancer, cardiovascular disease,
                    anemia, kidney disease, and more. Early detection saves lives.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Kit Result View */}
        {viewMode === "kit" && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <KitResultAnalyzer />
          </motion.div>
        )}

        {/* Manual Input View */}
        {viewMode === "manual" && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <ManualSymptomInput onAnalyze={handleManualAnalysis} />
          </motion.div>
        )}

        {/* Results View */}
        {viewMode === "results" && manualAnalysisResult && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="bg-gradient-to-r from-[#4CAF50] to-[#81C784] rounded-2xl p-4 text-white">
              <h3 className="mb-2 flex items-center gap-2">
                <Brain size={20} />
                Analysis Complete
              </h3>
              <p className="text-sm text-white/90">AI has analyzed your symptoms and generated recommendations</p>
            </div>

            {/* Detected Diseases */}
            <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
              <h3 className="text-[#2C3E50] mb-4">Detected Conditions</h3>
              <div className="space-y-3">
                {manualAnalysisResult.diseases.map((disease, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="border-l-4 border-[#4A90E2] pl-4 py-2"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="text-[#2C3E50]">{disease.name}</h4>
                        {disease.stage && (
                          <p className="text-sm text-[#4A90E2] mt-1">{disease.stage}</p>
                        )}
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs ${getRiskColor(disease.risk)}`}>
                        {disease.risk.toUpperCase()} ({disease.confidence}%)
                      </span>
                    </div>
                    <ul className="space-y-1">
                      {disease.indicators.map((indicator, idx) => (
                        <li key={idx} className="text-sm text-[#546E7A] flex items-start gap-2">
                          <span className="text-[#4A90E2] mt-1">•</span>
                          {indicator}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Recommendations */}
            <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
              <h3 className="text-[#2C3E50] mb-4">Medical Recommendations</h3>
              <ul className="space-y-2">
                {manualAnalysisResult.recommendations.map((rec, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-3 text-sm text-[#546E7A]"
                  >
                    <span className="text-[#4CAF50] mt-0.5 flex-shrink-0">✓</span>
                    {rec}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </div>

      {/* Floating Chatbot Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsChatbotOpen(true)}
        className="fixed bottom-24 right-6 w-16 h-16 bg-gradient-to-r from-[#4CAF50] to-[#81C784] text-white rounded-full shadow-2xl flex items-center justify-center z-40"
      >
        <MessageCircle size={28} />
        <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#F44336] rounded-full text-xs flex items-center justify-center animate-pulse">
          AI
        </span>
      </motion.button>

      {/* AI Chatbot */}
      <AIChatbot isOpen={isChatbotOpen} onClose={() => setIsChatbotOpen(false)} />
    </div>
  );
}
