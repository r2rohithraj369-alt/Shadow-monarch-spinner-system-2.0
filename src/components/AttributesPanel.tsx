import React from "react";
import { motion } from "motion/react";
import { Attribute } from "../types";
import { ChevronUp, Eye, Compass, Zap, Flame, Shield, Award } from "lucide-react";

interface AttributesPanelProps {
  attributes: Attribute[];
  onBoostAttribute?: (name: string) => void;
}

export default function AttributesPanel({ attributes = [], onBoostAttribute }: AttributesPanelProps) {
  // Map icons based on attribute name
  const getIcon = (name: string) => {
    switch (name.toUpperCase()) {
      case "CONTROL":
        return <Compass className="w-4 h-4 text-blue-400" />;
      case "DECEPTION":
        return <Zap className="w-4 h-4 text-[#7B2FFF]" />;
      case "DOMINANCE":
        return <Flame className="w-4 h-4 text-red-500" />;
      case "RESILIENCE":
        return <Shield className="w-4 h-4 text-yellow-500" />;
      case "ARCANE MASTERY":
        return <Award className="w-4 h-4 text-cyan-400" />;
      default:
        return <Eye className="w-4 h-4 text-[#00D9FF]" />;
    }
  };

  const getBarColorClass = (name: string) => {
    switch (name.toUpperCase()) {
      case "CONTROL":
        return "bg-gradient-to-r from-blue-700 to-blue-500";
      case "DECEPTION":
        return "bg-gradient-to-r from-purple-700 to-purple-500";
      case "DOMINANCE":
        return "bg-gradient-to-r from-red-700 to-red-500";
      case "RESILIENCE":
        return "bg-gradient-to-r from-amber-600 to-yellow-500";
      case "ARCANE MASTERY":
        return "bg-gradient-to-r from-cyan-600 to-cyan-400";
      default:
        return "bg-gradient-to-r from-gray-600 to-gray-400";
    }
  };

  const getShadowColorStyle = (name: string) => {
    switch (name.toUpperCase()) {
      case "CONTROL":
        return "shadow-[0_0_12px_#3b82f6]";
      case "DECEPTION":
        return "shadow-[0_0_12px_#a855f7]";
      case "DOMINANCE":
        return "shadow-[0_0_12px_#ef4444]";
      case "RESILIENCE":
        return "shadow-[0_0_12px_#eab308]";
      case "ARCANE MASTERY":
        return "shadow-[0_0_12px_#06b6d4]";
      default:
        return "shadow-[0_0_12px_#9ca3af]";
    }
  };

  const getTextColor = (name: string) => {
    switch (name.toUpperCase()) {
      case "CONTROL": return "text-blue-400";
      case "DECEPTION": return "text-purple-400";
      case "DOMINANCE": return "text-red-400";
      case "RESILIENCE": return "text-amber-400";
      case "ARCANE MASTERY": return "text-cyan-400";
      default: return "text-gray-400";
    }
  };

  return (
    <div className="p-6 bg-[#0a0a0a]/90 rounded-2xl border border-gray-950 shadow-[0_4px_30px_rgba(0,0,0,0.6)] backdrop-blur-md relative overflow-hidden">
      {/* Decorative top grid line */}
      <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#7B2FFF]/30 to-transparent" />
      
      <div className="flex items-center justify-between mb-6 pb-3 border-b border-gray-900">
        <div>
          <h3 className="text-sm font-bold font-mono tracking-wider text-cyan-400 flex items-center gap-2">
            🧬 ACTIVE ATTRIBUTE INTERFACE
          </h3>
          <span className="text-[10px] text-gray-500 font-mono">NEURAL COGNITIVE SPIN SPECTRUMS</span>
        </div>
        <span className="text-[9px] px-2.5 py-0.5 bg-green-950/20 border border-green-500/20 rounded text-green-400 font-mono select-none font-bold animate-pulse">
          STABLE MATRIX ACTIVE
        </span>
      </div>

      <div className="space-y-6">
        {attributes.map((attr) => {
          return (
            <div key={attr.name} className="group relative">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2.5">
                  <div className="p-1 rounded bg-black border border-gray-900 group-hover:border-purple-500/30 transition-all">
                    {getIcon(attr.name)}
                  </div>
                  <div>
                    <span className="text-xs font-bold font-mono text-gray-200 tracking-wider uppercase group-hover:text-white transition-colors">
                      {attr.name}
                    </span>
                    <span className="text-[9px] text-gray-500 block leading-none mt-0.5 font-sans">
                      {attr.name.toUpperCase() === "ARCANE MASTERY" ? "Variation Expertise Arc" : "Core Ball Physics"}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {/* Absolute attribute score value */}
                  <span className={`text-sm font-black font-mono tracking-tight w-24 text-right ${getTextColor(attr.name)}`}>
                    {Math.round(attr.value)}
                  </span>
                </div>
              </div>

              {/* Glowing Interactive Tracker Bar */}
              <div className="relative w-full h-3 bg-black rounded overflow-hidden border border-gray-900 flex items-center">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(100, (attr.value / 1000) * 100)}%` }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className={`h-full rounded transition-all ${getBarColorClass(attr.name)} ${getShadowColorStyle(attr.name)}`}
                />
              </div>

              <div className="flex items-center justify-between mt-2">
                <span className="text-[10px] text-gray-400 leading-relaxed max-w-[95%]">{attr.description}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
