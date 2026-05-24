import { motion } from "motion/react";
import { FileText, Plus, X, Search, AlertCircle } from "lucide-react";
import { useState } from "react";

interface Symptom {
  id: string;
  name: string;
  severity: "mild" | "moderate" | "severe";
  duration: string;
}

interface Props {
  onAnalyze: (symptoms: Symptom[], conditions: string[]) => void;
}

export function ManualSymptomInput({ onAnalyze }: Props) {
  const [symptoms, setSymptoms] = useState<Symptom[]>([]);
  const [symptomInput, setSymptomInput] = useState("");
  const [severity, setSeverity] = useState<"mild" | "moderate" | "severe">("mild");
  const [duration, setDuration] = useState("");
  const [conditions, setConditions] = useState<string[]>([]);
  const [conditionInput, setConditionInput] = useState("");

  const commonSymptoms = [
    "Fever", "Headache", "Fatigue", "Cough", "Nausea", "Dizziness",
    "Chest pain", "Shortness of breath", "Abdominal pain", "Joint pain",
    "Weight loss", "Night sweats", "Blood in urine", "Persistent thirst"
  ];

  const addSymptom = () => {
    if (symptomInput.trim() && duration.trim()) {
      const newSymptom: Symptom = {
        id: Date.now().toString(),
        name: symptomInput,
        severity,
        duration,
      };
      setSymptoms([...symptoms, newSymptom]);
      setSymptomInput("");
      setDuration("");
    }
  };

  const removeSymptom = (id: string) => {
    setSymptoms(symptoms.filter((s) => s.id !== id));
  };

  const addCondition = () => {
    if (conditionInput.trim() && !conditions.includes(conditionInput)) {
      setConditions([...conditions, conditionInput]);
      setConditionInput("");
    }
  };

  const removeCondition = (condition: string) => {
    setConditions(conditions.filter((c) => c !== condition));
  };

  const handleAnalyze = () => {
    if (symptoms.length > 0) {
      onAnalyze(symptoms, conditions);
    }
  };

  const getSeverityColor = (sev: string) => {
    switch (sev) {
      case "mild": return "bg-[#E8F5E9] text-[#4CAF50]";
      case "moderate": return "bg-[#FFF3E0] text-[#FF9800]";
      case "severe": return "bg-[#FFEBEE] text-[#F44336]";
      default: return "bg-[#ECEFF1] text-[#546E7A]";
    }
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#4A90E2] to-[#5FA8FF] rounded-2xl p-4 text-white">
        <div className="flex items-center gap-3">
          <FileText size={24} />
          <div>
            <h3>Manual Symptom Input</h3>
            <p className="text-sm text-white/80">Describe your symptoms for AI analysis</p>
          </div>
        </div>
      </div>

      {/* Quick Symptom Selection */}
      <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
        <h4 className="text-[#2C3E50] mb-3 text-sm">Common Symptoms</h4>
        <div className="flex flex-wrap gap-2">
          {commonSymptoms.map((symptom) => (
            <button
              key={symptom}
              onClick={() => setSymptomInput(symptom)}
              className="px-3 py-1.5 bg-[#F8FAFB] text-[#546E7A] text-sm rounded-full hover:bg-[#4A90E2] hover:text-white transition-colors"
            >
              {symptom}
            </button>
          ))}
        </div>
      </div>

      {/* Add Symptom Form */}
      <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
        <h4 className="text-[#2C3E50] mb-3">Add Symptom</h4>

        <div className="space-y-3">
          <div>
            <label className="text-sm text-[#546E7A] mb-1 block">Symptom Name</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#546E7A]" size={18} />
              <input
                type="text"
                value={symptomInput}
                onChange={(e) => setSymptomInput(e.target.value)}
                placeholder="Enter symptom..."
                className="w-full pl-10 pr-4 py-3 bg-[#F8FAFB] rounded-xl border border-gray-200 text-[#2C3E50] placeholder:text-[#90A4AE] focus:outline-none focus:border-[#4A90E2]"
              />
            </div>
          </div>

          <div>
            <label className="text-sm text-[#546E7A] mb-1 block">Severity</label>
            <div className="grid grid-cols-3 gap-2">
              {(["mild", "moderate", "severe"] as const).map((sev) => (
                <button
                  key={sev}
                  onClick={() => setSeverity(sev)}
                  className={`py-2 px-3 rounded-xl text-sm transition-colors ${
                    severity === sev
                      ? getSeverityColor(sev)
                      : "bg-[#F8FAFB] text-[#546E7A]"
                  }`}
                >
                  {sev.charAt(0).toUpperCase() + sev.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm text-[#546E7A] mb-1 block">Duration</label>
            <input
              type="text"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              placeholder="e.g., 3 days, 2 weeks"
              className="w-full px-4 py-3 bg-[#F8FAFB] rounded-xl border border-gray-200 text-[#2C3E50] placeholder:text-[#90A4AE] focus:outline-none focus:border-[#4A90E2]"
            />
          </div>

          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={addSymptom}
            disabled={!symptomInput.trim() || !duration.trim()}
            className="w-full py-3 bg-[#4A90E2] text-white rounded-xl flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Plus size={20} />
            Add Symptom
          </motion.button>
        </div>
      </div>

      {/* Added Symptoms List */}
      {symptoms.length > 0 && (
        <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
          <h4 className="text-[#2C3E50] mb-3">Your Symptoms ({symptoms.length})</h4>
          <div className="space-y-2">
            {symptoms.map((symptom) => (
              <motion.div
                key={symptom.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center justify-between p-3 bg-[#F8FAFB] rounded-xl"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h5 className="text-[#2C3E50]">{symptom.name}</h5>
                    <span className={`px-2 py-0.5 rounded-full text-xs ${getSeverityColor(symptom.severity)}`}>
                      {symptom.severity}
                    </span>
                  </div>
                  <p className="text-xs text-[#546E7A]">Duration: {symptom.duration}</p>
                </div>
                <button
                  onClick={() => removeSymptom(symptom.id)}
                  className="w-8 h-8 bg-[#F44336]/10 rounded-full flex items-center justify-center text-[#F44336] hover:bg-[#F44336]/20 transition-colors"
                >
                  <X size={16} />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Existing Conditions */}
      <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
        <h4 className="text-[#2C3E50] mb-3">Existing Health Conditions (Optional)</h4>
        <div className="flex gap-2 mb-3">
          <input
            type="text"
            value={conditionInput}
            onChange={(e) => setConditionInput(e.target.value)}
            placeholder="e.g., Diabetes, Hypertension"
            className="flex-1 px-4 py-3 bg-[#F8FAFB] rounded-xl border border-gray-200 text-[#2C3E50] placeholder:text-[#90A4AE] focus:outline-none focus:border-[#4A90E2]"
          />
          <button
            onClick={addCondition}
            className="w-12 h-12 bg-[#4A90E2] text-white rounded-xl flex items-center justify-center"
          >
            <Plus size={20} />
          </button>
        </div>
        {conditions.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {conditions.map((condition) => (
              <span
                key={condition}
                className="px-3 py-1.5 bg-[#4A90E2]/10 text-[#4A90E2] rounded-full text-sm flex items-center gap-2"
              >
                {condition}
                <button onClick={() => removeCondition(condition)} className="text-[#4A90E2]">
                  <X size={14} />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Analyze Button */}
      {symptoms.length > 0 && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAnalyze}
          className="w-full py-4 bg-gradient-to-r from-[#4CAF50] to-[#81C784] text-white rounded-2xl shadow-lg flex items-center justify-center gap-2"
        >
          <AlertCircle size={20} />
          Analyze Symptoms with AI
        </motion.button>
      )}
    </div>
  );
}
