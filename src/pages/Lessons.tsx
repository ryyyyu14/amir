import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  PlayCircle,
  Activity,
  ChevronLeft,
  CheckCircle2,
  Sparkles,
  ArrowLeft
} from "lucide-react";
import EinsteinGuide from "../components/EinsteinGuide";

const lessonsData = [
  {
    id: "radiotherapy",
    title: "الرياضيات في العلاج الإشعاعي",
    description: "كيف تستخدم الهندسة الفراغية لاستهداف الأورام بدقة.",
    content:
      "يستخدم العلاج الإشعاعي الهندسة الفراغية وحساب التفاضل والتكامل لتحديد الزوايا الدقيقة والجرعات الإشعاعية اللازمة لتدمير الخلايا السرطانية مع تقليل الضرر للأنسجة السليمة المحيطة.",
    application: "تخطيط العلاج الإشعاعي لمرضى السرطان.",
    question: "ما هو الفرع الرياضي الأساسي المستخدم لتحديد زوايا الإشعاع؟",
    options: ["الهندسة الفراغية", "الجبر الخطي", "الإحصاء", "الاحتمالات"],
    correctAnswer: 0,
    icon: "🎯"
  },
  {
    id: "heart-signals",
    title: "النمذجة الرياضية لإشارات القلب",
    description: "فهم تخطيط كهربية القلب (ECG) باستخدام الدوال الجيبية.",
    content:
      "تخطيط كهربية القلب (ECG) هو تمثيل رسومي للنشاط الكهربائي للقلب. يمكن نمذجة هذه الإشارات المعقدة باستخدام سلسلة فورييه (Fourier Series) والدوال الجيبية لتحليل الترددات واكتشاف عدم انتظام ضربات القلب.",
    application: "تشخيص أمراض القلب واضطرابات النبض.",
    question: "أي أداة رياضية تستخدم لتحليل ترددات إشارات القلب؟",
    options: [
      "نظرية فيثاغورس",
      "سلسلة فورييه",
      "اللوغاريتمات",
      "المعادلات التربيعية",
    ],
    correctAnswer: 1,
    icon: "❤️"
  },
  {
    id: "epidemiology",
    title: "رياضيات علم الأوبئة",
    description: "استخدام النماذج الرياضية للتنبؤ بانتشار الأمراض.",
    content:
      "تستخدم نماذج مثل SIR (المعرضون، المصابون، المتعافون) المعادلات التفاضلية لنمذجة كيفية انتقال الأمراض المعدية عبر السكان بمرور الوقت. يساعد هذا في تحديد ذروة الوباء وتأثير التدخلات مثل الحجر الصحي.",
    application: "التنبؤ بمسار الأوبئة وتخطيط استراتيجيات التطعيم.",
    question: "ما نوع المعادلات المستخدمة في نموذج SIR؟",
    options: [
      "المعادلات التفاضلية",
      "المعادلات الخطية",
      "المعادلات التكعيبية",
      "المتباينات",
    ],
    correctAnswer: 0,
    icon: "🦠"
  },
  {
    id: "biostatistics",
    title: "الإحصاء الحيوي في الطب",
    description: "أهمية الإحصاء في التجارب السريرية والبحوث الطبية.",
    content:
      "يعتمد الطب القائم على الأدلة بشكل كبير على الإحصاء الحيوي. تُستخدم اختبارات الفرضيات، وفترات الثقة، وتحليل الانحدار لتحديد ما إذا كان دواء جديد فعالاً وآمناً مقارنة بالعلاجات الحالية.",
    application: "تقييم فعالية الأدوية الجديدة في التجارب السريرية.",
    question: "ما هو الهدف الرئيسي للإحصاء الحيوي في التجارب السريرية؟",
    options: [
      "حساب تكلفة الدواء",
      "تحديد فعالية وسلامة العلاج",
      "تصميم علبة الدواء",
      "توزيع الأدوية على الصيدليات",
    ],
    correctAnswer: 1,
    icon: "📊"
  },
];

