import { motion } from "framer-motion";
import { Languages, languagesData } from "../data/languages";

interface Props {
  activeLang: string;
  setActiveLang: (code: Languages) => void;
}

export default function ButtonLanguage({ activeLang, setActiveLang }: Props) {
  return (
    <motion.div className="flex justify-center gap-8 mb-12 flex-wrap">
      {languagesData.map((lang) => {
        const isActive = lang.code === activeLang;
        return (
          <motion.div
            key={lang.code}
            className="flex flex-col items-center"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.p
              className="mb-3 text-lg font-semibold text-gray-700"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              {lang.label}
            </motion.p>
            <motion.button
              className={`px-6 py-3 rounded-lg font-medium shadow-md transition-all duration-300
                ${isActive
                  ? "bg-emerald-400 text-white shadow-2xl"
                  : "bg-emerald-500 text-white hover:bg-emerald-600 hover:shadow-xl"
                }`}
              onClick={() => setActiveLang(lang.code)}
              aria-label={`Pilih bahasa ${lang.label}`}
              data-language={lang.code}
            >
              {lang.code}
            </motion.button>
          </motion.div>
        );
      })}
    </motion.div>
  );
}