import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, ArrowRight, Brain, Sparkles, Trophy, Star } from "lucide-react";
import EinsteinGuide from "../components/EinsteinGuide";

const quizQuestions = [
  {
    question: "كيف يتم حساب جرعة الدواء؟",
    options: [
      "باستخدام وزن الجسم ومعادلات التركيز",
      "حسب عمر المريض فقط",
      "عن طريق تخمين الطبيب",
      "بناءً على طول المريض",
    ],
    correctAnswer: 0,
    explanation:
      "تُحسب جرعة الدواء بدقة باستخدام معادلات رياضية تعتمد على وزن الجسم وتركيز الدواء لضمان الفعالية وتجنب التسمم.",
  },
  {
    question: "أي مفهوم رياضي يصف إيقاع القلب؟",
    options: [
      "الدوال الخطية",
      "الدوال الجيبية (Sinusoidal)",
      "المعادلات التربيعية",
      "اللوغاريتمات",
    ],
    correctAnswer: 1,
    explanation:
      "يمكن نمذجة نبضات القلب باستخدام الدوال الجيبية الدورية، وهو ما يظهر بوضوح في تخطيط كهربية القلب (ECG).",
  },
  {
    question: "ما هو النموذج الرياضي الذي يساعد في التنبؤ بانتشار الأمراض؟",
    options: [
      "نماذج علم الأوبئة (Epidemiology Models)",
      "الهندسة الفراغية",
      "حساب المثلثات",
      "الجبر الخطي",
    ],
    correctAnswer: 0,
    explanation:
      "تُستخدم نماذج علم الأوبئة لتقدير معدلات الإصابة والتعافي، مما يساعد في التنبؤ بانتشار الأمراض وتخطيط استراتيجيات التطعيم.",
  },
  {
    question: "لماذا يعتبر الإحصاء مهماً في الطب؟",
    options: [
      "لحساب عدد الأسرة في المستشفى",
      "لتقييم فعالية العلاجات والتجارب السريرية",
      "لمعرفة أوقات دوام الأطباء",
      "لتحديد أسعار الأدوية",
    ],
    correctAnswer: 1,
    explanation:
      "الإحصاء الحيوي (Biostatistics) أساسي في الطب لتحليل بيانات المرضى وتقييم فعالية العلاجات الجديدة من خلال التجارب السريرية.",
  },
  {
    question: "كيف تستخدم الهندسة في التصوير الطبي (مثل الرنين المغناطيسي)؟",
    options: [
      "لتلوين الصور فقط",
      "لتحويل الإشارات إلى صور ثلاثية الأبعاد باستخدام تحويلات فورييه",
      "لحساب تكلفة الجهاز",
      "لا تستخدم الهندسة في التصوير الطبي",
    ],
    correctAnswer: 1,
    explanation:
      "تعتمد أجهزة التصوير الطبي مثل الرنين المغناطيسي (MRI) والأشعة المقطعية (CT) بشكل كبير على الرياضيات، خاصة تحويلات فورييه، لتحويل الإشارات الخام إلى صور مفصلة.",
  },
  {
    question: "ما هو دور الاحتمالات في علم الوراثة؟",
    options: [
      "تحديد لون الملابس المناسب",
      "التنبؤ باحتمالية انتقال الأمراض الوراثية للأبناء",
      "حساب عدد الخلايا في الجسم",
      "معرفة فصيلة الدم بدون تحليل",
    ],
    correctAnswer: 1,
    explanation:
      "تُستخدم قوانين الاحتمالات (مثل مربعات بانيت) لحساب فرص توريث صفات معينة أو أمراض وراثية من الآباء إلى الأبناء.",
  },
  {
    question: "كيف يساهم حساب التفاضل والتكامل في علم الصيدلة؟",
    options: [
      "في تصميم شكل حبة الدواء",
      "في دراسة حركية الدواء (كيف يمتص الجسم الدواء ويتخلص منه بمرور الوقت)",
      "في تحديد طعم الدواء",
      "في حساب عدد الأدوية في الصيدلية",
    ],
    correctAnswer: 1,
    explanation:
      "يُستخدم حساب التفاضل والتكامل لنمذجة معدلات امتصاص الدواء وتوزيعه واستقلابه وإخراجه (Pharmacokinetics) لتحديد الجرعات ومواعيدها بدقة.",
  }
];

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const handleAnswer = (index: number) => {
    if (isAnswered) return;
    setSelectedAnswer(index);
    setIsAnswered(true);

    if (index === quizQuestions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setSelectedAnswer(null);
    setIsAnswered(false);
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 relative min-h-[calc(100vh-6rem)]">
      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-[-1]">
        <div className="absolute top-[-10%] left-[-5%] w-96 h-96 bg-blue-100/50 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-96 h-96 bg-indigo-100/50 rounded-full blur-3xl"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10 flex flex-col md:flex-row justify-between items-center gap-4 bg-white/50 backdrop-blur-md p-4 rounded-3xl border border-white/20 shadow-lg"
      >
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800 flex items-center gap-3">
          <div className="bg-gradient-to-br from-blue-400 to-indigo-600 p-2 rounded-2xl shadow-md transform -rotate-6">
            <Brain className="w-6 h-6 md:w-8 md:h-8 text-white" />
          </div>
          اختبر معلوماتك
        </h1>
        <div className="bg-white px-4 py-2 md:px-6 md:py-3 rounded-2xl shadow-sm font-bold text-blue-600 border border-blue-100 flex items-center gap-2 text-sm md:text-base">
          <Star className="w-4 h-4 md:w-5 md:h-5 fill-amber-400 text-amber-400" />
          السؤال {currentQuestion + 1} من {quizQuestions.length}
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        {!showResult ? (
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -50, scale: 0.95 }}
            transition={{ type: "spring", bounce: 0.4 }}
            className="bg-white rounded-[2rem] md:rounded-[2.5rem] shadow-xl border border-slate-100 p-6 md:p-12 relative overflow-hidden"
          >
            {/* Decorative background for content */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-blue-50 to-transparent rounded-br-full opacity-50 pointer-events-none"></div>

            <div className="w-full bg-slate-100 h-2 md:h-3 rounded-full mb-8 md:mb-10 overflow-hidden shadow-inner relative z-10">
              <motion.div
                className="bg-gradient-to-r from-blue-400 to-indigo-500 h-full relative"
                initial={{ width: `${(currentQuestion / quizQuestions.length) * 100}%` }}
                animate={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              >
                <div className="absolute inset-0 bg-white/20 w-full h-full animate-pulse"></div>
              </motion.div>
            </div>

            <h2 className="text-xl md:text-3xl font-bold text-slate-800 mb-8 md:mb-10 leading-tight relative z-10">
              {quizQuestions[currentQuestion].question}
            </h2>

            <div className="space-y-3 md:space-y-4 relative z-10">
              {quizQuestions[currentQuestion].options.map((option, index) => {
                const isCorrect =
                  index === quizQuestions[currentQuestion].correctAnswer;
                const isSelected = index === selectedAnswer;

                let buttonClass =
                  "bg-white border-slate-200 hover:border-blue-300 hover:bg-blue-50 hover:shadow-md text-slate-700";

                if (isAnswered) {
                  if (isCorrect) {
                    buttonClass =
                      "bg-emerald-50 border-emerald-500 text-emerald-800 shadow-emerald-100 shadow-lg ring-2 ring-emerald-500/20";
                  } else if (isSelected && !isCorrect) {
                    buttonClass = "bg-red-50 border-red-500 text-red-800 shadow-red-100 shadow-lg";
                  } else {
                    buttonClass = "bg-slate-50 border-slate-200 opacity-40";
                  }
                }

                return (
                  <motion.button
                    key={index}
                    whileHover={!isAnswered ? { scale: 1.02, x: -5 } : {}}
                    whileTap={!isAnswered ? { scale: 0.98 } : {}}
                    onClick={() => handleAnswer(index)}
                    disabled={isAnswered}
                    className={`w-full text-right p-4 md:p-5 rounded-2xl border-2 transition-all duration-300 flex justify-between items-center ${buttonClass}`}
                  >
                    <span className="text-lg md:text-xl font-medium">{option}</span>
                    {isAnswered && isCorrect && (
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", bounce: 0.5 }}
                      >
                        <CheckCircle2 className="w-6 h-6 md:w-8 md:h-8 text-emerald-500 shrink-0 mr-2" />
                      </motion.div>
                    )}
                    {isAnswered && isSelected && !isCorrect && (
                      <motion.div
                        initial={{ scale: 0, rotate: 180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", bounce: 0.5 }}
                      >
                        <XCircle className="w-6 h-6 md:w-8 md:h-8 text-red-500 shrink-0 mr-2" />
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
                  className="mt-8 md:mt-10 relative z-10 overflow-hidden"
                >
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 md:p-8 rounded-2xl md:rounded-3xl border border-blue-100 mb-6 md:mb-8 shadow-inner relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-2 h-full bg-blue-400"></div>
                    <h4 className="font-bold text-blue-900 text-lg md:text-xl mb-2 md:mb-3 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 md:w-5 md:h-5 text-blue-500" />
                      التفسير العلمي:
                    </h4>
                    <p className="text-blue-800 text-base md:text-lg leading-relaxed font-medium">
                      {quizQuestions[currentQuestion].explanation}
                    </p>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={nextQuestion}
                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-4 md:py-5 rounded-2xl flex items-center justify-center gap-3 transition-all shadow-lg shadow-blue-500/30 text-lg md:text-xl"
                  >
                    {currentQuestion < quizQuestions.length - 1
                      ? "السؤال التالي"
                      : "عرض النتيجة النهائية"}
                    <ArrowRight className="w-5 h-5 md:w-6 md:h-6" />
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", bounce: 0.5 }}
            className="bg-white rounded-[2rem] md:rounded-[3rem] shadow-2xl border border-slate-100 p-8 md:p-12 text-center relative overflow-hidden"
          >
            {/* Confetti effect background */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
            
            <motion.div 
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", bounce: 0.6, delay: 0.2 }}
              className="w-32 h-32 md:w-40 md:h-40 bg-gradient-to-br from-amber-300 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6 md:mb-8 shadow-xl shadow-amber-500/30 relative z-10"
            >
              <Trophy className="w-16 h-16 md:w-20 md:h-20 text-white" />
            </motion.div>
            
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-800 mb-4 md:mb-6 relative z-10 tracking-tight">
              اكتمل الاختبار!
            </h2>
            
            <div className="bg-slate-50 p-6 md:p-8 rounded-2xl md:rounded-3xl inline-block mb-8 md:mb-10 border border-slate-100 relative z-10 shadow-inner">
              <p className="text-xl md:text-2xl text-slate-600 font-medium">
                لقد أجبت بشكل صحيح على
              </p>
              <div className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 my-3 md:my-4">
                {score} <span className="text-2xl md:text-3xl text-slate-400">/ {quizQuestions.length}</span>
              </div>
              <p className="text-lg md:text-xl text-slate-500">
                أسئلة
              </p>
            </div>

            <div className="flex justify-center mb-10 md:mb-12 relative z-10">
              <EinsteinGuide
                message={
                  score === quizQuestions.length
                    ? "عمل رائع! أنت عبقري حقيقي في الرياضيات والطب. أينشتاين فخور بك!"
                    : score >= quizQuestions.length / 2
                    ? "نتيجة جيدة جداً! استمر في التعلم وستصبح أفضل. الطريق أمامك مشرق."
                    : "لا بأس، كلنا نتعلم من أخطائنا! يمكنك المحاولة مرة أخرى لتحسين نتيجتك."
                }
                autoPlay={true}
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={resetQuiz}
              className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 px-8 md:py-5 md:px-12 rounded-2xl transition-all shadow-xl shadow-slate-900/20 text-lg md:text-xl relative z-10"
            >
              إعادة الاختبار
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
