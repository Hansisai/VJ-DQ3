import { motion } from "framer-motion";
import { Github, Linkedin, Twitter } from "lucide-react";

const socialIcons = {
  linkedin: Linkedin,
  twitter: Twitter,
  github: Github,
};

export default function SpeakerCard({ speaker, index = 0 }) {
  const { name, role, organization, image, social = {} } = speaker;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.1 }}
      whileHover={{ y: -3, scale: 1.01 }}
      className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all duration-300 hover:shadow-md hover:border-[#0f323f]/20"
    >
      <div className="flex items-start gap-4">
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-[#0f323f]/5 border border-[#0f323f]/10 text-[#0f323f] flex items-center justify-center">
          {image ? (
            <img
              src={image}
              alt={name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center font-[Poppins] text-2xl font-bold text-[#0f323f]/80">
              {name?.charAt(0) || "?"}
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <h4 className="font-[Poppins] text-lg font-semibold text-[#0f323f]">{name}</h4>
          {role && (
            <p className="mt-0.5 text-sm font-medium text-[#1a6b84]">{role}</p>
          )}
          {organization && (
            <p className="mt-1 text-sm text-[#0f323f]/70">{organization}</p>
          )}

          {Object.keys(social).length > 0 && (
            <div className="mt-3 flex gap-2">
              {Object.entries(social).map(([platform, url]) => {
                const Icon = socialIcons[platform];
                if (!Icon || !url) return null;
                return (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0f323f]/8 text-[#0f323f] transition-colors hover:bg-[#0f323f] hover:text-white"
                    aria-label={`${name} on ${platform}`}
                  >
                    <Icon size={14} />
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
