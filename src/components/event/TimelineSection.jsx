import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Clock } from "lucide-react";

function TimelineDay({ day, index, isExpanded, onToggle }) {
  const items = day.items || day.sessions || [];
  const dayLabel = day.day || day.title || `Day ${index + 1}`;
  const dateLabel = day.date;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.1 }}
      className="relative"
    >
      {/* Timeline line */}
      <div className="absolute left-[19px] top-10 bottom-0 w-0.5 bg-gradient-to-b from-[#0f323f]/40 to-transparent sm:left-[23px]" />

      <button
        type="button"
        onClick={onToggle}
        className="group flex w-full items-start gap-4 text-left"
        aria-expanded={isExpanded}
      >
        <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#0f323f]/20 bg-white shadow-md transition-all group-hover:border-[#0f323f] sm:h-12 sm:w-12">
          <motion.div
            animate={{ scale: isExpanded ? 1.1 : 1 }}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#0f323f] to-[#1a6b84] text-xs font-bold text-white sm:h-8 sm:w-8 sm:text-sm"
          >
            {index + 1}
          </motion.div>
        </div>

        <div className="flex-1 rounded-2xl border border-white/40 bg-white/70 p-4 shadow-md backdrop-blur-md transition-all duration-300 group-hover:shadow-lg group-hover:shadow-[#0f323f]/10 group-hover:border-[#0f323f]/25 group-hover:bg-white/80 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h4 className="font-[Poppins] text-lg font-semibold text-[#0f323f]">
                {dayLabel}
              </h4>
              {dateLabel && (
                <p className="mt-0.5 text-sm text-[#0f323f]/60">{dateLabel}</p>
              )}
              {day.description && !isExpanded && (
                <p className="mt-2 text-sm text-[#0f323f]/70 line-clamp-2">
                  {day.description}
                </p>
              )}
            </div>
            {items.length > 0 && (
              <ChevronDown
                size={20}
                className={`shrink-0 text-[#0f323f]/50 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
              />
            )}
          </div>

          <AnimatePresence>
            {isExpanded && items.length > 0 && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="mt-4 space-y-3 border-t border-[#0f323f]/10 pt-4">
                  {items.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex gap-3 rounded-xl bg-[#0f323f]/5 p-3"
                    >
                      {item.time && (
                        <div className="flex shrink-0 items-center gap-1 text-xs font-medium text-[#1a6b84]">
                          <Clock size={12} />
                          {item.time}
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="font-medium text-[#0f323f]">{item.title}</p>
                        {item.description && (
                          <p className="mt-0.5 text-sm text-[#0f323f]/65">
                            {item.description}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </button>
    </motion.div>
  );
}

export default function TimelineSection({ timeline }) {
  const [expandedDays, setExpandedDays] = useState(() =>
    timeline.length > 0 ? [0] : [],
  );

  const toggleDay = (index) => {
    setExpandedDays((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index],
    );
  };

  if (!timeline?.length) return null;

  return (
    <section id="timeline" className="scroll-mt-28">
      <div className="mb-8">
        <h2 className="font-[Poppins] text-2xl font-bold text-[#0f323f] sm:text-3xl">
          Event Timeline
        </h2>
        <p className="mt-2 text-[#0f323f]/65">
          Explore the schedule, sessions, and milestones across the event.
        </p>
      </div>

      <div className="space-y-6">
        {timeline.map((day, index) => (
          <TimelineDay
            key={index}
            day={day}
            index={index}
            isExpanded={expandedDays.includes(index)}
            onToggle={() => toggleDay(index)}
          />
        ))}
      </div>
    </section>
  );
}
