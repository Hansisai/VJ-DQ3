import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

export default function GallerySection({ pics, eventName }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [loadedImages, setLoadedImages] = useState(new Set());

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const goNext = useCallback(() => {
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev + 1) % pics.length);
    }
  }, [lightboxIndex, pics.length]);

  const goPrev = useCallback(() => {
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev - 1 + pics.length) % pics.length);
    }
  }, [lightboxIndex, pics.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKey = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [lightboxIndex, goNext, goPrev]);

  if (!pics?.length) return null;

  const getGridLayout = (total) => {
    if (total === 1) {
      return {
        grid: "grid-cols-1 gap-4",
        item: () => "w-full h-[250px] sm:h-[400px] md:h-[480px]",
      };
    }
    if (total === 2) {
      return {
        grid: "grid-cols-1 sm:grid-cols-2 gap-4",
        item: () => "w-full h-[180px] sm:h-[260px] md:h-[300px]",
      };
    }
    if (total === 3) {
      return {
        grid: "grid-cols-2 md:grid-cols-3 gap-4",
        item: (index) =>
          index === 0
            ? "col-span-2 md:col-span-2 md:row-span-2 h-[200px] sm:h-[416px]"
            : "col-span-1 h-[92px] sm:h-[200px]",
      };
    }
    if (total === 4) {
      return {
        grid: "grid-cols-2 md:grid-cols-3 gap-4",
        item: (index) => {
          if (index === 0) return "col-span-2 md:col-span-2 md:row-span-2 h-[200px] sm:h-[416px]";
          if (index === 1) return "col-span-1 h-[92px] sm:h-[200px]";
          if (index === 2) return "col-span-1 h-[92px] sm:h-[200px]";
          return "col-span-2 md:col-span-3 h-[120px] sm:h-[220px]";
        },
      };
    }
    // 5 or more images: standard grid with first image featured
    return {
      grid: "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4",
      item: (index) =>
        index === 0
          ? "col-span-2 md:row-span-2 h-[200px] sm:h-[416px]"
          : "col-span-1 h-[92px] sm:h-[200px]",
    };
  };

  const layout = getGridLayout(pics.length);

  return (
    <section id="gallery" className="scroll-mt-28">
      <div className="mb-8">
        <h2 className="font-[Poppins] text-2xl font-bold text-[#0f323f] sm:text-3xl">
          Gallery
        </h2>
        <p className="mt-2 text-[#0f323f]/65">
          Moments captured from the event — click to view full size.
        </p>
      </div>

      <div className={`grid ${layout.grid}`}>
        {pics.map((pic, index) => (
          <motion.button
            key={index}
            type="button"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            onClick={() => openLightbox(index)}
            className={`group relative overflow-hidden rounded-2xl bg-[#0f323f]/10 ${layout.item(index)}`}
          >
            {!loadedImages.has(index) && (
              <div className="absolute inset-0 animate-pulse bg-[#0f323f]/10" />
            )}
            <img
              src={pic}
              alt={`${eventName} - ${index + 1}`}
              loading="lazy"
              onLoad={() => setLoadedImages((prev) => new Set(prev).add(index))}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              draggable={false}
            />
            <div className="absolute inset-0 bg-[#0f323f]/0 transition-colors group-hover:bg-[#0f323f]/20" />
            <div className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#0f323f] opacity-0 shadow-md transition-opacity group-hover:opacity-100">
              <ZoomIn size={16} />
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm"
            onClick={closeLightbox}
          >
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              aria-label="Close gallery"
            >
              <X size={20} />
            </button>

            {pics.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); goPrev(); }}
                  className="absolute left-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                  aria-label="Previous image"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); goNext(); }}
                  className="absolute right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                  aria-label="Next image"
                >
                  <ChevronRight size={24} />
                </button>
              </>
            )}

            <motion.img
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.25 }}
              src={pics[lightboxIndex]}
              alt={`${eventName} - ${lightboxIndex + 1}`}
              className="max-h-[85vh] max-w-[90vw] rounded-2xl object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
              draggable={false}
            />

            <p className="absolute bottom-6 text-sm text-white/70">
              {lightboxIndex + 1} / {pics.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
