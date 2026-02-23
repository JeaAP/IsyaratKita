import { motion } from "framer-motion";
import type { SignLanguage } from "../model/SignModel";
import LetterCard from "./LetterCard";

interface SignGridProps {
  signLanguages: SignLanguage[];
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
  },
};

export default function SignGrid({ signLanguages }: SignGridProps) {
  return (
    <motion.div
      className="grid gap-5
                  grid-cols-2
                  sm:grid-cols-3
                  md:grid-cols-4
                  lg:grid-cols-5
                  xl:grid-cols-6"
      role="grid"
      aria-label="Sign language letters grid"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {signLanguages.map((sign) => (
        <motion.div key={sign.id} variants={itemVariants}>
          <LetterCard signLanguage={sign} />
        </motion.div>
      ))}
    </motion.div>
  );
}