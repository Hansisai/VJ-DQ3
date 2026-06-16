import { motion } from "framer-motion";

function parseDisplayName(title) {
  if (!title) return { name: "", detail: null };
  const match = title.match(/^(.+?)\s*\(([^)]+)\)\s*$/);
  if (match) {
    return { name: match[1].trim(), detail: match[2].trim() };
  }
  return { name: title, detail: null };
}

export function CategoryWinnerGrid({ winners }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {winners.map((winner, index) => {
        const { title, members, category, team, name } = winner;
        const displayTitle = title || team || name || "Winner";
        const { name: parsedName, detail } = parseDisplayName(displayTitle);

        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            whileHover={{ y: -3, scale: 1.01 }}
            className="group rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all duration-300 hover:shadow-md hover:border-[#0f323f]/20"
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="rounded-full bg-[#0f323f]/5 border border-[#0f323f]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0f323f]/80">
                {category || "Award Winner"}
              </span>
            </div>
            <div>
              <h4 className="font-[Poppins] text-base font-bold text-[#0f323f]">
                {parsedName}
              </h4>
              {detail && (
                <p className="mt-1 text-xs font-medium text-[#0f323f]/60">{detail}</p>
              )}
            </div>
            {members && (
              <div className="mt-3.5 border-t border-slate-100 pt-3.5">
                <p className="text-xs font-medium uppercase tracking-wide text-[#0f323f]/40">
                  Team Members
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#0f323f]/70 whitespace-pre-line">
                  {members}
                </p>
              </div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}

export function WinnersLeaderboard({ winners }) {
  const sortedWinners = [...winners].sort((a, b) => (a.position || 99) - (b.position || 99));
  const hasDetails = sortedWinners.some((w) => w.members && w.members.trim().length > 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45 }}
      className="w-full overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm"
    >
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/75 text-xs font-semibold uppercase tracking-wider text-[#0f323f]/50">
              <th className="px-6 py-4 font-[Poppins] w-24">Rank</th>
              <th className="px-6 py-4 font-[Poppins]">Achiever</th>
              {hasDetails && <th className="px-6 py-4 font-[Poppins]">Members / Details</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {sortedWinners.map((winner, index) => {
              const { position, title, members, team, name: winnerName } = winner;
              const displayTitle = title || team || winnerName || `Winner ${position}`;
              const { name: parsedName, detail } = parseDisplayName(displayTitle);

              // Minimalist badge styles
              const rankStyles = {
                1: "bg-amber-50 text-amber-800 border-amber-200/50 font-bold",
                2: "bg-slate-50 text-slate-800 border-slate-200/50 font-bold",
                3: "bg-orange-50/70 text-orange-800 border-orange-200/50 font-bold",
              };
              const badgeClass = rankStyles[position] || "bg-slate-50/30 text-slate-500 border-slate-100";

              return (
                <tr key={index} className="group hover:bg-[#0f323f]/[0.01] transition-colors duration-200">
                  <td className="px-6 py-4.5 whitespace-nowrap">
                    <span className={`inline-flex h-7 w-7 items-center justify-center rounded-full border text-xs leading-none ${badgeClass}`}>
                      {position}
                    </span>
                  </td>
                  <td className="px-6 py-4.5">
                    <div>
                      <p className="font-[Poppins] text-[15px] font-semibold text-[#0f323f]">
                        {parsedName}
                      </p>
                      {detail && (
                        <p className="mt-0.5 text-xs font-medium text-[#0f323f]/60">{detail}</p>
                      )}
                      {/* Mobile view details fallback */}
                      {hasDetails && members && (
                        <p className="mt-1.5 text-xs text-[#0f323f]/65 leading-relaxed whitespace-pre-line sm:hidden">
                          {members}
                        </p>
                      )}
                    </div>
                  </td>
                  {hasDetails && (
                    <td className="px-6 py-4.5 hidden sm:table-cell text-sm text-[#0f323f]/75 whitespace-pre-line leading-relaxed">
                      {members}
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

export default function WinnersSection({ winners, variant }) {
  if (variant === "category" || variant === "category-grid") {
    return <CategoryWinnerGrid winners={winners} />;
  }
  return <WinnersLeaderboard winners={winners} />;
}
