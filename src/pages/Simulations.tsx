import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  PlayCircle,
  Activity,
  ShieldAlert,
  PauseCircle,
  RotateCcw,
  Sparkles,
  Zap,
  TrendingUp
} from "lucide-react";

export default function Simulations() {
  const [activeSim, setActiveSim] = useState<"epidemic" | "radiation">(
    "epidemic",
  );

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 relative min-h-[calc(100vh-6rem)]">
      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-[-1]">
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-rose-100/50 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-blue-100/50 rounded-full blur-3xl"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 md:mb-10 flex items-center gap-4 md:gap-6 bg-white/50 backdrop-blur-md p-4 md:p-6 rounded-3xl border border-white/20 shadow-xl"
      >
        <div className="relative">
          <div className="absolute inset-0 bg-rose-400 blur-xl opacity-50 rounded-full animate-pulse"></div>
          <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-rose-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg relative z-10 transform -rotate-3 hover:rotate-0 transition-transform">
            <PlayCircle className="w-8 h-8 md:w-10 md:h-10 text-white" />
          </div>
        </div>
        <div>
          <h1 className="text-2xl md:text-4xl font-extrabold text-slate-800 tracking-tight flex items-center gap-2 md:gap-3">
            المحاكاة التفاعلية
            <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-amber-400" />
          </h1>
          <p className="text-slate-600 mt-1 md:mt-2 text-sm md:text-lg font-medium">
            جرب بنفسك كيف تؤثر المتغيرات الرياضية على النتائج الطبية
          </p>
        </div>
      </motion.div>

      <div className="flex flex-col sm:flex-row gap-3 md:gap-4 mb-6 md:mb-8">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setActiveSim("epidemic")}
          className={`px-6 py-3 md:px-8 md:py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-3 text-base md:text-lg ${
            activeSim === "epidemic"
              ? "bg-gradient-to-r from-rose-500 to-orange-500 text-white shadow-lg shadow-rose-500/30"
              : "bg-white text-slate-600 hover:bg-slate-50 border-2 border-slate-100 hover:border-rose-200"
          }`}
        >
          <ShieldAlert className="w-5 h-5 md:w-6 md:h-6" />
          انتشار الوباء (SIR Model)
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setActiveSim("radiation")}
          className={`px-6 py-3 md:px-8 md:py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-3 text-base md:text-lg ${
            activeSim === "radiation"
              ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/30"
              : "bg-white text-slate-600 hover:bg-slate-50 border-2 border-slate-100 hover:border-blue-200"
          }`}
        >
          <Activity className="w-5 h-5 md:w-6 md:h-6" />
          العلاج الإشعاعي
        </motion.button>
      </div>

      <motion.div 
        layout
        className="bg-white rounded-[2rem] md:rounded-[3rem] shadow-2xl border border-slate-100 p-6 md:p-12 min-h-[500px] md:min-h-[600px] relative overflow-hidden"
      >
        <AnimatePresence mode="wait">
          {activeSim === "epidemic" ? (
            <motion.div
              key="epidemic"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              <EpidemicSimulation />
            </motion.div>
          ) : (
            <motion.div
              key="radiation"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <RadiationSimulation />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

function EpidemicSimulation() {
  const [infectionRate, setInfectionRate] = useState(0.3);
  const [recoveryRate, setRecoveryRate] = useState(0.1);
  const [isRunning, setIsRunning] = useState(false);
  const [day, setDay] = useState(0);

  const [data, setData] = useState<{ s: number; i: number; r: number }[]>([
    { s: 990, i: 10, r: 0 },
  ]);
  const totalPop = 1000;

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning && day < 100) {
      interval = setInterval(() => {
        setDay((d) => d + 1);
        setData((prev) => {
          const last = prev[prev.length - 1];
          const newI =
            last.i +
            (infectionRate * last.s * last.i) / totalPop -
            recoveryRate * last.i;
          const newR = last.r + recoveryRate * last.i;
          const newS = totalPop - newI - newR;
          return [
            ...prev,
            {
              s: Math.max(0, newS),
              i: Math.max(0, newI),
              r: Math.max(0, newR),
            },
          ];
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isRunning, day, infectionRate, recoveryRate]);

  const reset = () => {
    setIsRunning(false);
    setDay(0);
    setData([{ s: 990, i: 10, r: 0 }]);
  };

  const currentData = data[data.length - 1];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
      <div className="lg:col-span-1 space-y-6 md:space-y-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 flex items-center gap-3 mb-2 md:mb-3">
            <TrendingUp className="w-6 h-6 md:w-8 md:h-8 text-rose-500" />
            نموذج SIR
          </h2>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            يستخدم هذا النموذج للتنبؤ بكيفية انتشار مرض معدي عبر مجموعة سكانية
            بمرور الوقت.
          </p>
        </div>

        <div className="space-y-5 md:space-y-6 bg-slate-50 p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] border border-slate-100 shadow-inner">
          <div>
            <label className="flex justify-between text-sm md:text-base font-bold text-slate-700 mb-3 md:mb-4">
              <span>معدل العدوى (β)</span>
              <span className="text-rose-600 bg-rose-100 px-2 py-0.5 md:px-3 md:py-1 rounded-full">{infectionRate.toFixed(2)}</span>
            </label>
            <input
              type="range"
              min="0.1"
              max="1.0"
              step="0.05"
              value={infectionRate}
              onChange={(e) => setInfectionRate(Number(e.target.value))}
              disabled={isRunning}
              className="w-full accent-rose-500 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>
          <div>
            <label className="flex justify-between text-sm md:text-base font-bold text-slate-700 mb-3 md:mb-4">
              <span>معدل التعافي (γ)</span>
              <span className="text-emerald-600 bg-emerald-100 px-2 py-0.5 md:px-3 md:py-1 rounded-full">
                {recoveryRate.toFixed(2)}
              </span>
            </label>
            <input
              type="range"
              min="0.05"
              max="0.5"
              step="0.05"
              value={recoveryRate}
              onChange={(e) => setRecoveryRate(Number(e.target.value))}
              disabled={isRunning}
              className="w-full accent-emerald-500 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>
        </div>

        <div className="flex gap-3 md:gap-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setIsRunning(!isRunning)}
            className={`flex-1 py-3 md:py-4 rounded-2xl font-bold text-white flex items-center justify-center gap-2 md:gap-3 text-base md:text-lg shadow-lg ${isRunning ? "bg-gradient-to-r from-amber-500 to-orange-500 shadow-amber-500/30" : "bg-gradient-to-r from-emerald-500 to-teal-500 shadow-emerald-500/30"}`}
          >
            {isRunning ? (
              <>
                <PauseCircle className="w-5 h-5 md:w-6 md:h-6" /> إيقاف مؤقت
              </>
            ) : (
              <>
                <PlayCircle className="w-5 h-5 md:w-6 md:h-6" /> تشغيل المحاكاة
              </>
            )}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, rotate: -180 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
            onClick={reset}
            className="p-3 md:p-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors shadow-sm"
          >
            <RotateCcw className="w-6 h-6 md:w-7 md:h-7" />
          </motion.button>
        </div>
      </div>

      <div className="lg:col-span-2 bg-slate-900 rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-8 relative overflow-hidden flex flex-col shadow-2xl border border-slate-800 min-h-[400px]">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4 text-white mb-6 md:mb-8">
          <motion.div 
            animate={{ scale: isRunning ? [1, 1.05, 1] : 1 }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-center bg-slate-800/50 p-3 md:p-4 rounded-2xl border border-slate-700/50 backdrop-blur-sm relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-blue-500/10 animate-pulse"></div>
            <div className="text-blue-400 font-black text-2xl md:text-3xl mb-1 relative z-10">
              {Math.round(currentData.s)}
            </div>
            <div className="text-[10px] md:text-xs text-slate-400 font-bold tracking-wider relative z-10">معرضون (S)</div>
          </motion.div>
          <motion.div 
            animate={{ scale: isRunning ? [1, 1.05, 1] : 1 }}
            transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
            className="text-center bg-slate-800/50 p-3 md:p-4 rounded-2xl border border-slate-700/50 backdrop-blur-sm relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-rose-500/10 animate-pulse"></div>
            <div className="text-rose-400 font-black text-2xl md:text-3xl mb-1 relative z-10">
              {Math.round(currentData.i)}
            </div>
            <div className="text-[10px] md:text-xs text-slate-400 font-bold tracking-wider relative z-10">مصابون (I)</div>
          </motion.div>
          <motion.div 
            animate={{ scale: isRunning ? [1, 1.05, 1] : 1 }}
            transition={{ repeat: Infinity, duration: 2, delay: 1 }}
            className="text-center bg-slate-800/50 p-3 md:p-4 rounded-2xl border border-slate-700/50 backdrop-blur-sm relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-emerald-500/10 animate-pulse"></div>
            <div className="text-emerald-400 font-black text-2xl md:text-3xl mb-1 relative z-10">
              {Math.round(currentData.r)}
            </div>
            <div className="text-[10px] md:text-xs text-slate-400 font-bold tracking-wider relative z-10">متعافون (R)</div>
          </motion.div>
          <div className="text-center bg-indigo-900/30 p-3 md:p-4 rounded-2xl border border-indigo-500/30 backdrop-blur-sm relative overflow-hidden">
            <div className="absolute inset-0 bg-indigo-500/10 animate-pulse"></div>
            <div className="text-white font-black text-2xl md:text-3xl mb-1 relative z-10">{day}</div>
            <div className="text-[10px] md:text-xs text-indigo-300 font-bold tracking-wider relative z-10">اليوم</div>
          </div>
        </div>

        <div className="flex-1 relative mt-2 md:mt-4 border-b-2 border-l-2 border-slate-700/50 rounded-bl-lg min-h-[200px]">
          {/* Simple SVG Graph */}
          <svg
            className="absolute inset-0 w-full h-full drop-shadow-lg"
            preserveAspectRatio="none"
            viewBox="0 0 100 100"
          >
            <motion.polyline
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              fill="none"
              stroke="#60a5fa"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={data
                .map(
                  (d, i) =>
                    `${(i / 100) * 100},${100 - (d.s / totalPop) * 100}`,
                )
                .join(" ")}
            />
            <motion.polyline
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              fill="none"
              stroke="#fb7185"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={data
                .map(
                  (d, i) =>
                    `${(i / 100) * 100},${100 - (d.i / totalPop) * 100}`,
                )
                .join(" ")}
            />
            <motion.polyline
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              fill="none"
              stroke="#34d399"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={data
                .map(
                  (d, i) =>
                    `${(i / 100) * 100},${100 - (d.r / totalPop) * 100}`,
                )
                .join(" ")}
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

function RadiationSimulation() {
  const [angle, setAngle] = useState(0);
  const [intensity, setIntensity] = useState(50);
  const tumorPos = { x: 50, y: 50 }; // center

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
      <div className="lg:col-span-1 space-y-6 md:space-y-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 flex items-center gap-3 mb-2 md:mb-3">
            <Zap className="w-6 h-6 md:w-8 md:h-8 text-blue-500" />
            العلاج الإشعاعي الموجه
          </h2>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            استخدم الهندسة الفراغية لتوجيه حزمة الإشعاع نحو الورم مع تقليل الضرر
            للأنسجة السليمة.
          </p>
        </div>

        <div className="space-y-5 md:space-y-6 bg-slate-50 p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] border border-slate-100 shadow-inner">
          <div>
            <label className="flex justify-between text-sm md:text-base font-bold text-slate-700 mb-3 md:mb-4">
              <span>زاوية الإشعاع (درجة)</span>
              <span className="text-blue-600 bg-blue-100 px-2 py-0.5 md:px-3 md:py-1 rounded-full">{angle}°</span>
            </label>
            <input
              type="range"
              min="0"
              max="360"
              value={angle}
              onChange={(e) => setAngle(Number(e.target.value))}
              className="w-full accent-blue-500 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>
          <div>
            <label className="flex justify-between text-sm md:text-base font-bold text-slate-700 mb-3 md:mb-4">
              <span>شدة الإشعاع (%)</span>
              <span className="text-purple-600 bg-purple-100 px-2 py-0.5 md:px-3 md:py-1 rounded-full">{intensity}%</span>
            </label>
            <input
              type="range"
              min="10"
              max="100"
              value={intensity}
              onChange={(e) => setIntensity(Number(e.target.value))}
              className="w-full accent-purple-500 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>
        </div>
      </div>

      <div className="lg:col-span-2 bg-slate-900 rounded-[2rem] md:rounded-[2.5rem] p-4 md:p-8 relative flex items-center justify-center overflow-hidden min-h-[400px] md:min-h-[500px] shadow-2xl border border-slate-800">
        {/* Background Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:40px_40px]"></div>

        {/* Patient Body Outline */}
        <div className="w-64 h-64 md:w-80 md:h-80 border-4 border-slate-700/50 rounded-full relative flex items-center justify-center backdrop-blur-sm">
          {/* Healthy Tissue */}
          <div className="absolute inset-4 bg-slate-800/80 rounded-full shadow-inner overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]"></div>
          </div>

          {/* Tumor */}
          <motion.div 
            animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            className="w-12 h-12 md:w-16 md:h-16 bg-rose-500 rounded-full z-10 shadow-[0_0_30px_rgba(244,63,94,0.6)] border-2 border-rose-400 relative flex items-center justify-center"
          >
            <div className="absolute inset-1 bg-rose-600 rounded-full blur-[2px]"></div>
            <div className="w-4 h-4 md:w-6 md:h-6 bg-rose-300/50 rounded-full blur-[4px]"></div>
          </motion.div>

          {/* Radiation Beam */}
          <motion.div
            className="absolute top-1/2 left-1/2 w-[200%] h-6 md:h-8 -translate-y-1/2 origin-left z-20 pointer-events-none mix-blend-screen"
            style={{ rotate: `${angle}deg` }}
          >
            <div
              className="w-full h-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent relative"
              style={{
                opacity: intensity / 100,
                filter: `blur(${12 - intensity / 10}px)`,
              }}
            >
              <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.8)_50%,transparent_100%)] animate-[pulse_0.5s_ease-in-out_Infinity]"></div>
            </div>
          </motion.div>

          {/* Emitter */}
          <motion.div
            className="absolute top-1/2 left-1/2 w-6 h-6 md:w-8 md:h-8 -translate-y-1/2 -translate-x-1/2 origin-center z-30"
            style={{ rotate: `${angle}deg` }}
          >
            <div className="w-10 h-10 md:w-14 md:h-14 bg-gradient-to-br from-slate-200 to-slate-400 rounded-xl absolute -right-32 md:-right-44 flex items-center justify-center shadow-[0_0_20px_rgba(34,211,238,0.3)] border border-slate-300">
              <div className="w-6 h-6 md:w-8 md:h-8 bg-cyan-400 rounded-full animate-ping opacity-75"></div>
              <div className="w-3 h-3 md:w-4 md:h-4 bg-white rounded-full absolute shadow-[0_0_10px_rgba(255,255,255,1)]"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
