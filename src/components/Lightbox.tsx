import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useRef } from "react";
import type { Achievement } from "../constants/data";
import { useDialog } from "../lib/useDialog";

interface LightboxProps {
  item: Achievement | null;
  onClose: () => void;
}

const Lightbox = ({ item, onClose }: LightboxProps) => {
  const panelRef = useRef<HTMLDivElement>(null);
  useDialog(item !== null, panelRef, onClose);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-body/90 px-gutter py-[68px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-full w-full max-w-3xl overflow-y-auto rounded bg-surface"
          >
            <img src={item.image} alt={`${item.title} certificate`} className="max-h-[65vh] w-full [@media(max-height:500px)]:max-h-[40vh] bg-card object-contain" />
            <div className="border-t p-6">
              <h3 className="font-serif text-subtitle">{item.title}</h3>
              <p className="label mt-2">
                {item.issuer}, {item.date}
              </p>
              <p className="mt-4 max-w-[65ch]">{item.description}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="fixed right-4 top-4 flex h-11 w-11 items-center justify-center rounded-md bg-surface text-body"
          >
            <X size={22} aria-hidden />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Lightbox;
