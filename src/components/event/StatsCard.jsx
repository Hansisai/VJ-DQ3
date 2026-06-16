import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Calendar,
  Clock,
  FileText,
  Image,
  Layers,
  Mic2,
  Trophy,
  Users,
} from "lucide-react";

const iconMap = {
  users: Users,
  mic: Mic2,
  calendar: Calendar,
  layers: Layers,
  image: Image,
  file: FileText,
  trophy: Trophy,
  clock: Clock,
};

function AnimatedValue({ value, isText, isInView }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (isText || !isInView) return;

    const numericValue = typeof value === "number" ? value : parseInt(String(value).replace(/\D/g, ""), 10);
    if (!numericValue || Number.isNaN(numericValue)) return;

    let start = 0;
    const duration = 1200;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * numericValue));
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [value, isText, isInView]);

  if (isText) return <span>{value}</span>;
  if (typeof value === "number") return <span>{isInView ? display : 0}</span>;

  const numeric = parseInt(String(value).replace(/\D/g, ""), 10);
  if (numeric && String(value) === String(numeric)) {
    return <span>{isInView ? display : 0}</span>;
  }

  return <span>{value}</span>;
}

export default function StatsCard({ stat, index = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const Icon = iconMap[stat.icon] || Layers;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      whileHover={{ y: -3, scale: 1.01 }}
      className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:shadow-md hover:border-[#0f323f]/20"
    >
      <div className="relative">
        <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#0f323f]/5 text-[#0f323f] border border-[#0f323f]/10 transition-all duration-300 group-hover:bg-[#0f323f] group-hover:text-white">
          <Icon size={20} />
        </div>
        <p className="font-[Poppins] text-2xl font-bold text-[#0f323f] sm:text-3xl">
          <AnimatedValue value={stat.value} isText={stat.isText} isInView={isInView} />
        </p>
        <p className="mt-1 text-sm font-medium text-[#0f323f]/60">{stat.label}</p>
      </div>
    </motion.div>
  );
}
