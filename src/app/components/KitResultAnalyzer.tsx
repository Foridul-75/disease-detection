import { motion } from "motion/react";
import { Activity, CheckCircle, AlertTriangle, XCircle, TrendingUp, Clock } from "lucide-react";
import { useState, useEffect } from "react";

interface KitResult {
  id: string;
  timestamp: Date;
  biomarkers: {
    glucose: number;
    hemoglobin: number;
    cholesterol: number;
    creatinine: number;
    wbc: number;
    platelets: number;
  };
  status: "analyzing" | "completed";
}

interface AnalysisResult {
  diseases: {
    name: string;
    risk: "low" | "medium" | "high" | "critical";
    confidence: number;
    stage?: string;
    indicators: string[];
  }[];
  recommendations: string[];
  urgency: "routine" | "consult" | "urgent" | "emergency";
}

export function KitResultAnalyzer() {
  const [kitResult, setKitResult] = useState<KitResult | null>(null);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Simulate receiving kit result
  useEffect(() => {
    const timer = setTimeout(() => {
      setKitResult({
        id: "KIT-2026-001",
        timestamp: new Date(),
        biomarkers: {
          glucose: 145,
          hemoglobin: 11.2,
          cholesterol: 240,
          creatinine: 1.3,
          wbc: 11500,
          platelets: 180000,
        },
        status: "completed",
      });
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // Auto-analyze when kit result received
  useEffect(() => {
    if (kitResult && !analysis) {
      analyzeKitResult();
    }
  }, [kitResult]);

  const analyzeKitResult = () => {
    setIsAnalyzing(true);

    // Simulate AI analysis
    setTimeout(() => {
      const result: AnalysisResult = {
        diseases: [
          {
            name: "Type 2 Diabetes",
            risk: "high",
            confidence: 78,
            stage: "Pre-diabetic / Early Stage",
            indicators: ["Elevated glucose (145 mg/dL)", "Above normal HbA1c range"],
          },
          {
            name: "Anemia",
            risk: "medium",
            confidence: 72,
            stage: "Mild Anemia",
            indicators: ["Low hemoglobin (11.2 g/dL)", "Below normal range for adults"],
          },
          {
            name: "Cardiovascular Risk",
            risk: "medium",
            confidence: 65,
            indicators: ["High cholesterol (240 mg/dL)", "Risk factor for heart disease"],
          },
        ],
        recommendations: [
          "Consult endocrinologist for glucose management",
          "Start iron supplementation under medical supervision",
          "Begin low-cholesterol diet plan",
          "Schedule follow-up blood test in 3 months",
          "Monitor blood sugar daily",
        ],
        urgency: "consult",
      };

      setAnalysis(result);
      setIsAnalyzing(false);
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

  const getUrgencyIcon = (urgency: string) => {
    switch (urgency) {
      case "routine": return <CheckCircle className="text-[#4CAF50]" size={24} />;
      case "consult": return <AlertTriangle className="text-[#FF9800]" size={24} />;
      case "urgent": return <AlertTriangle className="text-[#F44336]" size={24} />;
      case "emergency": return <XCircle className="text-[#D32F2F]" size={24} />;
      default: return <Activity className="text-[#4A90E2]" size={24} />;
    }
  };

  if (!kitResult) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-center">
          <Activity className="mx-auto mb-4 text-[#4A90E2] animate-pulse" size={48} />
          <p className="text-[#546E7A]">Waiting for kit results...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Kit Result Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#4A90E2] to-[#5FA8FF] rounded-lg flex items-center justify-center">
              <Activity size={20} className="text-white" />
            </div>
            <div>
              <h3 className="text-[#2C3E50]">Kit Result Received</h3>
              <p className="text-xs text-[#546E7A]">ID: {kitResult.id}</p>
            </div>
          </div>
          <div className="w-3 h-3 bg-[#4CAF50] rounded-full animate-pulse" />
        </div>

        {/* Biomarkers */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-[#F8FAFB] rounded-xl p-3">
            <p className="text-xs text-[#546E7A] mb-1">Glucose</p>
            <p className="text-lg text-[#2C3E50]">{kitResult.biomarkers.glucose} <span className="text-xs">mg/dL</span></p>
          </div>
          <div className="bg-[#F8FAFB] rounded-xl p-3">
            <p className="text-xs text-[#546E7A] mb-1">Hemoglobin</p>
            <p className="text-lg text-[#2C3E50]">{kitResult.biomarkers.hemoglobin} <span className="text-xs">g/dL</span></p>
          </div>
          <div className="bg-[#F8FAFB] rounded-xl p-3">
            <p className="text-xs text-[#546E7A] mb-1">Cholesterol</p>
            <p className="text-lg text-[#2C3E50]">{kitResult.biomarkers.cholesterol} <span className="text-xs">mg/dL</span></p>
          </div>
          <div className="bg-[#F8FAFB] rounded-xl p-3">
            <p className="text-xs text-[#546E7A] mb-1">Creatinine</p>
            <p className="text-lg text-[#2C3E50]">{kitResult.biomarkers.creatinine} <span className="text-xs">mg/dL</span></p>
          </div>
        </div>
      </motion.div>

      {/* Analysis Progress */}
      {isAnalyzing && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-r from-[#4A90E2] to-[#5FA8FF] rounded-2xl p-6 text-white"
        >
          <div className="flex items-center gap-3 mb-3">
            <TrendingUp className="animate-pulse" size={24} />
            <h3>AI Analysis in Progress...</h3>
          </div>
          <div className="w-full bg-white/20 rounded-full h-2 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 2 }}
              className="h-full bg-white rounded-full"
            />
          </div>
        </motion.div>
      )}

      {/* Analysis Results */}
      {analysis && !isAnalyzing && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          {/* Urgency Header */}
          <div className="bg-gradient-to-r from-[#FFF3E0] to-[#FFE0B2] rounded-2xl p-4 border border-[#FF9800]/20">
            <div className="flex items-center gap-3">
              {getUrgencyIcon(analysis.urgency)}
              <div className="flex-1">
                <h3 className="text-[#2C3E50] mb-1">Analysis Complete</h3>
                <p className="text-sm text-[#546E7A]">
                  {analysis.urgency === "consult" && "Medical consultation recommended"}
                  {analysis.urgency === "urgent" && "Urgent medical attention needed"}
                  {analysis.urgency === "emergency" && "Seek emergency care immediately"}
                  {analysis.urgency === "routine" && "Routine monitoring suggested"}
                </p>
              </div>
            </div>
          </div>

          {/* Detected Diseases */}
          <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
            <h3 className="text-[#2C3E50] mb-4 flex items-center gap-2">
              <AlertTriangle size={20} className="text-[#FF9800]" />
              Detected Conditions
            </h3>
            <div className="space-y-3">
              {analysis.diseases.map((disease, index) => (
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
            <h3 className="text-[#2C3E50] mb-4 flex items-center gap-2">
              <CheckCircle size={20} className="text-[#4CAF50]" />
              Recommendations
            </h3>
            <ul className="space-y-2">
              {analysis.recommendations.map((rec, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-3 text-sm text-[#546E7A]"
                >
                  <CheckCircle size={16} className="text-[#4CAF50] mt-0.5 flex-shrink-0" />
                  {rec}
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>
      )}
    </div>
  );
}
