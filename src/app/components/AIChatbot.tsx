import { motion, AnimatePresence } from "motion/react";
import { MessageCircle, Send, Bot, User, AlertCircle, Heart, Phone, X, Sparkles } from "lucide-react";
import { useState, useRef, useEffect } from "react";

interface Message {
  id: string;
  type: "user" | "bot";
  content: string;
  timestamp: Date;
  diseaseDetection?: {
    disease: string;
    stage: string;
    confidence: number;
    severity: "low" | "medium" | "high" | "critical";
    supportResources?: {
      hotline: string;
      specialists: string[];
      emergencyActions: string[];
    };
  };
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export function AIChatbot({ isOpen, onClose }: Props) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "bot",
      content: "Hello! I'm your AI Health Assistant powered by Bioroxion. I can help analyze your symptoms and provide health guidance. You can describe any symptoms you're experiencing, and I'll help identify potential conditions.",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const detectDisease = (userInput: string): Message["diseaseDetection"] | undefined => {
    const input = userInput.toLowerCase();

    // Cancer detection
    if (input.includes("lump") || input.includes("tumor") || input.includes("mass") ||
        input.includes("unexplained weight loss") || input.includes("night sweats") ||
        (input.includes("fatigue") && input.includes("weight loss"))) {
      return {
        disease: "Cancer",
        stage: "Possible Early Stage (Stage 1)",
        confidence: 68,
        severity: "high",
        supportResources: {
          hotline: "1-800-4-CANCER (1-800-422-6237)",
          specialists: ["Oncologist", "Cancer Care Specialist", "Radiation Oncologist"],
          emergencyActions: [
            "Schedule immediate medical consultation",
            "Request comprehensive screening tests",
            "Get second opinion from oncology specialist",
            "Connect with cancer support groups",
          ],
        },
      };
    }

    // Heart disease detection
    if (input.includes("chest pain") || input.includes("shortness of breath") ||
        input.includes("irregular heartbeat") || input.includes("heart palpitation")) {
      return {
        disease: "Cardiovascular Disease",
        stage: "Early Warning Signs",
        confidence: 75,
        severity: "critical",
        supportResources: {
          hotline: "Emergency: 911 | Heart Health: 1-800-AHA-USA1",
          specialists: ["Cardiologist", "Cardiac Surgeon", "Interventional Cardiologist"],
          emergencyActions: [
            "Call 911 if experiencing severe chest pain",
            "Take prescribed heart medication if available",
            "Rest and avoid physical exertion",
            "Schedule cardiac evaluation immediately",
          ],
        },
      };
    }

    // Diabetes detection
    if (input.includes("excessive thirst") || input.includes("frequent urination") ||
        input.includes("blurred vision") || input.includes("numbness")) {
      return {
        disease: "Type 2 Diabetes",
        stage: "Pre-diabetic / Stage 1",
        confidence: 72,
        severity: "medium",
        supportResources: {
          hotline: "1-800-DIABETES (1-800-342-2383)",
          specialists: ["Endocrinologist", "Diabetes Educator", "Dietitian"],
          emergencyActions: [
            "Monitor blood glucose levels regularly",
            "Adjust diet to control sugar intake",
            "Schedule HbA1c test",
            "Begin diabetes management program",
          ],
        },
      };
    }

    // Kidney disease detection
    if (input.includes("swollen") || input.includes("blood in urine") ||
        input.includes("frequent urination at night") || input.includes("foamy urine")) {
      return {
        disease: "Kidney Disease",
        stage: "Early Stage (CKD Stage 1-2)",
        confidence: 70,
        severity: "medium",
        supportResources: {
          hotline: "1-855-653-2273 (Kidney Foundation)",
          specialists: ["Nephrologist", "Renal Specialist", "Kidney Transplant Specialist"],
          emergencyActions: [
            "Get kidney function tests (GFR, Creatinine)",
            "Monitor blood pressure closely",
            "Reduce sodium and protein intake",
            "Schedule nephrology consultation",
          ],
        },
      };
    }

    // Depression/Mental health
    if (input.includes("depression") || input.includes("suicidal") ||
        input.includes("hopeless") || input.includes("self-harm")) {
      return {
        disease: "Major Depressive Disorder",
        stage: "Mental Health Crisis",
        confidence: 0,
        severity: "critical",
        supportResources: {
          hotline: "988 (Suicide & Crisis Lifeline) | 1-800-273-8255",
          specialists: ["Psychiatrist", "Clinical Psychologist", "Mental Health Counselor"],
          emergencyActions: [
            "IMMEDIATE: Call 988 or 911 if in crisis",
            "Reach out to trusted friend or family member",
            "Schedule urgent psychiatric evaluation",
            "Remove access to means of self-harm",
            "Don't stay alone - seek immediate support",
          ],
        },
      };
    }

    // Stroke warning signs
    if (input.includes("facial droop") || input.includes("arm weakness") ||
        input.includes("speech difficulty") || input.includes("sudden confusion")) {
      return {
        disease: "Stroke Warning Signs",
        stage: "MEDICAL EMERGENCY",
        confidence: 85,
        severity: "critical",
        supportResources: {
          hotline: "CALL 911 IMMEDIATELY",
          specialists: ["Emergency Medicine", "Neurologist", "Stroke Specialist"],
          emergencyActions: [
            "CALL 911 IMMEDIATELY - Time is critical",
            "Note the time symptoms started",
            "Do NOT drive yourself - wait for ambulance",
            "Stay calm and lie down",
            "Check FAST: Face-Arms-Speech-Time",
          ],
        },
      };
    }

    return undefined;
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const detection = detectDisease(input);

      let botResponse: Message;

      if (detection) {
        botResponse = {
          id: (Date.now() + 1).toString(),
          type: "bot",
          content: `Based on your symptoms, I've detected potential signs of ${detection.disease}. This appears to be ${detection.stage}. ${detection.confidence > 0 ? `Confidence: ${detection.confidence}%` : ""}\n\nPlease review the support resources and emergency actions below. ${detection.severity === "critical" ? "⚠️ This requires immediate medical attention!" : "I recommend consulting with a healthcare professional for proper diagnosis."}`,
          timestamp: new Date(),
          diseaseDetection: detection,
        };
      } else {
        botResponse = {
          id: (Date.now() + 1).toString(),
          type: "bot",
          content: "I've analyzed your input. While I couldn't detect any specific disease patterns, I recommend monitoring your symptoms. If you're experiencing any of the following, please provide more details:\n\n• Persistent pain or discomfort\n• Unusual lumps or masses\n• Changes in bodily functions\n• Unexplained weight changes\n• Chronic fatigue\n\nYou can also describe multiple symptoms for better analysis.",
          timestamp: new Date(),
        };
      }

      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "low": return "bg-[#E8F5E9] text-[#4CAF50] border-[#4CAF50]";
      case "medium": return "bg-[#FFF3E0] text-[#FF9800] border-[#FF9800]";
      case "high": return "bg-[#FFEBEE] text-[#F44336] border-[#F44336]";
      case "critical": return "bg-[#FFCDD2] text-[#D32F2F] border-[#D32F2F]";
      default: return "bg-[#ECEFF1] text-[#546E7A] border-[#546E7A]";
    }
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center"
    >
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 25 }}
        className="bg-white w-full max-w-md h-[90vh] sm:h-[80vh] rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#4A90E2] to-[#5FA8FF] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
              <Bot size={20} className="text-white" />
            </div>
            <div>
              <h3 className="text-white flex items-center gap-2">
                AI Health Assistant
                <Sparkles size={16} className="text-yellow-300" />
              </h3>
              <p className="text-white/80 text-xs">Powered by Bioroxion AI</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
          >
            <X size={20} className="text-white" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <AnimatePresence>
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 ${message.type === "user" ? "flex-row-reverse" : ""}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  message.type === "user" ? "bg-[#4A90E2]" : "bg-[#E8F5E9]"
                }`}>
                  {message.type === "user" ? (
                    <User size={16} className="text-white" />
                  ) : (
                    <Bot size={16} className="text-[#4CAF50]" />
                  )}
                </div>
                <div className={`flex-1 ${message.type === "user" ? "flex justify-end" : ""}`}>
                  <div className={`inline-block max-w-[85%] rounded-2xl p-3 ${
                    message.type === "user"
                      ? "bg-[#4A90E2] text-white"
                      : "bg-[#F8FAFB] text-[#2C3E50]"
                  }`}>
                    <p className="text-sm whitespace-pre-line">{message.content}</p>
                  </div>

                  {/* Disease Detection Card */}
                  {message.diseaseDetection && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className={`mt-3 rounded-2xl border-2 p-4 ${getSeverityColor(message.diseaseDetection.severity)}`}
                    >
                      <div className="flex items-start gap-3 mb-3">
                        <AlertCircle size={24} className="flex-shrink-0" />
                        <div className="flex-1">
                          <h4 className="mb-1">{message.diseaseDetection.disease}</h4>
                          <p className="text-xs opacity-80">{message.diseaseDetection.stage}</p>
                        </div>
                      </div>

                      {message.diseaseDetection.supportResources && (
                        <div className="space-y-3 text-sm">
                          {/* Emergency Hotline */}
                          <div className="bg-white/50 rounded-xl p-3">
                            <div className="flex items-center gap-2 mb-2">
                              <Phone size={16} />
                              <span>Emergency Support</span>
                            </div>
                            <p className="text-xs opacity-90">{message.diseaseDetection.supportResources.hotline}</p>
                          </div>

                          {/* Specialists */}
                          <div className="bg-white/50 rounded-xl p-3">
                            <div className="flex items-center gap-2 mb-2">
                              <Heart size={16} />
                              <span>Recommended Specialists</span>
                            </div>
                            <div className="flex flex-wrap gap-1">
                              {message.diseaseDetection.supportResources.specialists.map((spec) => (
                                <span key={spec} className="text-xs px-2 py-1 bg-white/60 rounded-full">
                                  {spec}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Emergency Actions */}
                          <div className="bg-white/50 rounded-xl p-3">
                            <div className="flex items-center gap-2 mb-2">
                              <AlertCircle size={16} />
                              <span>Immediate Actions</span>
                            </div>
                            <ul className="space-y-1 text-xs">
                              {message.diseaseDetection.supportResources.emergencyActions.map((action, idx) => (
                                <li key={idx} className="flex items-start gap-2">
                                  <span className="mt-1">•</span>
                                  <span className="opacity-90">{action}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Typing Indicator */}
          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex gap-3"
            >
              <div className="w-8 h-8 bg-[#E8F5E9] rounded-full flex items-center justify-center">
                <Bot size={16} className="text-[#4CAF50]" />
              </div>
              <div className="bg-[#F8FAFB] rounded-2xl p-3 flex gap-1">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 0.6, delay: 0 }}
                  className="w-2 h-2 bg-[#4A90E2] rounded-full"
                />
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }}
                  className="w-2 h-2 bg-[#4A90E2] rounded-full"
                />
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }}
                  className="w-2 h-2 bg-[#4A90E2] rounded-full"
                />
              </div>
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t border-gray-200">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              placeholder="Describe your symptoms..."
              className="flex-1 px-4 py-3 bg-[#F8FAFB] rounded-2xl border border-gray-200 text-[#2C3E50] placeholder:text-[#90A4AE] focus:outline-none focus:border-[#4A90E2]"
            />
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handleSend}
              disabled={!input.trim()}
              className="w-12 h-12 bg-gradient-to-r from-[#4A90E2] to-[#5FA8FF] text-white rounded-2xl flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
            >
              <Send size={20} />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
