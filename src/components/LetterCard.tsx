import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import type { SignLanguage } from "../model/SignModel";
import Image from "./Image";

interface LetterCardProps {
  signLanguage: SignLanguage;
  size?: string;
}

export default function LetterCard({ signLanguage, size = "w-40", }: LetterCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <motion.div
        className={`flex flex-col items-center gap-3 p-4 bg-white rounded-lg shadow-md hover:shadow-xl cursor-pointer ${size}`}
        whileHover={{ scale: 1.05, y: -4 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => setIsModalOpen(true)}
      >
        <div className="w-full aspect-square rounded-lg flex items-center justify-center overflow-hidden relative">
          <Image src={signLanguage.imageUrl} alt={signLanguage.name} />
        </div>

        <span className="text-2xl font-bold text-emerald-700 tracking-wide">
          {signLanguage.name}
        </span>
      </motion.div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              className="relative bg-white rounded-3xl overflow-hidden shadow-2xl w-full max-w-2xl"
              initial={{ scale: 0.85, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 40 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white shadow-md transition"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>

              <div className="w-full aspect-square bg-linear-to-br from-emerald-50 to-teal-100">
                <Image src={signLanguage.imageUrl} alt={signLanguage.name} />
              </div>

              <div className="px-6 py-5 flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-widest font-medium">
                    Huruf Isyarat
                  </p>
                  <p className="text-4xl font-bold text-emerald-700 mt-0.5">
                    {signLanguage.name}
                  </p>
                </div>

                <div className="w-14 h-14 rounded-2xl bg-emerald-100 flex items-center justify-center">
                  <span className="text-2xl font-black text-emerald-600">
                    {signLanguage.name}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}