import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
  Link,
} from "react-router-dom";
import Home from "./components/Home";
import AboutUs from "./components/AboutUs";
import Services from "./components/Services";
import Footer from "./components/Footer";
import WhyDigivera from "./components/WhyDigivera";
import { Menu, X, Shield } from "lucide-react"; // Re-added Shield icon
import Industries from "./components/Industries";

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  // Active style: Light blue (cyan) and bold
  const activeLink =
    "text-cyan-500 font-bold border-b-2 border-cyan-500 pb-1 transition-all";
  // Normal style: Dark blue
  const normalLink =
    "text-blue-900 font-bold hover:text-cyan-500 transition-all uppercase tracking-wide";

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-white">
        {/* Navigation */}
        <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 px-6 py-4">
          <div className="max-w-6xl mx-auto flex justify-between items-center">
            {/* Previous Shield Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              {/* The "D" Icon Box */}
              <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center shadow-sm group-hover:shadow-md transition-all">
                <span className="text-white text-xl md:text-2xl font-bold">
                  D
                </span>
              </div>

              {/* Typography Stack */}
              <div className="flex flex-col leading-tight">
                <span className="font-bold text-xl md:text-2xl text-slate-900 tracking-tight">
                  Digivera
                </span>
                <span className="text-[10px] md:text-[12px] font-medium text-slate-500">
                  Healthcare Services LLP
                </span>
              </div>
            </Link>

            {/* Desktop Links with Active State */}
            <div className="hidden md:flex gap-8 text-sm">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive ? activeLink : normalLink
                }
              >
                Home
              </NavLink>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  isActive ? activeLink : normalLink
                }
              >
                About Us
              </NavLink>
              <NavLink
                to="/services"
                className={({ isActive }) =>
                  isActive ? activeLink : normalLink
                }
              >
                Services
              </NavLink>
              <NavLink
                to="/why-digivera"
                className={({ isActive }) =>
                  isActive ? activeLink : normalLink
                }
              >
                Why Digivera
              </NavLink>
              <NavLink
                to="/industries"
                className={({ isActive }) =>
                  isActive ? activeLink : normalLink
                }
              >
                Industries
              </NavLink>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-blue-900"
              onClick={toggleMenu}
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          {/* Mobile Menu Overlay */}
          {isMenuOpen && (
            <div className="absolute top-full left-0 w-full bg-white border-b py-6 px-6 flex flex-col gap-6 md:hidden shadow-xl">
              <NavLink
                to="/"
                onClick={toggleMenu}
                className={({ isActive }) =>
                  isActive
                    ? "text-cyan-500 font-bold"
                    : "text-slate-800 font-bold"
                }
              >
                Home
              </NavLink>
              <NavLink
                to="/about"
                onClick={toggleMenu}
                className={({ isActive }) =>
                  isActive
                    ? "text-cyan-500 font-bold"
                    : "text-slate-800 font-bold"
                }
              >
                About Us
              </NavLink>
              <NavLink
                to="/services"
                onClick={toggleMenu}
                className={({ isActive }) =>
                  isActive
                    ? "text-cyan-500 font-bold"
                    : "text-slate-800 font-bold"
                }
              >
                Services
              </NavLink>
              <NavLink
                to="/why-digivera"
                className={({ isActive }) =>
                  isActive ? activeLink : normalLink
                }
              >
                Why Digivera
              </NavLink>
              <NavLink
                to="/industries"
                className={({ isActive }) =>
                  isActive ? activeLink : normalLink
                }
              >
                Industries
              </NavLink>
            </div>
          )}
        </nav>

        {/* Dynamic Content Area */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/services" element={<Services />} />
            <Route path="/why-digivera" element={<WhyDigivera />} />
            <Route path="/industries" element={<Industries />} />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
