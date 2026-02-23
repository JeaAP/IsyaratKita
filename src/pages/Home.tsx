import { motion } from "framer-motion";
import { Img } from "react-image";

export default function Home() {
  return (
    <div
      className="flex flex-col md:flex-row items-center justify-between md:min-h-[90vh] px-4 sm:px-8 md:px-16 py-12 md:py-0 gap-6 md:gap-12"
      id="home"
    >
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="md:w-1/2 flex justify-center md:order-2"
      >
        <Img
          src="/images/deaf-awareness.png"
          alt="Ilustrasi huruf isyarat"
          className="w-full max-w-md rounded-xl shadow-lg"
          loader={
            <div className="w-40 h-40 bg-gray-300 animate-pulse rounded" />
          }
          unloader={<p>Gagal memuat gambar</p>}
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="md:w-1/2 md:order-1"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-emerald-700 mb-4 md:mb-6">
          Selamat Datang di IsyaratKita
        </h1>
        <p className="text-gray-700 text-lg md:text-xl mb-3 md:mb-4">
          Di Indonesia, sekitar <span className="font-semibold text-emerald-600">2-3 juta warga</span> memiliki keterbatasan pendengaran.
          Platform ini hadir untuk membantu belajar huruf isyarat dan meningkatkan komunikasi inklusif.
        </p>
        <p className="text-gray-600 text-base md:text-lg">
          Yuk, pelajari huruf isyarat dan bantu membangun lingkungan yang lebih ramah untuk semua.
        </p>
      </motion.div>
    </div>
  );
}