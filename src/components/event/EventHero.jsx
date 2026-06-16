import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  SquareArrowUpRight,
  Users,
} from "lucide-react";
import EventMetaCard from "./EventMetaCard";

const statusStyles = {
  open: "bg-emerald-500/90 text-white",
  closed: "bg-slate-600/90 text-white",
  upcoming: "bg-amber-500/90 text-white",
};

const statusLabels = {
  open: "Registration Open",
  closed: "Registration Closed",
  upcoming: "Coming Soon",
};

export default function EventHero({
  event,
  coverImage,
  eventType,
  registrationStatus,
  participantCount,
  onRegister,
}) {
  const tags = (event.event_tags || []).filter(
    (tag) => tag.toLowerCase() !== eventType.toLowerCase(),
  );

  const metaItems = [
    event.date && { icon: Calendar, label: "Date", value: event.date },
    event.timings && { icon: Clock, label: "Duration", value: event.timings },
    event.venue && { icon: MapPin, label: "Venue", value: event.venue },
    participantCount && {
      icon: Users,
      label: "Participants",
      value: `${participantCount}+`,
    },
  ].filter(Boolean);

  return (
    <div className="relative">
      {/* Banner — title only, no meta cards on the poster */}
      <section className="relative overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24">
        {coverImage ? (
          <div className="absolute inset-0">
            <img
              src={coverImage}
              alt=""
              aria-hidden="true"
              className="h-full w-full scale-105 object-cover object-[center_20%] blur-[2px]"
              loading="eager"
            />
            <div className="absolute inset-0 bg-[#0f323f]/80" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0f323f]/90 via-[#0f323f]/75 to-[#0a2530]" />
          </div>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#0f323f] via-[#135168] to-[#0a2530]" />
        )}

        {/* Ambient colorful glow blobs */}
        <div className="absolute -left-16 top-1/4 h-64 w-64 rounded-full bg-cyan-500/20 blur-[80px]" />
        <div className="absolute -right-16 bottom-1/4 h-64 w-64 rounded-full bg-emerald-500/15 blur-[80px]" />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Back button inline inside banner container */}
          <motion.div
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-8"
          >
            <Link
              to="/events"
              className="group inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-white/5 hover:bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-cyan-400/60 shadow-lg shadow-cyan-950/20"
            >
              <ArrowLeft
                size={16}
                className="transition-transform group-hover:-translate-x-0.5 text-cyan-400"
              />
              <span className="bg-gradient-to-r from-white to-slate-200 bg-clip-text text-transparent">Back to Events</span>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="mb-4 flex flex-wrap items-center gap-2"
          >
            <span className="rounded-full border border-cyan-500/35 bg-cyan-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300 backdrop-blur-sm">
              {eventType}
            </span>
            {tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300"
              >
                {tag}
              </span>
            ))}
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[registrationStatus] || statusStyles.closed}`}
            >
              {statusLabels[registrationStatus] || statusLabels.closed}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="max-w-3xl font-[Poppins] text-3xl font-bold leading-tight text-white drop-shadow-lg sm:text-4xl md:text-5xl"
          >
            <span className="bg-gradient-to-r from-cyan-300 via-teal-200 to-emerald-300 bg-clip-text text-transparent">
              {event.name}
            </span>
          </motion.h1>
        </div>
      </section>

      {/* Meta panel — sits below banner, off the poster image */}
      {metaItems.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.25 }}
          className="relative z-10 mx-auto -mt-6 max-w-6xl px-4 sm:-mt-8 sm:px-6 lg:px-8 mb-10 sm:mb-16"
        >
          <div className="rounded-2xl border border-[#0f323f]/10 bg-white shadow-xl shadow-[#0f323f]/10">
            <div
              className={`grid grid-cols-1 divide-y divide-[#0f323f]/8 ${
                metaItems.length === 4
                  ? "sm:grid-cols-4 sm:divide-y-0 sm:divide-x"
                  : metaItems.length === 3
                    ? "sm:grid-cols-3 sm:divide-y-0 sm:divide-x"
                    : metaItems.length === 2
                      ? "sm:grid-cols-2 sm:divide-y-0 sm:divide-x"
                      : "sm:grid-cols-1"
              }`}
            >
              {metaItems.map((item, i) => (
                <EventMetaCard
                  key={item.label}
                  icon={item.icon}
                  label={item.label}
                  value={item.value}
                  index={i}
                  variant="panel"
                />
              ))}
            </div>

            {(event.register && registrationStatus === "open" && !event.isGFormEmbeddable) ||
            event.link?.startsWith("http") ? (
              <div className="flex flex-wrap gap-3 border-t border-[#0f323f]/8 px-4 py-4 sm:px-5">
                {event.register &&
                  registrationStatus === "open" &&
                  !event.isGFormEmbeddable && (
                    <button
                      type="button"
                      onClick={() => onRegister(event.register)}
                      className="rounded-xl bg-[#0f323f] px-5 py-2.5 font-[Poppins] text-sm font-semibold text-white transition-colors hover:bg-[#135168]"
                    >
                      Register Now
                    </button>
                  )}
                {event.link?.startsWith("http") && (
                  <a
                    href={event.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#0f323f]/15 px-5 py-2.5 font-[Poppins] text-sm font-semibold text-[#0f323f] transition-colors hover:bg-[#0f323f]/5"
                  >
                    Visit Event Site
                    <SquareArrowUpRight size={16} />
                  </a>
                )}
              </div>
            ) : null}
          </div>
        </motion.div>
      )}
    </div>
  );
}

export function EventBackButton() {
  return null;
}
