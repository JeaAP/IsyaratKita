import { useState } from "react";
import SignGrid from "../components/SignGrid";
import { motion } from "framer-motion";
import ButtonLanguage from "../components/ButtonLangeuage";
import { Languages } from "../data/languages";
import { bisindoData } from "../data/bisindoData";
import { sibiData } from "../data/sibiData";

export default function Study() {
  const [activeLang, setActiveLang] = useState(Languages.BISINDO);
  const filteredSigns = activeLang === Languages.BISINDO ? bisindoData : sibiData;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen py-10 px-4 sm:px-6 lg:px-12"
      id="learn">
      <motion.h1
        className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Belajar Huruf Isyarat
      </motion.h1>

      <ButtonLanguage activeLang={activeLang} setActiveLang={setActiveLang} />
      <SignGrid signLanguages={filteredSigns} />
    </motion.div>
  );
}