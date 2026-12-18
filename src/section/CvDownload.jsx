import { useEffect, useId, useRef, useState } from "react";
import PropTypes from "prop-types";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownToLine, ChevronDown } from "lucide-react";

const cvFiles = [
  { lang: "EN", label: "English", file: "CV-FaisaAditya-EN.pdf" },
  { lang: "ID", label: "Bahasa Indonesia", file: "CV-FaisaAditya-ID.pdf" },
];

const CvDownload = ({ label = "Download CV", className = "" }) => {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return undefined;
    const onPointer = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative inline-block">
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex items-center gap-1.5 rounded-full bg-raised px-4 py-2 text-sm font-medium text-ink transition hover:bg-[#3a3a3a] active:scale-[0.98] ${className}`}
      >
        <ArrowDownToLine className="h-4 w-4" /> {label}
        <ChevronDown
          className={`h-3.5 w-3.5 text-muted transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            id={menuId}
            role="menu"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 z-30 mt-2 min-w-[12rem] overflow-hidden rounded-xl bg-raised p-1 shadow-lg ring-1 ring-white/10"
          >
            {cvFiles.map((cv) => (
              <li key={cv.lang} role="none">
                <a
                  role="menuitem"
                  href={`/projects/${cv.file}`}
                  download={cv.file}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between gap-4 rounded-lg px-3 py-2 text-sm text-ink transition hover:bg-white/10 focus:bg-white/10 focus:outline-none"
                >
                  {cv.label}
                  <span className="text-xs text-muted">{cv.lang}</span>
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};

CvDownload.propTypes = {
  label: PropTypes.string,
  className: PropTypes.string,
};

export default CvDownload;
