import { motion } from "framer-motion";
import { Archive, BookOpen, Code2, Download, FileText } from "lucide-react";

const typeIcons = {
  archive: Archive,
  pdf: FileText,
  code: Code2,
  notebook: BookOpen,
  file: FileText,
};

export default function ResourceCard({ resource, index = 0, onDownload }) {
  const Icon = typeIcons[resource.type] || FileText;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ y: -3, scale: 1.01 }}
      className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all duration-300 hover:shadow-md hover:border-[#0f323f]/20"
    >
      <div className="relative flex flex-col gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0f323f]/5 text-[#0f323f] border border-[#0f323f]/10 transition-all duration-300 group-hover:bg-[#0f323f] group-hover:text-white">
          <Icon size={22} />
        </div>
        <div>
          <h4 className="font-[Poppins] text-lg font-semibold text-[#0f323f]">
            {resource.title}
          </h4>
          {resource.description && (
            <p className="mt-1 text-sm text-[#0f323f]/65">{resource.description}</p>
          )}
        </div>
        <button
          type="button"
          onClick={() => onDownload(resource.url, resource.title)}
          className="inline-flex items-center gap-2 self-start rounded-xl border border-[#0f323f]/15 bg-[#0f323f]/5 px-4 py-2.5 text-sm font-semibold text-[#0f323f] transition-all duration-300 hover:bg-[#0f323f] hover:text-white hover:border-transparent active:scale-[0.98]"
        >
          <Download size={16} />
          Download
        </button>
      </div>
    </motion.div>
  );
}
