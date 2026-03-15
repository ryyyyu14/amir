import { useState } from "react";
import { Calculator, Weight, HeartPulse, Pill, Activity, Sparkles, Droplet, Ruler } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function MathLab() {
  const [activeTab, setActiveTab] = useState<"bmi" | "drug" | "heart" | "fluid">("drug");

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 relative min-h-[calc(100vh-6rem)]">
      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-[-1]">
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-indigo-100/50 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-emerald-100/50 rounded-full blur-3xl"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 md:mb-10 flex items-center gap-4 md:gap-6 bg-white/50 backdrop-blur-md p-4 md:p-6 rounded-3xl border border-white/20 shadow-xl"
      >
        <div className="relative">
          <div className="absolute inset-0 bg-indigo-400 blur-xl opacity-50 rounded-full animate-pulse"></div>
          <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg relative z-10 transform -rotate-3 hover:rotate-0 transition-transform">
            <Calculator className="w-8 h-8 md:w-10 md:h-10 text-white" />
          </div>
        </div>
        <div>
          <h1 className="text-2xl md:text-4xl font-extrabold text-slate-800 tracking-tight flex items-center gap-2 md:gap-3">
            مختبر الرياضيات الطبية
            <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-amber-400" />
          </h1>
          <p className="text-slate-600 mt-1 md:mt-2 text-sm md:text-lg font-medium">
            حاسبات تفاعلية لتطبيقات الرياضيات في الطب
          </p>
        </div>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-3 md:gap-4 mb-6 md:mb-8 overflow-x-auto pb-4 scrollbar-hide px-2">
        <TabButton
          active={activeTab === "drug"}
          onClick={() => setActiveTab("drug")}
          icon={<Pill className="w-5 h-5 md:w-6 md:h-6" />}
          label="حساب جرعة الدواء"
          color="bg-gradient-to-r from-emerald-500 to-teal-500"
          shadowColor="shadow-emerald-500/30"
        />
        <TabButton
          active={activeTab === "bmi"}
          onClick={() => setActiveTab("bmi")}
          icon={<Weight className="w-5 h-5 md:w-6 md:h-6" />}
          label="مؤشر كتلة الجسم (BMI)"
          color="bg-gradient-to-r from-blue-500 to-cyan-500"
          shadowColor="shadow-blue-500/30"
        />
        <TabButton
          active={activeTab === "heart"}
          onClick={() => setActiveTab("heart")}
          icon={<HeartPulse className="w-5 h-5 md:w-6 md:h-6" />}
          label="معدل ضربات القلب"
          color="bg-gradient-to-r from-rose-500 to-pink-500"
          shadowColor="shadow-rose-500/30"
        />
        <TabButton
          active={activeTab === "fluid"}
          onClick={() => setActiveTab("fluid")}
          icon={<Droplet className="w-5 h-5 md:w-6 md:h-6" />}
          label="حساب السوائل الوريدية"
          color="bg-gradient-to-r from-cyan-500 to-blue-600"
          shadowColor="shadow-cyan-500/30"
        />
      </div>

      {/* Content */}
      <motion.div 
        layout
        className="bg-white rounded-[2rem] md:rounded-[3rem] shadow-2xl border border-slate-100 p-6 md:p-12 min-h-[500px] relative overflow-hidden"
      >
        <AnimatePresence mode="wait">
          {activeTab === "drug" && <DrugDosageCalculator key="drug" />}
          {activeTab === "bmi" && <BMICalculator key="bmi" />}
          {activeTab === "heart" && <HeartRateCalculator key="heart" />}
          {activeTab === "fluid" && <FluidCalculator key="fluid" />}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

function TabButton({
  active,
  onClick,
  icon,
  label,
  color,
  shadowColor
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  color: string;
  shadowColor: string;
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`flex items-center gap-2 md:gap-3 px-6 py-3 md:px-8 md:py-4 rounded-2xl font-bold transition-all whitespace-nowrap text-base md:text-lg relative overflow-hidden ${
        active
          ? `${color} text-white shadow-lg ${shadowColor}`
          : "bg-white text-slate-600 hover:bg-slate-50 border-2 border-slate-100"
      }`}
    >
      {active && (
        <motion.div
          layoutId="activeTab"
          className="absolute inset-0 bg-white/20"
          initial={false}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        />
      )}
      <span className="relative z-10 flex items-center gap-2 md:gap-3">
        {icon}
        {label}
      </span>
    </motion.button>
  );
}