export default function Lessons() {
  const [activeLesson, setActiveLesson] = useState<string | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const lesson = lessonsData.find((l) => l.id === activeLesson);

  const handleAnswer = (index: number) => {
    if (isAnswered) return;
    setSelectedAnswer(index);
    setIsAnswered(true);
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 relative">
      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-[-1]">
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-emerald-100/50 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-blue-100/50 rounded-full blur-3xl"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 flex items-center gap-6 bg-white/50 backdrop-blur-md p-6 rounded-3xl border border-white/20 shadow-xl"
      >
        <div className="relative">
          <div className="absolute inset-0 bg-emerald-400 blur-xl opacity-50 rounded-full animate-pulse"></div>
          <div className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg relative z-10 transform rotate-3 hover:rotate-0 transition-transform">
            <BookOpen className="w-10 h-10 text-white" />
          </div>
        </div>
        <div>
          <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight flex items-center gap-3">
            الدروس التعليمية
            <Sparkles className="w-6 h-6 text-amber-400" />
          </h1>
          <p className="text-slate-600 mt-2 text-lg font-medium">
            اكتشف كيف تغير الرياضيات وجه الطب الحديث
          </p>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Lesson List */}
        <div className="lg:col-span-4 space-y-4">
          {lessonsData.map((l, index) => (
            <motion.button
              key={l.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => {
                setActiveLesson(l.id);
                setSelectedAnswer(null);
                setIsAnswered(false);
              }}
              className={`w-full text-right p-6 rounded-3xl border-2 transition-all duration-300 group relative overflow-hidden ${
                activeLesson === l.id
                  ? "bg-gradient-to-l from-emerald-50 to-teal-50 border-emerald-400 shadow-lg scale-[1.02]"
                  : "bg-white border-slate-100 hover:border-emerald-200 hover:shadow-md"
              }`}
            >
              {activeLesson === l.id && (
                <motion.div 
                  layoutId="activeLessonIndicator"
                  className="absolute right-0 top-0 bottom-0 w-1.5 bg-emerald-500 rounded-r-3xl"
                />
              )}
              <div className="flex items-start gap-4">
                <div className={`text-3xl p-3 rounded-2xl ${activeLesson === l.id ? 'bg-white shadow-sm' : 'bg-slate-50 group-hover:bg-white group-hover:shadow-sm transition-all'}`}>
                  {l.icon}
                </div>
                <div>
                  <h3
                    className={`font-bold text-lg mb-2 transition-colors ${activeLesson === l.id ? "text-emerald-800" : "text-slate-800 group-hover:text-emerald-600"}`}
                  >
                    {l.title}
                  </h3>
                  <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed">
                    {l.description}
                  </p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Lesson Content */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            {lesson ? (
              <motion.div
                key={lesson.id}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -20 }}
                transition={{ type: "spring", bounce: 0.3 }}
                className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl border border-slate-100 min-h-[600px] flex flex-col relative overflow-hidden"
              >
                {/* Decorative background for content */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-emerald-50 to-transparent rounded-bl-full opacity-50 pointer-events-none"></div>

                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-8">
                    <span className="text-5xl">{lesson.icon}</span>
                    <h2 className="text-4xl font-extrabold text-slate-800 tracking-tight">
                      {lesson.title}
                    </h2>
                  </div>

                  <div className="prose prose-lg prose-slate max-w-none mb-10">
                    <p className="text-xl leading-relaxed text-slate-700 font-medium">
                      {lesson.content}
                    </p>

                    <motion.div 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 }}
                      className="bg-gradient-to-r from-emerald-50 to-teal-50 p-8 rounded-3xl border border-emerald-100/50 my-10 flex items-start gap-6 shadow-inner relative overflow-hidden"
                    >
                      <div className="absolute top-0 right-0 w-2 h-full bg-emerald-400"></div>
                      <div className="bg-white p-3 rounded-2xl shadow-sm">
                        <Activity className="w-8 h-8 text-emerald-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-emerald-900 text-xl mb-3 flex items-center gap-2">
                          التطبيق الطبي
                          <Sparkles className="w-5 h-5 text-emerald-500" />
                        </h4>
                        <p className="text-emerald-800 text-lg m-0 font-medium leading-relaxed">
                          {lesson.application}
                        </p>
                      </div>
                    </motion.div>
                  </div>

                  <div className="mt-auto pt-10 border-t-2 border-slate-50">
                    <h3 className="text-2xl font-bold text-slate-800 mb-8 flex items-center gap-3">
                      <div className="bg-blue-100 p-2 rounded-xl">
                        <PlayCircle className="text-blue-600 w-6 h-6" />
                      </div>
                      سؤال الدرس
                    </h3>
                    
                    <div className="bg-slate-50 p-6 rounded-3xl mb-8 border border-slate-100">
                      <p className="text-xl font-bold text-slate-700">
                        {lesson.question}
                      </p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      {lesson.options.map((option, index) => {
                        const isCorrect = index === lesson.correctAnswer;
                        const isSelected = index === selectedAnswer;

                        let btnClass =
                          "bg-white border-slate-200 hover:border-blue-300 hover:bg-blue-50 hover:shadow-md text-slate-700";
                        if (isAnswered) {
                          if (isCorrect)
                            btnClass =
                              "bg-emerald-50 border-emerald-500 text-emerald-800 shadow-emerald-100 shadow-lg ring-2 ring-emerald-500/20";
                          else if (isSelected)
                            btnClass = "bg-red-50 border-red-500 text-red-800 shadow-red-100 shadow-lg";
                          else
                            btnClass = "bg-slate-50 border-slate-200 opacity-40";
                        }

                        return (
                          <motion.button
                            key={index}
                            whileHover={!isAnswered ? { scale: 1.02, y: -2 } : {}}
                            whileTap={!isAnswered ? { scale: 0.98 } : {}}
                            onClick={() => handleAnswer(index)}
                            disabled={isAnswered}
                            className={`w-full text-right p-5 rounded-2xl border-2 transition-all duration-300 flex justify-between items-center font-medium text-lg ${btnClass}`}
                          >
                            <span>{option}</span>
                            {isAnswered && isCorrect && (
                              <motion.div
                                initial={{ scale: 0, rotate: -180 }}
                                animate={{ scale: 1, rotate: 0 }}
                                transition={{ type: "spring", bounce: 0.5 }}
                              >
                                <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                              </motion.div>
                            )}
                          </motion.button>
                        );
                      })}
                    </div>

                    <AnimatePresence>
                      {isAnswered && (
                        <motion.div
                          initial={{ opacity: 0, height: 0, y: 20 }}
                          animate={{ opacity: 1, height: "auto", y: 0 }}
                          className="mt-10 flex justify-center overflow-hidden"
                        >
                          <EinsteinGuide
                            message={
                              selectedAnswer === lesson.correctAnswer
                                ? "إجابة صحيحة! أنت عبقري صغير."
                                : "إجابة خاطئة، لكن لا بأس! التعلم من الأخطاء هو طريق النجاح."
                            }
                            autoPlay={true}
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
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
                  animate={{ 
                    y: [0, -15, 0],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="relative z-10"
                >
                  <div className="w-32 h-32 bg-slate-100 rounded-full flex items-center justify-center mb-8 shadow-inner">
                    <BookOpen className="w-16 h-16 text-slate-300" />
                  </div>
                </motion.div>
                <h3 className="text-2xl font-bold text-slate-700 mb-4 relative z-10">مستعد للتعلم؟</h3>
                <p className="text-lg font-medium max-w-md relative z-10">
                  اختر درساً من القائمة الجانبية للبدء في اكتشاف الروابط المذهلة بين الرياضيات والطب.
                </p>
                <motion.div 
                  animate={{ x: [0, -10, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="mt-8 text-emerald-500 flex items-center gap-2 font-bold lg:hidden"
                >
                  <ArrowLeft className="w-5 h-5" />
                  اسحب لاختيار درس
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
