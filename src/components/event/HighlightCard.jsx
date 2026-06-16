import { motion } from "framer-motion";
import {
  Brain,
  ChartBar,
  Cloud,
  Code2,
  Layers,
  Mic2,
  Sparkles,
  Star,
  Trophy,
  Wrench,
} from "lucide-react";

const iconMap = {
  code: Code2,
  wrench: Wrench,
  mic: Mic2,
  chart: ChartBar,
  cloud: Cloud,
  sparkles: Sparkles,
  trophy: Trophy,
  brain: Brain,
  layers: Layers,
  star: Star,
};

export default function HighlightCard({ highlight, index = 0 }) {
  const Icon = iconMap[highlight.icon] || Star;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      whileHover={{ y: -3, scale: 1.01 }}
      className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md hover:border-[#0f323f]/20"
    >
      <div className="relative">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#0f323f]/5 text-[#0f323f] border border-[#0f323f]/10 transition-all duration-300 group-hover:bg-[#0f323f] group-hover:text-white">
          <Icon size={22} strokeWidth={2} />
        </div>
        <h4 className="font-[Poppins] text-lg font-semibold text-[#0f323f]">
          {highlight.title}
        </h4>
        {highlight.description && (
          <p className="mt-2 text-sm leading-relaxed text-[#0f323f]/70">
            {highlight.description}
          </p>
        )}
      </div>
    </motion.div>
  );
}