function DrugDosageCalculator() {
  const [weight, setWeight] = useState<number>(20); // kg
  const [dosePerKg, setDosePerKg] = useState<number>(15); // mg/kg
  const [concentration, setConcentration] = useState<number>(250); // mg/5ml
  const [volume, setVolume] = useState<number>(5); // ml

  const totalDoseMg = weight * dosePerKg;
  const doseMl = (totalDoseMg * volume) / concentration;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.3 }}
      className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12"
    >
      <div className="space-y-6 md:space-y-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2 flex items-center gap-3">
            <div className="bg-emerald-100 p-2 rounded-xl">
              <Pill className="text-emerald-600 w-6 h-6 md:w-8 md:h-8" />
            </div>
            جرعة الدواء للأطفال
          </h2>
          <p className="text-slate-500 text-sm md:text-base">احسب الجرعة الدقيقة بناءً على وزن الطفل وتركيز الدواء.</p>
        </div>

        <div className="space-y-4 md:space-y-6">
          <InputField
            label="وزن الطفل"
            value={weight}
            onChange={setWeight}
            min={1}
            max={100}
            step={1}
            suffix="كجم"
            color="emerald"
            icon={<Weight className="w-5 h-5 text-emerald-500" />}
          />
          <InputField
            label="الجرعة المطلوبة"
            value={dosePerKg}
            onChange={setDosePerKg}
            min={1}
            max={50}
            step={1}
            suffix="ملجم/كجم"
            color="emerald"
            icon={<Activity className="w-5 h-5 text-emerald-500" />}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField
              label="تركيز الدواء"
              value={concentration}
              onChange={setConcentration}
              min={10}
              max={1000}
              step={10}
              suffix="ملجم"
              color="emerald"
              compact
            />
            <InputField
              label="في حجم"
              value={volume}
              onChange={setVolume}
              min={1}
              max={100}
              step={1}
              suffix="مل"
              color="emerald"
              compact
            />
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-12 border border-emerald-100/50 flex flex-col justify-center relative overflow-hidden shadow-inner">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-200 rounded-full mix-blend-multiply filter blur-[60px] opacity-40 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-200 rounded-full mix-blend-multiply filter blur-[60px] opacity-40 animate-pulse" style={{ animationDelay: '2s' }}></div>

        <div className="relative z-10 space-y-8 md:space-y-10">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 md:p-8 shadow-xl border border-emerald-100 text-center transform hover:scale-105 transition-transform duration-300"
          >
            <p className="text-slate-500 font-bold mb-4 text-base md:text-lg">الجرعة الموصى بها</p>
            <div
              className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600 flex items-baseline justify-center gap-2 drop-shadow-sm"
              dir="ltr"
            >
              {doseMl.toFixed(1)}{" "}
              <span className="text-2xl md:text-3xl text-emerald-400 font-bold">ml</span>
            </div>
            <div className="mt-6 inline-block bg-emerald-100 px-4 py-2 md:px-6 md:py-2 rounded-full">
              <p className="text-emerald-800 font-bold text-sm md:text-base">
                إجمالي الجرعة: {totalDoseMg} ملجم
              </p>
            </div>
          </motion.div>

          <div>
            <h3 className="text-emerald-800 font-bold mb-3 flex items-center gap-2 text-sm md:text-base">
              <Calculator className="w-4 h-4 md:w-5 md:h-5" />
              المعادلة الرياضية:
            </h3>
            <code
              className="block bg-slate-800 p-4 md:p-6 rounded-2xl font-mono text-emerald-400 text-sm md:text-lg shadow-inner overflow-x-auto"
              dir="ltr"
            >
              <span className="text-white">Dose (ml)</span> = (Weight × Dose/kg × Vol) / Conc
              <br/>
              <span className="text-slate-400 text-xs md:text-sm mt-2 block">
                = ({weight} × {dosePerKg} × {volume}) / {concentration}
              </span>
            </code>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function BMICalculator() {
  const [weight, setWeight] = useState<number>(70); // kg
  const [height, setHeight] = useState<number>(170); // cm

  const heightM = height / 100;
  const bmi = weight / (heightM * heightM);

  let category = "";
  let colorClass = "";
  let bgClass = "";
  if (bmi < 18.5) {
    category = "نقص في الوزن";
    colorClass = "text-blue-500";
    bgClass = "bg-blue-100";
  } else if (bmi < 25) {
    category = "وزن طبيعي";
    colorClass = "text-emerald-500";
    bgClass = "bg-emerald-100";
  } else if (bmi < 30) {
    category = "زيادة في الوزن";
    colorClass = "text-amber-500";
    bgClass = "bg-amber-100";
  } else {
    category = "سمنة";
    colorClass = "text-rose-500";
    bgClass = "bg-rose-100";
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.3 }}
      className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12"
    >
      <div className="space-y-6 md:space-y-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2 flex items-center gap-3">
            <div className="bg-blue-100 p-2 rounded-xl">
              <Weight className="text-blue-600 w-6 h-6 md:w-8 md:h-8" />
            </div>
            مؤشر كتلة الجسم (BMI)
          </h2>
          <p className="text-slate-500 text-sm md:text-base">تقييم الوزن بالنسبة للطول لتحديد الفئة الصحية.</p>
        </div>

        <div className="space-y-4 md:space-y-6">
          <InputField
            label="الوزن"
            value={weight}
            onChange={setWeight}
            min={20}
            max={200}
            step={1}
            suffix="كجم"
            color="blue"
            icon={<Weight className="w-5 h-5 text-blue-500" />}
          />
          <InputField
            label="الطول"
            value={height}
            onChange={setHeight}
            min={100}
            max={250}
            step={1}
            suffix="سم"
            color="blue"
            icon={<Ruler className="w-5 h-5 text-blue-500" />}
          />
        </div>
      </div>

      <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-12 border border-blue-100/50 flex flex-col justify-center relative overflow-hidden shadow-inner">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-[60px] opacity-40 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-200 rounded-full mix-blend-multiply filter blur-[60px] opacity-40 animate-pulse" style={{ animationDelay: '2s' }}></div>

        <div className="relative z-10 space-y-8 md:space-y-10">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 md:p-8 shadow-xl border border-blue-100 text-center transform hover:scale-105 transition-transform duration-300"
          >
            <p className="text-slate-500 font-bold mb-4 text-base md:text-lg">مؤشر كتلة الجسم</p>
            <div className={`text-5xl md:text-7xl font-black mb-6 drop-shadow-sm ${colorClass}`} dir="ltr">
              {bmi.toFixed(1)}
            </div>
            <motion.div
              key={category}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={`inline-block px-6 py-2 md:px-8 md:py-3 rounded-full font-bold text-lg md:text-xl shadow-sm ${bgClass} ${colorClass}`}
            >
              {category}
            </motion.div>
          </motion.div>

          <div>
            <h3 className="text-blue-800 font-bold mb-3 flex items-center gap-2 text-sm md:text-base">
              <Calculator className="w-4 h-4 md:w-5 md:h-5" />
              المعادلة الرياضية:
            </h3>
            <code
              className="block bg-slate-800 p-4 md:p-6 rounded-2xl font-mono text-blue-400 text-sm md:text-lg shadow-inner overflow-x-auto"
              dir="ltr"
            >
              <span className="text-white">BMI</span> = Weight (kg) / Height² (m²)
              <br/>
              <span className="text-slate-400 text-xs md:text-sm mt-2 block">
                = {weight} / ({heightM} × {heightM})
              </span>
            </code>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function HeartRateCalculator() {
  const [age, setAge] = useState<number>(30); // years
  const [intensity, setIntensity] = useState<number>(70); // %

  const maxHR = 220 - age;
  const targetHR = maxHR * (intensity / 100);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.3 }}
      className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12"
    >
      <div className="space-y-6 md:space-y-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2 flex items-center gap-3">
            <div className="bg-rose-100 p-2 rounded-xl">
              <HeartPulse className="text-rose-600 w-6 h-6 md:w-8 md:h-8" />
            </div>
            معدل ضربات القلب
          </h2>
          <p className="text-slate-500 text-sm md:text-base">احسب الحد الأقصى لنبض القلب والنبض المستهدف أثناء التمرين.</p>
        </div>

        <div className="space-y-4 md:space-y-6">
          <InputField
            label="العمر"
            value={age}
            onChange={setAge}
            min={10}
            max={100}
            step={1}
            suffix="سنة"
            color="rose"
          />
          <InputField
            label="شدة التمرين"
            value={intensity}
            onChange={setIntensity}
            min={50}
            max={100}
            step={5}
            suffix="%"
            color="rose"
            icon={<Activity className="w-5 h-5 text-rose-500" />}
          />
        </div>
      </div>

      <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-12 border border-rose-100/50 flex flex-col justify-center relative overflow-hidden shadow-inner">
        <div className="absolute top-0 right-0 w-64 h-64 bg-rose-200 rounded-full mix-blend-multiply filter blur-[60px] opacity-40 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-200 rounded-full mix-blend-multiply filter blur-[60px] opacity-40 animate-pulse" style={{ animationDelay: '2s' }}></div>

        <div className="relative z-10 space-y-8 md:space-y-10">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 md:p-8 shadow-xl border border-rose-100 text-center transform hover:scale-105 transition-transform duration-300"
          >
            <p className="text-slate-500 font-bold mb-4 text-base md:text-lg">النبض المستهدف</p>
            <div
              className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-600 flex items-baseline justify-center gap-2 drop-shadow-sm"
              dir="ltr"
            >
              {Math.round(targetHR)}{" "}
              <span className="text-2xl md:text-3xl text-rose-400 font-bold">bpm</span>
            </div>
            <div className="mt-6 inline-block bg-rose-100 px-4 py-2 md:px-6 md:py-2 rounded-full">
              <p className="text-rose-800 font-bold text-sm md:text-base">
                الحد الأقصى للنبض: {maxHR} نبضة/دقيقة
              </p>
            </div>
          </motion.div>

          <div>
            <h3 className="text-rose-800 font-bold mb-3 flex items-center gap-2 text-sm md:text-base">
              <Calculator className="w-4 h-4 md:w-5 md:h-5" />
              المعادلة الرياضية:
            </h3>
            <code
              className="block bg-slate-800 p-4 md:p-6 rounded-2xl font-mono text-rose-400 text-sm md:text-lg shadow-inner overflow-x-auto"
              dir="ltr"
            >
              <span className="text-white">Max HR</span> = 220 - Age = {maxHR}
              <br />
              <span className="text-white">Target HR</span> = Max HR × Intensity%
              <br/>
              <span className="text-slate-400 text-xs md:text-sm mt-2 block">
                = {maxHR} × {intensity / 100}
              </span>
            </code>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function FluidCalculator() {
  const [weight, setWeight] = useState<number>(25); // kg
  const [hours, setHours] = useState<number>(24); // hours

  // 4-2-1 Rule for maintenance fluids
  let hourlyRate = 0;
  if (weight <= 10) {
    hourlyRate = weight * 4;
  } else if (weight <= 20) {
    hourlyRate = 40 + (weight - 10) * 2;
  } else {
    hourlyRate = 60 + (weight - 20) * 1;
  }

  const totalVolume = hourlyRate * hours;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.3 }}
      className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12"
    >
      <div className="space-y-6 md:space-y-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2 flex items-center gap-3">
            <div className="bg-cyan-100 p-2 rounded-xl">
              <Droplet className="text-cyan-600 w-6 h-6 md:w-8 md:h-8" />
            </div>
            حساب السوائل الوريدية
          </h2>
          <p className="text-slate-500 text-sm md:text-base">حساب معدل السوائل الوريدية الأساسية باستخدام قاعدة 4-2-1.</p>
        </div>

        <div className="space-y-4 md:space-y-6">
          <InputField
            label="وزن المريض"
            value={weight}
            onChange={setWeight}
            min={1}
            max={150}
            step={1}
            suffix="كجم"
            color="cyan"
            icon={<Weight className="w-5 h-5 text-cyan-500" />}
          />
          <InputField
            label="المدة الزمنية"
            value={hours}
            onChange={setHours}
            min={1}
            max={48}
            step={1}
            suffix="ساعة"
            color="cyan"
          />
        </div>
      </div>

      <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-12 border border-cyan-100/50 flex flex-col justify-center relative overflow-hidden shadow-inner">
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-200 rounded-full mix-blend-multiply filter blur-[60px] opacity-40 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-[60px] opacity-40 animate-pulse" style={{ animationDelay: '2s' }}></div>

        <div className="relative z-10 space-y-8 md:space-y-10">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 md:p-8 shadow-xl border border-cyan-100 text-center transform hover:scale-105 transition-transform duration-300"
          >
            <p className="text-slate-500 font-bold mb-4 text-base md:text-lg">معدل التسريب الوريدي</p>
            <div
              className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600 flex items-baseline justify-center gap-2 drop-shadow-sm"
              dir="ltr"
            >
              {hourlyRate}{" "}
              <span className="text-2xl md:text-3xl text-cyan-400 font-bold">ml/hr</span>
            </div>
            <div className="mt-6 inline-block bg-cyan-100 px-4 py-2 md:px-6 md:py-2 rounded-full">
              <p className="text-cyan-800 font-bold text-sm md:text-base">
                إجمالي الحجم ({hours} ساعة): {totalVolume} مل
              </p>
            </div>
          </motion.div>

          <div>
            <h3 className="text-cyan-800 font-bold mb-3 flex items-center gap-2 text-sm md:text-base">
              <Calculator className="w-4 h-4 md:w-5 md:h-5" />
              قاعدة 4-2-1:
            </h3>
            <ul className="bg-slate-800 p-4 md:p-6 rounded-2xl font-mono text-cyan-400 text-xs md:text-sm shadow-inner space-y-2" dir="rtl">
              <li>• أول 10 كجم: 4 مل/كجم/ساعة</li>
              <li>• ثاني 10 كجم: 2 مل/كجم/ساعة</li>
              <li>• ما زاد عن 20 كجم: 1 مل/كجم/ساعة</li>
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function InputField({ label, value, onChange, min, max, step, suffix, color = "indigo", icon, compact = false }: any) {
  const colorClasses = {
    emerald: "accent-emerald-500 text-emerald-600 bg-emerald-50 border-emerald-100",
    blue: "accent-blue-500 text-blue-600 bg-blue-50 border-blue-100",
    rose: "accent-rose-500 text-rose-600 bg-rose-50 border-rose-100",
    cyan: "accent-cyan-500 text-cyan-600 bg-cyan-50 border-cyan-100",
    indigo: "accent-indigo-500 text-indigo-600 bg-indigo-50 border-indigo-100",
  }[color as string] || "accent-indigo-500 text-indigo-600 bg-slate-50 border-slate-200";

  return (
    <div className={`p-4 md:p-5 rounded-2xl border ${colorClasses.split(' ').slice(2).join(' ')} transition-all hover:shadow-md`}>
      <div className="flex justify-between items-center mb-3 md:mb-4">
        <label className="font-bold text-slate-700 flex items-center gap-2 text-sm md:text-base">
          {icon}
          {label}
        </label>
        <span
          className={`font-mono bg-white px-3 py-1 md:px-4 md:py-1.5 rounded-xl border shadow-sm font-bold text-sm md:text-base ${colorClasses.split(' ')[1]} ${colorClasses.split(' ')[3]}`}
          dir="ltr"
        >
          {value} <span className="text-slate-400 text-xs md:text-sm">{suffix}</span>
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className={`w-full h-2 md:h-3 bg-white rounded-lg appearance-none cursor-pointer shadow-inner ${colorClasses.split(' ')[0]}`}
        dir="ltr"
      />
    </div>
  );
}
