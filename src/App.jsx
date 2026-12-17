import { BrowserRouter, Routes, Route } from "react-router";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Skills from "./pages/Skills.jsx";
import NotFound from "./pages/NotFound.jsx";
import { profile } from "./data/profile.js";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-800">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <footer className="py-8 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} {profile.name}
        </footer>
      </div>
    </BrowserRouter>
  );
}
