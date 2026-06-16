import { useNavigate, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import "../clip-art.css";
import { useSearchParams } from "react-router-dom";
import events from "../data/events.js";
import Reveal from "../components/Reveal.jsx";
import { motion } from "framer-motion";
import { Trophy, Code2, Sparkles } from "lucide-react";
import EventPageDecor from "../components/event/EventPageDecor";

const getTagStyle = (tag) => {
  const t = tag.toLowerCase();
  if (t.includes("hackathon") || t.includes("coding")) {
    return "bg-indigo-500/10 text-indigo-300 border border-indigo-500/20";
  }
  if (t.includes("workshop") || t.includes("tech")) {
    return "bg-cyan-500/10 text-cyan-300 border border-cyan-500/20";
  }
  if (t.includes("fun") || t.includes("treasure") || t.includes("hunt")) {
    return "bg-amber-500/10 text-amber-300 border border-amber-500/20";
  }
  if (t.includes("data") || t.includes("contest") || t.includes("visualization")) {
    return "bg-emerald-500/10 text-emerald-300 border border-emerald-500/20";
  }
  if (t.includes("ai") || t.includes("llm") || t.includes("intelligence")) {
    return "bg-purple-500/10 text-purple-300 border border-purple-500/20";
  }
  if (t.includes("limited")) {
    return "bg-rose-500/10 text-rose-300 border border-rose-500/20";
  }
  return "bg-slate-500/10 text-slate-300 border border-slate-500/20";
};

const EventCard = ({ event }) => {
  const navigate = useNavigate();
  const tags = event.event_tags || [];

  return (
    <div
      className="event-flip-card w-full aspect-[3/4] min-h-[450px]"
      onClick={() => {
        if (event.link.startsWith("http")) {
          window.open(event.link, "_blank");
        } else {
          navigate(event.link);
        }
      }}
    >
      <div className="content h-full w-full">
        {/* Back side */}
        <div className="back">
          <div className="back-content flex flex-col">
            <div className="w-full h-[60%] bg-black overflow-hidden relative border-b border-white/5">
              <img
                src={event.image}
                alt={event.name}
                className="w-full h-full object-contain"
                draggable={false}
              />
            </div>

            <div className="h-[40%] p-4 flex flex-col justify-between text-left bg-neutral-900/40">
              <div>
                <h3 className="text-base font-bold text-white leading-snug line-clamp-2">
                  {event.name}
                </h3>

                <p className="text-gray-400 text-xs mt-1.5 font-medium flex items-center gap-1.5">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="11"
                    height="11"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-calendar text-emerald-400 shrink-0"
                  >
                    <path d="M8 2v4" />
                    <path d="M16 2v4" />
                    <rect width="18" height="18" x="3" y="4" rx="2" />
                    <path d="M3 10h18" />
                  </svg>
                  {event.date}
                </p>
              </div>

              <span className="text-[9px] bg-emerald-500/20 px-2 py-0.5 rounded text-emerald-300 border border-emerald-500/30 uppercase tracking-widest font-bold self-start">
                Hover for details →
              </span>
            </div>
          </div>
        </div>

        {/* Front side */}
        <div className="front">
          <div className="circle"></div>
          <div className="circle" id="right"></div>
          <div className="circle" id="bottom"></div>

          <div className="front-content p-5 flex flex-col justify-between">
            <div className="flex flex-wrap gap-1.5 max-w-full">
              {tags.slice(0, 3).map((tag, i) => (
                <small key={i} className="badge text-white font-semibold">
                  {tag}
                </small>
              ))}
            </div>

            <div className="description text-left flex-grow flex flex-col justify-between mt-4">
              <div>
                <div className="title flex justify-between items-start gap-2">
                  <p className="font-bold text-white text-base leading-snug line-clamp-2">
                    {event.name}
                  </p>

                  <svg
                    fillRule="nonzero"
                    height="15px"
                    width="15px"
                    viewBox="0 0 256 256"
                    className="shrink-0 mt-0.5"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g fill="#20c997" transform="scale(8,8)">
                      <path d="M25,27l-9,-6.75l-9,6.75v-23h18z" />
                    </g>
                  </svg>
                </div>

                <p className="text-gray-300 text-xs mt-2 line-clamp-6 leading-relaxed">
                  {event.description}
                </p>
              </div>

              <p className="card-footer font-medium flex items-center gap-1.5 mt-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="11"
                  height="11"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-calendar text-emerald-400"
                >
                  <path d="M8 2v4" />
                  <path d="M16 2v4" />
                  <rect width="18" height="18" x="3" y="4" rx="2" />
                  <path d="M3 10h18" />
                </svg>
                {event.date}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Events() {
  const recentYear = Object.keys(events.past)[0];
  const [pastevents, setPastevents] = useState(events.past[recentYear]);
  const [year, setyear] = useState(recentYear.slice(1));

  const [searchParams, setSearchParams] = useSearchParams();
  const pastEventsYear = searchParams.get("pastEventsYear");

  useEffect(() => {
    if (pastEventsYear && events.past[`e${pastEventsYear}`]) {
      setPastevents(events.past[`e${pastEventsYear}`]);
      setyear(pastEventsYear);
    }
  }, [pastEventsYear]);

  const handleYearChange = (e) => {
    setPastevents(events.past[e]);
    setSearchParams({ pastEventsYear: e.slice(1) });
    setyear(e.slice(1));
  };

  return (
    <div className="relative min-h-screen font-[Inter] text-[#0f323f]">
      <EventPageDecor />

      {/*Event highlights*/}
      <section className="clip-art-1 relative overflow-hidden bg-gradient-to-b from-[#0f323f] via-[#0b2630] to-[#0f323f]/90 min-h-[75vh] flex items-center justify-center px-4 sm:px-6 md:px-8 py-16">
        
        {/* Animated Background Blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <motion.div
            animate={{
              x: [0, 40, -20, 0],
              y: [0, -30, 40, 0],
              scale: [1, 1.1, 0.9, 1],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute -top-20 left-1/4 h-80 w-80 rounded-full bg-cyan-500/10 blur-[80px]"
          />
          <motion.div
            animate={{
              x: [0, -50, 30, 0],
              y: [0, 40, -30, 0],
              scale: [1, 0.9, 1.1, 1],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute -bottom-10 right-1/4 h-96 w-96 rounded-full bg-emerald-500/10 blur-[100px]"
          />
        </div>

        <div className="relative z-10 max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-cyan-300 backdrop-blur-md mb-6"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
              Event Archive
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight text-white tracking-tight"
            >
              Discover <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent">Amazing Events</span> We Organized
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-base sm:text-lg text-white/75 max-w-xl leading-relaxed"
            >
              Explore the diverse range of workshops, hackathons, and activities we've hosted, designed to inspire curiosity, educate future innovators, and build a strong coding community.
            </motion.p>
          </div>

          {/* Right Content - Floating Cards */}
          <div className="lg:col-span-5 relative h-[380px] sm:h-[420px] w-full flex items-center justify-center lg:justify-end mt-8 lg:mt-0">
            {/* Hackathons Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [0, -10, 0]
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.2
              }}
              whileHover={{ scale: 1.03, zIndex: 30 }}
              className="absolute left-[5%] top-[8%] sm:left-[10%] w-[80%] sm:w-[260px] p-5 rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md shadow-xl shadow-cyan-500/5 z-10 transition-all hover:border-cyan-500/40 hover:shadow-cyan-500/20 group cursor-default"
              style={{
                boxShadow: "0 10px 30px -10px rgba(0,0,0,0.5), inset 0 1px 1px rgba(255,255,255,0.15)"
              }}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-md group-hover:scale-110 transition-transform">
                  <Trophy size={18} />
                </div>
                <h3 className="font-semibold text-white font-[Poppins] text-base">Hackathons</h3>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-white/75">
                24-hour coding marathons solving real-world challenges with cash prizes.
              </p>
            </motion.div>

            {/* Workshops Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [0, -12, 0]
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5
              }}
              whileHover={{ scale: 1.03, zIndex: 30 }}
              className="absolute right-[5%] top-[35%] sm:right-[10%] w-[80%] sm:w-[260px] p-5 rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md shadow-xl shadow-emerald-500/5 z-20 transition-all hover:border-emerald-500/40 hover:shadow-emerald-500/20 group cursor-default"
              style={{
                boxShadow: "0 10px 30px -10px rgba(0,0,0,0.5), inset 0 1px 1px rgba(255,255,255,0.15)"
              }}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-md group-hover:scale-110 transition-transform">
                  <Code2 size={18} />
                </div>
                <h3 className="font-semibold text-white font-[Poppins] text-base">Workshops</h3>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-white/75">
                Hands-on systems development, Cloud, Machine Learning, and GenAI.
              </p>
            </motion.div>

            {/* Fun Events Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [0, -8, 0]
              }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.8
              }}
              whileHover={{ scale: 1.03, zIndex: 30 }}
              className="absolute left-[15%] bottom-[15%] sm:left-[20%] w-[80%] sm:w-[260px] p-5 rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md shadow-xl shadow-amber-500/5 z-10 transition-all hover:border-amber-500/40 hover:shadow-amber-500/20 group cursor-default"
              style={{
                boxShadow: "0 10px 30px -10px rgba(0,0,0,0.5), inset 0 1px 1px rgba(255,255,255,0.15)"
              }}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-md group-hover:scale-110 transition-transform">
                  <Sparkles size={18} />
                </div>
                <h3 className="font-semibold text-white font-[Poppins] text-base">Fun Pursuits</h3>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-white/75">
                Thrilling treasure hunts, aptitude chases, quizzes, and memes.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Display by year */}
      <div className="relative z-10 max-w-5xl md:max-w-[90%] h-full mb-20 my-8 mx-auto px-4">
        <div className="w-full">
          <div className="pt-6">
            {/* Upcoming events */}
            {events.upcoming.length !== 0 && (
              <>
                <h2 className="font-[Poppins] text-3xl font-extrabold text-[#0f323f] text-center mb-8">
                  Upcoming Events
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-8">
                  {events.upcoming.map((event, index) => (
                    <Reveal key={index}>
                      <EventCard event={event} />
                    </Reveal>
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="flex flex-col gap-6">
            <h2 className="font-[Poppins] text-3xl font-extrabold text-[#0f323f] text-center">Our Events</h2>
            <div className="flex flex-row flex-wrap justify-center gap-3">
              {Object.keys(events.past).map((eventyear) => (
                <button
                  key={eventyear}
                  className={`px-6 py-2 font-[Poppins] text-sm font-bold rounded-full border transition-all duration-300 ${
                    year.toString() === eventyear.slice(1)
                      ? "bg-[#0f323f] text-white border-[#0f323f] shadow-md shadow-[#0f323f]/20 scale-105"
                      : "bg-white/80 text-[#0f323f] border-white/50 hover:bg-white hover:border-[#0f323f]/30 shadow-sm"
                  }`}
                  onClick={() => handleYearChange(eventyear)}
                >
                  {eventyear.slice(1)}
                </button>
              ))}
            </div>
            {Object.keys(pastevents).length === 0 ? (
              <p className="text-center text-[#0f323f]/60 font-medium my-8">No events in year {year}</p>
            ) : (
              <>
                {/* Past events */}
                <h2 className="font-[Poppins] text-2xl font-bold text-[#0f323f] mb-2 mt-4">Events of Year {year}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-8">
                  {pastevents.map((event, index) => (
                    <Reveal key={index}>
                      <EventCard event={event} />
                    </Reveal>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
