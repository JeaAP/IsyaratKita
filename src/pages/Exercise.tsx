import { useState, useEffect } from "react";
import { Languages } from "../data/languages";
import ButtonLanguage from "../components/ButtonLangeuage";
import LetterCard from "../components/LetterCard";
import type { SignLanguage } from "../model/SignModel";
import { StepBack, StepForward } from "lucide-react";

export default function Exercise() {
  const [activeLang, setActiveLang] = useState(Languages.BISINDO);
  const [text, setText] = useState("");
  const [example] = useState("Nama Saya Jean Arby Putra");

  const [mode, setMode] = useState<"list" | "slideshow">("list");
  const [delay, setDelay] = useState(1000);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    setText(example);
  }, [example]);

  const getSignLanguage = (char: string): SignLanguage => ({
    id: char.toUpperCase(),
    name: char.toUpperCase(),
    imageUrl: `/signs/${activeLang}/${char.toUpperCase()}-${activeLang}.jpg`,
    languages: activeLang,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
    setCurrentIndex(0);
  };

  const letters = Array.from(text).filter((c) => c !== " ");

  useEffect(() => {
    if (mode !== "slideshow" || !isPlaying) return;
    if (!letters.length) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % letters.length);
    }, delay);

    return () => clearInterval(interval);
  }, [mode, letters.length, delay, isPlaying]);

  const next = () => {
    if (!letters.length) return;
    setCurrentIndex((prev) => (prev + 1) % letters.length);
  };

  const prev = () => {
    if (!letters.length) return;
    setCurrentIndex((prev) =>
      prev === 0 ? letters.length - 1 : prev - 1
    );
  };

  return (
    <div className="min-h-screen flex flex-col items-center p-6" id="exercise">
      <h1 className="text-3xl font-bold text-emerald-700 mb-6 text-center">
        Latihan Mengetik Huruf Isyarat dan Praktikkan
      </h1>

      <ButtonLanguage activeLang={activeLang} setActiveLang={setActiveLang} />

      <div className="flex gap-3 my-4">
        <button
          onClick={() => setMode("list")}
          className={`px-4 py-2 rounded-lg ${mode === "list"
            ? "bg-emerald-600 text-white"
            : "bg-gray-200 text-gray-700"
            }`}
        >
          List
        </button>

        <button
          onClick={() => setMode("slideshow")}
          className={`px-4 py-2 rounded-lg ${mode === "slideshow"
            ? "bg-emerald-600 text-white"
            : "bg-gray-200 text-gray-700"
            }`}
        >
          Slideshow
        </button>
      </div>

      {mode === "slideshow" && (
        <div className="mb-6 w-full max-w-md flex flex-col items-center gap-3">

          <div className="flex items-center justify-between w-full text-sm text-gray-600">
            <span>Cepat</span>
            <span className="font-semibold text-emerald-600">
              {(delay / 1000).toFixed(1)} detik
            </span>
            <span>Lambat</span>
          </div>

          <input
            type="range"
            min={300}
            max={3000}
            step={100}
            value={delay}
            onChange={(e) => setDelay(Number(e.target.value))}
            className="w-full h-2 bg-emerald-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
          />
        </div>
      )}

      <div className="mb-6 w-full max-w-xl">
        <label className="block text-gray-700 font-semibold mb-1">
          Contoh:
        </label>
        <input
          type="text"
          value={example}
          disabled
          className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-gray-200 text-gray-700"
        />
      </div>

      <input
        type="text"
        value={text}
        onChange={handleChange}
        placeholder="Ketik kalimat di sini..."
        className="w-full max-w-xl px-4 py-3 mb-8 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
      />

      {mode === "list" && (
        <div className="grid gap-5
                grid-cols-2
                sm:grid-cols-3
                md:grid-cols-4
                lg:grid-cols-5
                xl:grid-cols-6">
          {Array.from(text).map((char, idx) => {
            if (char === " ") return <div key={idx} className="w-8 h-8" />;
            return (
              <LetterCard key={idx} signLanguage={getSignLanguage(char)} />
            );
          })}
        </div>
      )}

      {mode === "slideshow" && letters.length > 0 && (
        <div className="flex flex-col items-center gap-4">

          <LetterCard signLanguage={getSignLanguage(letters[currentIndex])} size="w-80 h-80" />

          <span className="text-gray-500 text-sm">
            {currentIndex + 1} / {letters.length}
          </span>

          <div className="flex items-center gap-3">
            <button
              onClick={prev}
              className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
            >
              <StepBack className="w-6 h-6" />
            </button>

            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="px-6 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700"
            >
              {isPlaying ? "Pause" : "Play"}
            </button>

            <button
              onClick={next}
              className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
            >
              <StepForward className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}