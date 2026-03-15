import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import EinsteinGuide from "../components/EinsteinGuide";
import { Brain, BookOpen, Activity, Sparkles, Star, Calculator, Users, FlaskConical, Map } from "lucide-react";

export default function Home() {
  const navigate = useNavigate();
  const [welcomeMessage, setWelcomeMessage] = useState(
    "مرحبًا! أنا آينشتاين، ماذا تريد أن تفعل اليوم؟",
  );
  const [isNavigating, setIsNavigating] = useState(false);

  const handleAction = (action: string, path: string, message: string) => {
    if (isNavigating) return;
    setIsNavigating(true);
    setWelcomeMessage(message);
    setTimeout(() => {
      navigate(path);
    }, 2500);
  };

  return (
    <div className="h-full flex flex-col items-center justify-center relative overflow-hidden min-h-[calc(100vh-4rem)]">
      {/* Background Particles */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            opacity: [0.5, 0.8, 0.5]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan-400 rounded-full mix-blend-multiply filter blur-[100px]"
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.5, 1],
            rotate: [0, -90, 0],
            opacity: [0.5, 0.8, 0.5]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/3 right-1/4 w-64 h-64 bg-emerald-400 rounded-full mix-blend-multiply filter blur-[100px]"
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1],
            y: [0, -50, 0],
            opacity: [0.5, 0.8, 0.5]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-1/4 left-1/2 w-64 h-64 bg-blue-400 rounded-full mix-blend-multiply filter blur-[100px]"
        />
      </div>

      {/* Floating Stars */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ 
              opacity: [0, 1, 0], 
              scale: [0, 1, 0],
              y: [0, -100]
            }}
            transition={{ 
              duration: Math.random() * 3 + 2, 
              repeat: Infinity, 
              delay: Math.random() * 5,
              ease: "easeOut"
            }}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          >
            <Star className="w-4 h-4 text-amber-300 fill-amber-300 opacity-50" />
          </motion.div>
        ))}
      </div>

      <div className="z-10 flex flex-col items-center gap-12 w-full max-w-6xl px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
        >
          <EinsteinGuide message={welcomeMessage} />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 w-full">
          <ActionCard
            title="أنا أشعر بالملل"
            subtitle="اختبر معلوماتك"
            icon={<Brain className="w-10 h-10 md:w-12 md:h-12 text-blue-500" />}
            onClick={() =>
              handleAction(
                "quiz",
                "/quiz",
                "رائع! دعنا نختبر معلوماتك ببعض الأسئلة الممتعة.",
              )
            }
            color="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200 hover:border-blue-400"
            delay={0.4}
            disabled={isNavigating}
          />
          <ActionCard
            title="أريد أن أتعلم"
            subtitle="دروس تفاعلية"
            icon={<BookOpen className="w-10 h-10 md:w-12 md:h-12 text-emerald-500" />}
            onClick={() =>
              handleAction(
                "lessons",
                "/lessons",
                "ممتاز! لنكتشف كيف تساعد الرياضيات الأطباء.",
              )
            }
            color="bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200 hover:border-emerald-400"
            delay={0.5}
            disabled={isNavigating}
          />
          <ActionCard
            title="استكشف جسم الإنسان"
            subtitle="مجسم ثلاثي الأبعاد"
            icon={<Activity className="w-10 h-10 md:w-12 md:h-12 text-cyan-500" />}
            onClick={() =>
              handleAction(
                "explorer",
                "/explorer",
                "جسم الإنسان مليء بالأنماط الرياضية المدهشة.",
              )
            }
            color="bg-gradient-to-br from-cyan-50 to-sky-50 border-cyan-200 hover:border-cyan-400"
            delay={0.6}
            disabled={isNavigating}
          />
          <ActionCard
            title="مختبر الرياضيات"
            subtitle="حاسبات طبية"
            icon={<Calculator className="w-10 h-10 md:w-12 md:h-12 text-purple-500" />}
            onClick={() =>
              handleAction(
                "math-lab",
                "/math-lab",
                "هيا بنا نستخدم الرياضيات لحل المشكلات الطبية!",
              )
            }
            color="bg-gradient-to-br from-purple-50 to-fuchsia-50 border-purple-200 hover:border-purple-400"
            delay={0.7}
            disabled={isNavigating}
          />
        </div>

        {/* Quick Shortcuts Section - Great for Mobile */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="w-full mt-4 md:mt-8"
        >
          <div className="flex items-center gap-2 mb-4 px-2">
            <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
            <h3 className="text-lg md:text-xl font-bold text-slate-700">وصول سريع</h3>
          </div>
          <div className="grid grid-cols-3 gap-3 md:gap-4">
            <ShortcutButton 
              icon={<Users className="w-6 h-6 text-rose-500" />}
              label="العلماء"
              onClick={() => handleAction("scientists", "/scientists", "لنتعرف على العلماء الذين غيروا العالم!")}
              disabled={isNavigating}
              color="bg-rose-50 border-rose-100 hover:border-rose-300"
            />
            <ShortcutButton 
              icon={<FlaskConical className="w-6 h-6 text-amber-500" />}
              label="المحاكاة"
              onClick={() => handleAction("simulations", "/simulations", "لنجرب بعض المحاكاة التفاعلية!")}
              disabled={isNavigating}
              color="bg-amber-50 border-amber-100 hover:border-amber-300"
            />
            <ShortcutButton 
              icon={<Map className="w-6 h-6 text-indigo-500" />}
              label="القصص"
              onClick={() => handleAction("story", "/story", "هيا بنا في مغامرة طبية رياضية!")}
              disabled={isNavigating}
              color="bg-indigo-50 border-indigo-100 hover:border-indigo-300"
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function ActionCard({
  title,
  subtitle,
  icon,
  onClick,
  color,
  delay,
  disabled
}: {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  onClick: () => void;
  color: string;
  delay: number;
  disabled: boolean;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", bounce: 0.4, delay }}
      whileHover={{ scale: disabled ? 1 : 1.05, y: disabled ? 0 : -10 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      onClick={onClick}
      disabled={disabled}
      className={`relative overflow-hidden flex flex-col items-center justify-center p-8 rounded-[2.5rem] border-2 transition-all shadow-sm hover:shadow-2xl group ${color} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      <div className="absolute inset-0 bg-white/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm"></div>
      
      <motion.div 
        className="absolute -top-10 -right-10 w-32 h-32 bg-white/40 rounded-full blur-2xl mix-blend-overlay"
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      <div className="mb-4 md:mb-6 bg-white/80 backdrop-blur-md p-4 md:p-5 rounded-[1.5rem] shadow-md group-hover:shadow-lg transition-shadow relative z-10 border border-white/50">
        <motion.div
          whileHover={{ rotate: [0, -10, 10, -10, 0] }}
          transition={{ duration: 0.5 }}
        >
          {icon}
        </motion.div>
      </div>
      <h3 className="text-xl md:text-2xl font-bold text-slate-800 relative z-10 mb-2">{title}</h3>
      <p className="text-sm md:text-base text-slate-600 font-medium relative z-10 flex items-center gap-1 bg-white/50 px-3 py-1 md:px-4 md:py-1.5 rounded-full border border-white/30 shadow-sm">
        <Sparkles className="w-3 h-3 md:w-4 md:h-4 text-amber-500" />
        {subtitle}
      </p>
    </motion.button>
  );
}

function ShortcutButton({
  icon,
  label,
  onClick,
  disabled,
  color
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  disabled: boolean;
  color: string;
}) {
  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.05, y: disabled ? 0 : -5 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      onClick={onClick}
      disabled={disabled}
      className={`flex flex-col items-center justify-center p-3 md:p-4 rounded-2xl border-2 transition-all shadow-sm hover:shadow-md ${color} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      <div className="bg-white p-2 md:p-3 rounded-xl shadow-sm mb-2">
        {icon}
      </div>
      <span className="text-sm md:text-base font-bold text-slate-700">{label}</span>
    </motion.button>
  );
}
