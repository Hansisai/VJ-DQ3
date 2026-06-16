import { Link, useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { SquareArrowUpRight } from "lucide-react";
import events from "../data/events.js";
import EventSessionQuery from "./EventSessionQuery";
import EventSubmissions from "./EventSubmissions";
import EventHero, { EventBackButton } from "./event/EventHero";
import EventNav from "./event/EventNav";
import EventPageDecor from "./event/EventPageDecor";
import SpeakerCard from "./event/SpeakerCard";
import HighlightCard from "./event/HighlightCard";
import TimelineSection from "./event/TimelineSection";
import GallerySection from "./event/GallerySection";
import OutcomeCard from "./event/OutcomeCard";
import WinnerCard from "./event/WinnerCard";
import ResourceCard from "./event/ResourceCard";
import StatsCard from "./event/StatsCard";
import {
  buildNavSections,
  deriveStats,
  extractParticipantCount,
  getCoverImage,
  getEventType,
  getHighlights,
  getOutcomes,
  getRegistrationStatus,
  getResourceItems,
  getWinnerDisplayMode,
  getWinnerRankings,
} from "../utils/eventData";

function SectionDivider() {
  return (
    <div className="my-16 flex items-center gap-4 sm:my-20">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-500/25 to-transparent" />
      <div className="h-2 w-2 rounded-full bg-cyan-500/40 shadow-sm shadow-cyan-400" />
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-500/25 to-transparent" />
    </div>
  );
}

async function handleResourceDownload(downloadUrl, title) {
  try {
    let url = downloadUrl;
    const isZip = downloadUrl.slice(-3).toLowerCase() === "zip";
    if (!isZip) {
      const response = await fetch(downloadUrl);
      const blob = await response.blob();
      url = window.URL.createObjectURL(blob);
    }
    const a = document.createElement("a");
    a.href = url;
    a.download = downloadUrl.split("/").pop() || title || "download";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    if (!isZip) window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error("Download failed:", error);
    alert("Failed to download. Please try again.");
  }
}

export default function Event() {
  const { eventname } = useParams();
  const navigate = useNavigate();

  const findEvent = () => {
    let found = events.upcoming.find((e) => e.eventId === eventname);
    if (!found) {
      for (const yearEvents of Object.values(events.past)) {
        const match = yearEvents.find((e) => e.eventId === eventname);
        if (match) return match;
      }
    }
    return found;
  };

  const event = findEvent();
  const isUpcoming = events.upcoming.some((e) => e.eventId === eventname);

  if (!event) {
    return (
      <div className="event-page flex min-h-[60vh] flex-col items-center justify-center px-4 pt-20">
        <h2 className="font-[Poppins] text-2xl font-semibold text-[#0f323f]">
          Event not found
        </h2>
        <Link
          to="/events"
          className="mt-4 text-[#1a6b84] hover:underline"
        >
          Return to Events
        </Link>
      </div>
    );
  }

  const coverImage = getCoverImage(event);
  const eventType = getEventType(event);
  const registrationStatus = getRegistrationStatus(event, isUpcoming);
  const participantCount = extractParticipantCount(event);
  const highlights = getHighlights(event);
  const { items: outcomeItems, layout: outcomesLayout } = getOutcomes(event);
  const winners = getWinnerRankings(event);
  const winnerDisplayMode = getWinnerDisplayMode(winners);
  const resources = getResourceItems(event);
  const stats = deriveStats(event);

  const derived = {
    highlights,
    outcomes: outcomeItems,
    winners,
    resources,
    stats,
  };
  const navSections = buildNavSections(event, derived);

  const topThree = winners.filter((w) => w.position <= 3 && w.type !== "category");
  const otherWinners = winners.filter((w) => w.position > 3 && w.type !== "category");

  const handleRegister = (url) => {
    navigate(`../../${url}`);
  };

  return (
    <div className="event-page relative min-h-screen font-[Inter] text-[#0f323f]">
      <EventPageDecor />

      <EventHero
        event={event}
        coverImage={coverImage}
        eventType={eventType}
        registrationStatus={registrationStatus}
        participantCount={participantCount}
        onRegister={handleRegister}
      />

      <EventNav sections={navSections} />

      <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-6 sm:px-6 sm:py-8 lg:px-8">
        {/* About */}
        <section id="about" className="scroll-mt-28">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="font-[Poppins] text-2xl font-bold text-[#0f323f] sm:text-3xl">
                About the Event
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#0f323f]/75 sm:text-lg">
                {event.description}
              </p>

              {event.register && registrationStatus === "open" && !event.isGFormEmbeddable && (
                <button
                  type="button"
                  onClick={() => handleRegister(event.register)}
                  className="mt-6 rounded-2xl bg-[#0f323f] px-6 py-3 font-[Poppins] text-sm font-semibold text-white shadow-lg transition-all hover:bg-[#135168] hover:shadow-xl active:scale-[0.98]"
                >
                  Register Now
                </button>
              )}
            </motion.div>

            {event.speakers?.length > 0 && (
              <div className="space-y-4">
                <h3 className="font-[Poppins] text-lg font-semibold text-[#0f323f]">
                  Speakers & Organizers
                </h3>
                {event.speakers.map((speaker, i) => (
                  <SpeakerCard key={speaker.name || i} speaker={speaker} index={i} />
                ))}
              </div>
            )}
          </div>
        </section>

        {event.sessionQuery && (
          <div className="mt-10">
            <EventSessionQuery eventname={eventname} />
          </div>
        )}

        {event.sessionSubmissions && (
          <div className="mt-10">
            <EventSubmissions />
          </div>
        )}

        {/* Highlights */}
        {highlights.length > 0 && (
          <>
            <SectionDivider />
            <section id="highlights" className="scroll-mt-28">
              <div className="mb-8">
                <h2 className="font-[Poppins] text-2xl font-bold text-[#0f323f] sm:text-3xl">
                  Event Highlights
                </h2>
                <p className="mt-2 text-[#0f323f]/65">
                  Key themes, technologies, and experiences from this event.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {highlights.map((highlight, i) => (
                  <HighlightCard key={highlight.title || i} highlight={highlight} index={i} />
                ))}
              </div>
            </section>
          </>
        )}

        {/* Timeline */}
        {event.timeline?.length > 0 && (
          <>
            <SectionDivider />
            <TimelineSection timeline={event.timeline} />
          </>
        )}

        {/* Gallery */}
        {event.pics?.length > 0 && (
          <>
            <SectionDivider />
            <GallerySection pics={event.pics} eventName={event.name} />
          </>
        )}

        {/* Outcomes */}
        {outcomeItems.length > 0 && (
          <>
            <SectionDivider />
            <section id="outcomes" className="scroll-mt-28">
              <div className="mb-8">
                <h2 className="font-[Poppins] text-2xl font-bold text-[#0f323f] sm:text-3xl">
                  Outcomes
                </h2>
                <p className="mt-2 text-[#0f323f]/65">
                  What participants gained and achieved through this event.
                </p>
              </div>

              {outcomesLayout === "prose" ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5 }}
                  className="max-w-4xl rounded-2xl border border-white/50 bg-white/80 p-6 shadow-lg backdrop-blur-md sm:p-8"
                >
                  <p className="text-base leading-relaxed text-[#0f323f]/80 sm:text-lg whitespace-pre-line">
                    {outcomeItems[0].description}
                  </p>
                </motion.div>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2">
                  {outcomeItems.map((outcome, i) => (
                    <OutcomeCard key={outcome.title || i} outcome={outcome} index={i} />
                  ))}
                </div>
              )}
            </section>
          </>
        )}

        {/* Winners */}
        {winners.length > 0 && (
          <>
            <SectionDivider />
            <section id="winners" className="scroll-mt-28">
              <div className="mb-8">
                <h2 className="font-[Poppins] text-2xl font-bold text-[#0f323f] sm:text-3xl">
                  {winnerDisplayMode === "category-grid"
                ? "Category Winners"
                : "Competition Results"}
            </h2>
            <p className="mt-2 text-[#0f323f]/65">
              {winnerDisplayMode === "category-grid"
                ? "Winning teams across each track and category."
                : "Celebrating the top performers and award winners."}
            </p>
          </div>

          <WinnerCard winners={winners} variant={winnerDisplayMode} />
        </section>
      </>
    )}

        {/* Resources */}
        {resources.length > 0 && (
          <>
            <SectionDivider />
            <section id="resources" className="scroll-mt-28">
              <div className="mb-8">
                <h2 className="font-[Poppins] text-2xl font-bold text-[#0f323f] sm:text-3xl">
                  Resources
                </h2>
                <p className="mt-2 text-[#0f323f]/65">
                  Workshop materials, guides, and downloadable content.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {resources.map((resource, i) => (
                  <ResourceCard
                    key={resource.title || i}
                    resource={resource}
                    index={i}
                    onDownload={handleResourceDownload}
                  />
                ))}
              </div>
            </section>
          </>
        )}

        {/* Stats */}
        {stats.length > 0 && (
          <>
            <SectionDivider />
            <section id="stats" className="scroll-mt-28">
              <div className="mb-8">
                <h2 className="font-[Poppins] text-2xl font-bold text-[#0f323f] sm:text-3xl">
                  Event Statistics
                </h2>
                <p className="mt-2 text-[#0f323f]/65">
                  Key numbers that capture the scale and impact of this event.
                </p>
              </div>
              <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
                {stats.map((stat, i) => (
                  <StatsCard key={stat.label || i} stat={stat} index={i} />
                ))}
              </div>
            </section>
          </>
        )}

        {/* Embedded registration form */}
        {event.register && event.isGFormEmbeddable && (
          <>
            <SectionDivider />
            <section id="register" className="scroll-mt-28">
              <div className="rounded-2xl border border-white/40 bg-white/70 p-6 shadow-lg backdrop-blur-md sm:p-8">
                <h3 className="font-[Poppins] text-2xl font-semibold text-[#0f323f]">
                  Fill out the form
                  <a href={event.register} target="_blank" rel="noopener noreferrer">
                    <SquareArrowUpRight className="ml-2 inline-block text-[#1a6b84]" size={22} />
                  </a>
                </h3>
                <div className="relative mt-6 w-full pt-[150%]">
                  <iframe
                    src={event.register}
                    className="absolute top-0 left-0 h-full w-full rounded-xl border-0"
                    allowFullScreen
                    loading="lazy"
                    title="Registration Form"
                  />
                </div>
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
