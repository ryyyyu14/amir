import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, Search, Loader2, Sparkles, Award, BookOpen, ArrowRight } from "lucide-react";
import { searchScientistInfo } from "../services/geminiService";
import ReactMarkdown from "react-markdown";

const scientistsList = [
  { 
    name: "ابن سينا", 
    role: "طبيب وفيلسوف وعالم رياضيات",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Avicenna_Persian_Physician.jpg/400px-Avicenna_Persian_Physician.jpg",
    color: "from-amber-400 to-orange-500"
  },
  { 
    name: "الخوارزمي", 
    role: "عالم رياضيات وفلك",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Al-Khwarizmi_portrait.jpg/400px-Al-Khwarizmi_portrait.jpg",
    color: "from-blue-400 to-indigo-500"
  },
  { 
    name: "أبو بكر الرازي", 
    role: "طبيب وكيميائي",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Rhazes_in_his_laboratory.jpg/400px-Rhazes_in_his_laboratory.jpg",
    color: "from-emerald-400 to-teal-500"
  },
  {
    name: "فلورانس نايتنجيل",
    role: "مؤسسة التمريض الحديث ورائدة في الإحصاء الطبي",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Florence_Nightingale.jpg/400px-Florence_Nightingale.jpg",
    color: "from-rose-400 to-pink-500"
  },
  { 
    name: "جون سنو", 
    role: "طبيب ورائد في علم الأوبئة",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/John_Snow.jpg/400px-John_Snow.jpg",
    color: "from-cyan-400 to-blue-500"
  },
];

