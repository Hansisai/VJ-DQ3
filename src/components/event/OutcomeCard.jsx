import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function OutcomeCard({ outcome, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      whileHover={{ y: -3, scale: 1.01 }}
      className="group rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all duration-300 hover:shadow-md hover:border-[#0f323f]/20"
    >
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#0f323f]/5 text-[#0f323f] border border-[#0f323f]/10 transition-all duration-300 group-hover:bg-[#0f323f] group-hover:text-white">
        <CheckCircle2 size={20} />
      </div>
      <h4 className="font-[Poppins] text-base font-semibold text-[#0f323f] sm:text-lg">
        {outcome.title}
      </h4>
      {outcome.description && (
        <p className="mt-2 text-sm leading-relaxed text-[#0f323f]/70">
          {outcome.description}
        </p>
      )}
    </motion.div>
  );
}
