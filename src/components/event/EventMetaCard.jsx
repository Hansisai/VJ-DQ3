import { motion } from "framer-motion";

export default function EventMetaCard({
  icon: Icon,
  label,
  value,
  index = 0,
  variant = "default",
}) {
  const isPanel = variant === "panel";

  return (
    <motion.div
      initial={{ opacity: 0, y: isPanel ? 12 : 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      whileHover={isPanel ? undefined : { y: -3, scale: 1.01 }}
      className={
        isPanel
          ? "flex flex-col gap-2 px-4 py-4 sm:px-5 sm:py-5 transition-colors duration-300 hover:bg-[#0f323f]/[0.015] cursor-default group"
          : "group relative flex min-w-[140px] flex-1 flex-col gap-2 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition-all duration-300 hover:shadow-md hover:border-[#0f323f]/20"
      }
    >
      <div className="flex items-center gap-2">
        {Icon && (
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0f323f]/5 text-[#0f323f] border border-[#0f323f]/10 transition-colors duration-300 group-hover:bg-[#0f323f] group-hover:text-white"
          >
            <Icon size={16} strokeWidth={2} />
          </div>
        )}
        <span className="text-xs font-medium uppercase tracking-wider text-[#0f323f]/55">
          {label}
        </span>
      </div>
      <p className="font-[Poppins] text-sm font-semibold leading-snug text-[#0f323f] sm:text-[15px]">
        {value}
      </p>
    </motion.div>
  );
}