export default function ScientistsGallery() {
  const [selectedScientist, setSelectedScientist] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const detailsRef = useRef<HTMLDivElement>(null);

  const handleSelect = async (name: string) => {
    setSelectedScientist(name);
    setIsLoading(true);
    setInfo(null);

    // Scroll to details on mobile
    if (window.innerWidth < 1024 && detailsRef.current) {
      setTimeout(() => {
        detailsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }

    const result = await searchScientistInfo(name);
    setInfo(result);
    setIsLoading(false);
  };

  const selectedData = scientistsList.find(s => s.name === selectedScientist);

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 relative min-h-[calc(100vh-6rem)]">
      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-[-1]">
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-amber-100/50 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-orange-100/50 rounded-full blur-3xl"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10 flex items-center gap-6 bg-white/50 backdrop-blur-md p-6 rounded-3xl border border-white/20 shadow-xl"
      >
        <div className="relative">
          <div className="absolute inset-0 bg-amber-400 blur-xl opacity-50 rounded-full animate-pulse"></div>
          <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg relative z-10 transform -rotate-3 hover:rotate-0 transition-transform">
            <Users className="w-8 h-8 md:w-10 md:h-10 text-white" />
          </div>
        </div>
        <div>
          <h1 className="text-2xl md:text-4xl font-extrabold text-slate-800 tracking-tight flex items-center gap-2 md:gap-3">
            معرض العلماء
            <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-amber-400" />
          </h1>
          <p className="text-slate-600 mt-1 md:mt-2 text-sm md:text-lg font-medium">
            تعرف على العباقرة الذين ربطوا بين الرياضيات والطب عبر التاريخ
          </p>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* List */}
        <div className={`lg:col-span-4 space-y-4 ${selectedScientist && 'hidden lg:block'}`}>
          <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <Award className="w-6 h-6 text-amber-500" />
            قائمة العلماء
          </h2>
          <div className="space-y-3 pr-2 custom-scrollbar max-h-[600px] overflow-y-auto pb-4">
            {scientistsList.map((s, index) => (
              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
                whileHover={{ scale: 1.02, x: -5 }}
                whileTap={{ scale: 0.98 }}
                key={s.name}
                onClick={() => handleSelect(s.name)}
                className={`w-full text-right p-4 rounded-2xl border-2 transition-all flex items-center gap-4 relative overflow-hidden ${
                  selectedScientist === s.name
                    ? "bg-white border-amber-400 shadow-lg shadow-amber-500/20"
                    : "bg-white/80 backdrop-blur-sm border-slate-100 hover:border-amber-300 hover:shadow-md"
                }`}
              >
                {selectedScientist === s.name && (
                  <motion.div 
                    layoutId="activeIndicator"
                    className={`absolute right-0 top-0 bottom-0 w-2 bg-gradient-to-b ${s.color}`}
                  />
                )}
                <div className={`w-14 h-14 rounded-full overflow-hidden shrink-0 border-2 shadow-inner ${selectedScientist === s.name ? 'border-amber-400' : 'border-slate-200'}`}>
                  <img src={s.image} alt={s.name} className="w-full h-full object-cover" onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/initials/svg?seed=${s.name}&backgroundColor=fcd34d`;
                  }} />
                </div>
                <div className="flex-1">
                  <h3
                    className={`font-bold text-lg ${selectedScientist === s.name ? "text-amber-700" : "text-slate-800"}`}
                  >
                    {s.name}
                  </h3>
                  <p className="text-sm text-slate-500 mt-1 line-clamp-1">{s.role}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className={`lg:col-span-8 ${!selectedScientist && 'hidden lg:block'}`} ref={detailsRef}>
          <AnimatePresence mode="wait">
            {selectedScientist && selectedData ? (
              <motion.div
                key={selectedScientist}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -20 }}
                transition={{ type: "spring", bounce: 0.3 }}
                className="bg-white rounded-[2.5rem] p-6 md:p-10 shadow-2xl border border-slate-100 min-h-[600px] relative overflow-hidden"
              >
                {/* Mobile Back Button */}
                <button 
                  onClick={() => setSelectedScientist(null)}
                  className="lg:hidden absolute top-6 right-6 z-20 bg-white/80 backdrop-blur-sm p-2 rounded-full shadow-md border border-slate-200 text-slate-600 hover:text-amber-600 transition-colors"
                >
                  <ArrowRight className="w-6 h-6" />
                </button>

                {/* Decorative background for header */}
                <div className={`absolute top-0 left-0 right-0 h-48 bg-gradient-to-br ${selectedData.color} opacity-10`}></div>

                <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8 mb-8 md:mb-10 pb-8 border-b border-slate-100 relative z-10 mt-8 md:mt-0">
                  <motion.div 
                    initial={{ rotate: -10, scale: 0.8 }}
                    animate={{ rotate: 0, scale: 1 }}
                    transition={{ type: "spring", delay: 0.2 }}
                    className="relative"
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${selectedData.color} blur-xl opacity-40 rounded-full`}></div>
                    <div className={`w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden shrink-0 border-4 border-white shadow-2xl relative z-10`}>
                      <img src={selectedData.image} alt={selectedScientist} className="w-full h-full object-cover" onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/initials/svg?seed=${selectedScientist}&backgroundColor=fcd34d`;
                      }} />
                    </div>
                  </motion.div>
                  <div className="text-center md:text-right flex-1">
                    <motion.h2 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 }}
                      className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-2"
                    >
                      {selectedScientist}
                    </motion.h2>
                    <motion.p 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 }}
                      className="text-lg md:text-xl text-slate-600 font-medium"
                    >
                      {selectedData.role}
                    </motion.p>
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                      className={`inline-flex items-center justify-center md:justify-start gap-2 mt-4 md:mt-6 bg-gradient-to-r ${selectedData.color} text-white px-6 py-2 rounded-full text-sm font-bold shadow-md`}
                    >
                      <Search className="w-4 h-4" />
                      بحث مدعوم بالذكاء الاصطناعي
                    </motion.div>
                  </div>
                </div>

                <div className="relative z-10">
                  {isLoading ? (
                    <div className="flex flex-col items-center justify-center py-20 text-slate-400 gap-6">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      >
                        <Loader2 className="w-12 h-12 text-amber-500" />
                      </motion.div>
                      <p className="animate-pulse text-lg font-medium text-amber-600">جاري استخراج المعلومات التاريخية...</p>
                    </div>
                  ) : info ? (
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }} 
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="prose prose-base md:prose-lg prose-slate max-w-none prose-p:leading-relaxed prose-headings:text-slate-800 prose-a:text-amber-600 hover:prose-a:text-amber-700 prose-strong:text-slate-800 prose-strong:font-bold bg-slate-50 p-6 md:p-8 rounded-3xl border border-slate-100 shadow-inner"
                    >
                      <ReactMarkdown>{info}</ReactMarkdown>
                    </motion.div>
                  ) : null}
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white/80 backdrop-blur-sm rounded-[2.5rem] p-12 shadow-xl border border-slate-100 min-h-[600px] flex flex-col items-center justify-center text-center text-slate-500 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="relative z-10"
                >
                  <BookOpen className="w-24 h-24 text-amber-200 mb-6 drop-shadow-md" />
                </motion.div>
                <h3 className="text-2xl font-bold text-slate-700 mb-2 relative z-10">اكتشف التاريخ</h3>
                <p className="text-lg font-medium text-slate-500 max-w-md relative z-10">
                  اختر عالماً من القائمة الجانبية لعرض إسهاماته العظيمة في مجالي الرياضيات والطب وكيف أثرت اكتشافاتهم على عالمنا اليوم.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
