import { Routes, Route } from "react-router-dom";
import Navbar from "./components/layouts/Navbar";
import Home from "./pages/Home";
import Study from "./pages/Study";
import Exercise from "./pages/Exercise";

function MainPage() {
  return (
    <>
      <Home />
      <Study />
    </>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <div className="container mx-auto p-4 mt-20">
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/exercise" element={<Exercise />} />
        </Routes>
      </div>
    </>
  );
}