/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Home from "./pages/Home";
import Quiz from "./pages/Quiz";
import Lessons from "./pages/Lessons";
import BodyExplorer from "./pages/BodyExplorer";
import MathLab from "./pages/MathLab";
import Simulations from "./pages/Simulations";
import StoryMode from "./pages/StoryMode";
import ScientistsGallery from "./pages/ScientistsGallery";
import AIAssistant from "./pages/AIAssistant";
import ImageGenerator from "./pages/ImageGenerator";
import {
  Home as HomeIcon,
  Brain,
  BookOpen,
  Activity,
  Calculator,
  PlayCircle,
  Book,
  Users,
  Bot,
  Image as ImageIcon,
  Menu,
  X,
  MoreHorizontal
} from "lucide-react";

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

function AppContent() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const closeMenu = () => setIsMobileMenuOpen(false);

  // Close mobile menu on route change
  useEffect(() => {
    closeMenu();
  }, [location.pathname]);

  const navItems = [
    { to: "/", icon: <HomeIcon className="w-6 h-6" />, label: "الرئيسية" },
    { to: "/explorer", icon: <Activity className="w-6 h-6" />, label: "المجسم 3D" },
    { to: "/quiz", icon: <Brain className="w-6 h-6" />, label: "اختبار" },
    { to: "/math-lab", icon: <Calculator className="w-6 h-6" />, label: "المختبر" },
    { to: "/lessons", icon: <BookOpen className="w-6 h-6" />, label: "الدروس" },
    { to: "/simulations", icon: <PlayCircle className="w-6 h-6" />, label: "المحاكاة" },
    { to: "/story", icon: <Book className="w-6 h-6" />, label: "القصة" },
    { to: "/scientists", icon: <Users className="w-6 h-6" />, label: "العلماء" },
    { to: "/ai-assistant", icon: <Bot className="w-6 h-6" />, label: "الذكاء الاصطناعي" },
    { to: "/image-gen", icon: <ImageIcon className="w-6 h-6" />, label: "الصور" },
  ];

  // Main 4 items for bottom nav
  const bottomNavItems = navItems.slice(0, 4);

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col md:flex-row overflow-hidden"
    >
      {/* Mobile Header */}
      <div className="md:hidden bg-slate-900 text-white p-4 flex justify-between items-center z-50 shadow-md relative">
        <div className="text-xl font-bold text-emerald-400 flex items-center gap-2">
          <Activity className="w-6 h-6" />
          الرياضيات والطب
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors">
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar Navigation (Desktop) & Full Menu (Mobile) */}
      <nav className={`
        fixed md:relative top-[72px] md:top-0 right-0 h-[calc(100vh-72px)] md:h-screen w-full md:w-64 bg-slate-900 text-white p-4 flex flex-col gap-2 shrink-0 overflow-y-auto z-40 transition-transform duration-300 ease-in-out shadow-2xl md:shadow-none
        ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full md:translate-x-0'}
      `}>
        <div className="hidden md:flex text-2xl font-bold text-emerald-400 mb-8 items-center gap-2 mt-4">
          <Activity className="w-8 h-8" />
          الرياضيات والطب
        </div>

        <div className="flex flex-col gap-2 pb-24 md:pb-4">
          {navItems.map((item) => (
            <NavLink 
              key={item.to} 
              to={item.to} 
              icon={item.icon} 
              label={item.label} 
              onClick={closeMenu} 
              isActive={location.pathname === item.to}
            />
          ))}
        </div>
      </nav>

      {/* Overlay for mobile full menu */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 md:hidden backdrop-blur-sm"
          onClick={closeMenu}
        ></div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto bg-slate-50 relative h-[calc(100vh-72px-72px)] md:h-screen pb-24 md:pb-8">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
            <Route path="/quiz" element={<PageWrapper><Quiz /></PageWrapper>} />
            <Route path="/lessons" element={<PageWrapper><Lessons /></PageWrapper>} />
            <Route path="/explorer" element={<PageWrapper><BodyExplorer /></PageWrapper>} />
            <Route path="/math-lab" element={<PageWrapper><MathLab /></PageWrapper>} />
            <Route path="/simulations" element={<PageWrapper><Simulations /></PageWrapper>} />
            <Route path="/story" element={<PageWrapper><StoryMode /></PageWrapper>} />
            <Route path="/scientists" element={<PageWrapper><ScientistsGallery /></PageWrapper>} />
            <Route path="/ai-assistant" element={<PageWrapper><AIAssistant /></PageWrapper>} />
            <Route path="/image-gen" element={<PageWrapper><ImageGenerator /></PageWrapper>} />
          </Routes>
        </AnimatePresence>
      </main>

      {/* Bottom Navigation (Mobile Only) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] z-50 px-6 py-3 flex justify-between items-center safe-area-pb">
        {bottomNavItems.map((item) => {
          const isActive = location.pathname === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${
                isActive ? "text-emerald-600 scale-110" : "text-slate-400 hover:text-slate-600"
              }`}
            >
              {item.icon}
              <span className="text-[10px] font-bold">{item.label}</span>
              {isActive && (
                <motion.div 
                  layoutId="bottomNavIndicator"
                  className="w-1 h-1 bg-emerald-600 rounded-full mt-1 absolute -bottom-1" 
                />
              )}
            </Link>
          );
        })}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${
            isMobileMenuOpen ? "text-emerald-600 scale-110" : "text-slate-400 hover:text-slate-600"
          }`}
        >
          <MoreHorizontal className="w-6 h-6" />
          <span className="text-[10px] font-bold">المزيد</span>
        </button>
      </div>
    </div>
  );
}

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="h-full"
    >
      {children}
    </motion.div>
  );
}

function NavLink({
  to,
  icon,
  label,
  onClick,
  isActive
}: {
  to: string;
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
  isActive?: boolean;
}) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`flex items-center gap-4 px-4 py-4 md:py-3 rounded-xl transition-all ${
        isActive 
          ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 shadow-inner" 
          : "hover:bg-slate-800 text-slate-300 hover:text-white"
      }`}
    >
      <div className={`${isActive ? "scale-110" : ""} transition-transform`}>
        {icon}
      </div>
      <span className="font-medium text-lg md:text-base">{label}</span>
    </Link>
  );
}
