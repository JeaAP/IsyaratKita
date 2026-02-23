import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { id: "home", label: "Beranda" },
    { id: "learn", label: "Belajar" },
  ];

  const handleClick = (id: string) => {
    setOpen(false);
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 w-full z-50 flex items-center justify-between bg-white transition-shadow duration-300 ${scrolled ? "shadow-lg" : "shadow-none"}`}
    >
      <div className="flex items-center px-6 py-4 justify-between w-full bg-white/50 backdrop-blur-md shadow-lg">
        <Link to="/" className="text-2xl font-bold text-emerald-700">
          IsyaratKita
        </Link>

        <nav className="hidden md:flex items-center space-x-6 text-gray-800">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleClick(link.id)}
              className={`transition-colors duration-200 hover:text-emerald-600`}
            >
              {link.label}
            </button>
          ))}
          <Link
            to="/exercise"
            className="ml-4 px-4 py-2 bg-emerald-600 text-white rounded hover:bg-emerald-500 transition-colors duration-200"
          >
            Latihan
          </Link>
        </nav>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button
            onClick={() => setOpen(!open)}
            className="text-emerald-700 focus:outline-none relative w-6 h-6"
          >
            <span
              className={`block absolute h-0.5 w-6 bg-emerald-700 transform transition duration-300 ease-in-out ${open ? 'rotate-45 top-2.5' : 'top-1'}`}
            ></span>
            <span
              className={`block absolute h-0.5 w-6 bg-emerald-700 transform transition duration-300 ease-in-out ${open ? '-rotate-45 top-2.5' : 'top-3'}`}
            ></span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <motion.div
        initial={{ x: "-100%" }}
        animate={{ x: open ? 0 : "-100%" }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="md:hidden fixed top-0 left-0 w-full h-full backdrop-blur-sm bg-white/30"
      >
        <button
          onClick={() => setOpen(false)}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/70 backdrop-blur-sm hover:bg-white/90 transition"
        >
          <X className="w-6 h-6 text-gray-800" />
        </button>

        <nav className="flex flex-col items-center justify-center h-full space-y-6 text-gray-800">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleClick(link.id)}
              className={`transition-colors duration-200 hover:text-emerald-600`}
            >
              {link.label}
            </button>
          ))}
          <Link
            to="/exercise"
            className="px-4 py-2 bg-emerald-600 text-white rounded hover:bg-emerald-500 transition-colors duration-200"
            onClick={() => setOpen(false)}
          >
            Latihan
          </Link>
        </nav>
      </motion.div>
    </motion.header>
  );
}
