import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Book,
  HeartPulse,
  Pill,
  ShieldAlert,
  ArrowRight,
  CheckCircle2,
  XCircle,
  ActivitySquare,
  Microscope,
  Sparkles,
  Stethoscope
} from "lucide-react";
import EinsteinGuide from "../components/EinsteinGuide";

type StoryNode = {
  id: string;
  text: string;
  icon: React.ReactNode;
  color: string;
  choices: {
    text: string;
    nextId: string;
    isCorrect?: boolean;
    feedback?: string;
  }[];
};

const storyNodes: Record<string, StoryNode> = {
  start: {
    id: "start",
    text: "أهلاً بك في يومك الأول كطبيب متدرب في المستشفى! لقد وصلت للتو إلى قسم الطوارئ وهناك حالات تنتظر مساعدتك. ما هي الحالة التي تريد التعامل معها أولاً؟",
    icon: <Stethoscope className="w-12 h-12 md:w-16 md:h-16 text-indigo-500" />,
    color: "from-indigo-400 to-blue-600",
    choices: [
      { text: "مريض يعاني من اضطراب في ضربات القلب", nextId: "heart_case" },
      { text: "طفل يحتاج إلى جرعة دقيقة من المضاد الحيوي", nextId: "drug_case" },
      { text: "حالة اشتباه بمرض معدٍ جديد", nextId: "epidemic_case" },
      { text: "مريض يحتاج إلى تصوير بالرنين المغناطيسي", nextId: "mri_case" },
      { text: "تحليل نتائج فحص الدم لمريض السكري", nextId: "diabetes_case" }
    ],
  },
  heart_case: {
    id: "heart_case",
    text: "المريض يبلغ من العمر 60 عاماً. يظهر جهاز تخطيط القلب (ECG) إشارات غير منتظمة. أي دالة رياضية ستستخدم لنمذجة هذا النبض وتحليله؟",
    icon: <HeartPulse className="w-12 h-12 md:w-16 md:h-16 text-rose-500" />,
    color: "from-rose-400 to-red-600",
    choices: [
      {
        text: "الدالة الخطية (y = mx + b)",
        nextId: "heart_wrong",
        isCorrect: false,
        feedback: "خطأ. النبض ليس خطاً مستقيماً.",
      },
      {
        text: "الدالة الجيبية (Sinusoidal)",
        nextId: "heart_correct",
        isCorrect: true,
        feedback:
          "أحسنت! الدوال الجيبية مثالية لنمذجة الإشارات الدورية مثل نبض القلب.",
      },
      {
        text: "الدالة الأسية (Exponential)",
        nextId: "heart_wrong",
        isCorrect: false,
        feedback: "خطأ. الدوال الأسية تستخدم للنمو أو التضاؤل المستمر.",
      },
    ],
  },
  heart_correct: {
    id: "heart_correct",
    text: "ممتاز! لقد قمت بتحليل الإشارة واكتشفت المشكلة وتم إعطاء العلاج المناسب. المريض الآن في حالة مستقرة. ماذا بعد؟",
    icon: <CheckCircle2 className="w-12 h-12 md:w-16 md:h-16 text-emerald-500" />,
    color: "from-emerald-400 to-green-600",
    choices: [{ text: "العودة إلى الاستقبال", nextId: "start" }],
  },
  heart_wrong: {
    id: "heart_wrong",
    text: "النموذج الرياضي الخاطئ أدى إلى تحليل غير دقيق. حاول مرة أخرى!",
    icon: <XCircle className="w-12 h-12 md:w-16 md:h-16 text-red-500" />,
    color: "from-red-400 to-rose-600",
    choices: [{ text: "المحاولة مرة أخرى", nextId: "heart_case" }],
  },
  drug_case: {
    id: "drug_case",
    text: "الطفل يزن 15 كجم. الجرعة الموصى بها هي 10 ملجم لكل كجم. تركيز الدواء المتاح هو 50 ملجم في كل 5 مل. كم مل يجب أن تعطيه؟",
    icon: <Pill className="w-12 h-12 md:w-16 md:h-16 text-teal-500" />,
    color: "from-teal-400 to-emerald-600",
    choices: [
      {
        text: "10 مل",
        nextId: "drug_wrong",
        isCorrect: false,
        feedback: "خطأ. الجرعة الإجمالية هي 150 ملجم. (150 * 5) / 50 = 15 مل.",
      },
      {
        text: "15 مل",
        nextId: "drug_correct",
        isCorrect: true,
        feedback: "إجابة صحيحة! لقد أنقذت حياة الطفل بجرعة دقيقة.",
      },
      {
        text: "20 مل",
        nextId: "drug_wrong",
        isCorrect: false,
        feedback: "خطأ. هذه الجرعة زائدة وقد تسبب تسمماً.",
      },
    ],
  },
  drug_correct: {
    id: "drug_correct",
    text: "عمل رائع! لقد قمت بحساب الجرعة بدقة باستخدام الرياضيات. الطفل يتعافى الآن. ماذا بعد؟",
    icon: <CheckCircle2 className="w-12 h-12 md:w-16 md:h-16 text-emerald-500" />,
    color: "from-emerald-400 to-green-600",
    choices: [{ text: "العودة إلى الاستقبال", nextId: "start" }],
  },
  drug_wrong: {
    id: "drug_wrong",
    text: "حساباتك غير دقيقة! في الطب، الخطأ الرياضي قد يكون قاتلاً. راجع حساباتك.",
    icon: <XCircle className="w-12 h-12 md:w-16 md:h-16 text-red-500" />,
    color: "from-red-400 to-rose-600",
    choices: [{ text: "المحاولة مرة أخرى", nextId: "drug_case" }],
  },
  epidemic_case: {
    id: "epidemic_case",
    text: "هناك 5 حالات مؤكدة لمرض جديد. معدل انتقال العدوى (R0) هو 3. إذا لم نتخذ أي إجراء، كم عدد الحالات المتوقعة في الجيل التالي من العدوى؟",
    icon: <ShieldAlert className="w-12 h-12 md:w-16 md:h-16 text-amber-500" />,
    color: "from-amber-400 to-orange-600",
    choices: [
      {
        text: "8 حالات",
        nextId: "epidemic_wrong",
        isCorrect: false,
        feedback: "خطأ. العدوى تتضاعف بناءً على معدل R0.",
      },
      {
        text: "15 حالة",
        nextId: "epidemic_correct",
        isCorrect: true,
        feedback:
          "صحيح! 5 حالات × 3 = 15 حالة جديدة. يجب التدخل فوراً لتقليل R0.",
      },
      {
        text: "20 حالة",
        nextId: "epidemic_wrong",
        isCorrect: false,
        feedback: "خطأ. الحساب غير صحيح.",
      },
    ],
  },
  epidemic_correct: {
    id: "epidemic_correct",
    text: "لقد استخدمت الرياضيات للتنبؤ بانتشار المرض بنجاح. تم تفعيل خطة الطوارئ وعزل المرضى. ماذا بعد؟",
    icon: <CheckCircle2 className="w-12 h-12 md:w-16 md:h-16 text-emerald-500" />,
    color: "from-emerald-400 to-green-600",
    choices: [{ text: "العودة إلى الاستقبال", nextId: "start" }],
  },
  epidemic_wrong: {
    id: "epidemic_wrong",
    text: "حساباتك الوبائية غير دقيقة. المرض ينتشر بسرعة! حاول مرة أخرى.",
    icon: <XCircle className="w-12 h-12 md:w-16 md:h-16 text-red-500" />,
    color: "from-red-400 to-rose-600",
    choices: [{ text: "المحاولة مرة أخرى", nextId: "epidemic_case" }],
  },
  mri_case: {
    id: "mri_case",
    text: "يحتاج المريض إلى تصوير بالرنين المغناطيسي (MRI) للدماغ. الجهاز يجمع إشارات كهرومغناطيسية خام. ما هي العملية الرياضية الأساسية لتحويل هذه الإشارات إلى صورة واضحة؟",
    icon: <ActivitySquare className="w-12 h-12 md:w-16 md:h-16 text-purple-500" />,
    color: "from-purple-400 to-fuchsia-600",
    choices: [
      {
        text: "الضرب التبادلي",
        nextId: "mri_wrong",
        isCorrect: false,
        feedback: "خطأ. الضرب التبادلي لا يستخدم لتحويل الإشارات إلى صور.",
      },
      {
        text: "تحويل فورييه (Fourier Transform)",
        nextId: "mri_correct",
        isCorrect: true,
        feedback: "أحسنت! تحويل فورييه هو الأساس الرياضي لتحويل إشارات الرنين المغناطيسي إلى صور يمكن للأطباء قراءتها.",
      },
      {
        text: "المعادلات التفاضلية العادية",
        nextId: "mri_wrong",
        isCorrect: false,
        feedback: "خطأ. على الرغم من أهميتها في مجالات أخرى، إلا أنها ليست الأداة الأساسية هنا.",
      },
    ],
  },
  mri_correct: {
    id: "mri_correct",
    text: "ممتاز! بفضل فهمك للرياضيات وراء التصوير الطبي، تمكنت من الحصول على صورة واضحة وتشخيص حالة المريض بدقة. ماذا بعد؟",
    icon: <CheckCircle2 className="w-12 h-12 md:w-16 md:h-16 text-emerald-500" />,
    color: "from-emerald-400 to-green-600",
    choices: [{ text: "العودة إلى الاستقبال", nextId: "start" }],
  },
  mri_wrong: {
    id: "mri_wrong",
    text: "إجابة خاطئة. بدون العملية الرياضية الصحيحة، ستبقى الإشارات مجرد ضوضاء ولن نحصل على صورة. حاول مرة أخرى.",
    icon: <XCircle className="w-12 h-12 md:w-16 md:h-16 text-red-500" />,
    color: "from-red-400 to-rose-600",
    choices: [{ text: "المحاولة مرة أخرى", nextId: "mri_case" }],
  },
  diabetes_case: {
    id: "diabetes_case",
    text: "مريض سكري يتابع مستويات السكر في الدم. قراءاته خلال الأيام الخمسة الماضية هي: 120, 135, 110, 140, 125. ما هو المتوسط الحسابي (Mean) لهذه القراءات؟",
    icon: <Microscope className="w-12 h-12 md:w-16 md:h-16 text-cyan-500" />,
    color: "from-cyan-400 to-blue-600",
    choices: [
      {
        text: "126",
        nextId: "diabetes_correct",
        isCorrect: true,
        feedback: "صحيح! مجموع القراءات هو 630، وقسمتها على 5 يعطينا 126. هذا يساعد في تقييم حالة المريض العامة.",
      },
      {
        text: "125",
        nextId: "diabetes_wrong",
        isCorrect: false,
        feedback: "خطأ. هذا هو الوسيط (Median) وليس المتوسط الحسابي.",
      },
      {
        text: "130",
        nextId: "diabetes_wrong",
        isCorrect: false,
        feedback: "خطأ. يرجى إعادة حساب المجموع والقسمة على عدد الأيام.",
      },
    ],
  },
  diabetes_correct: {
    id: "diabetes_correct",
    text: "عمل رائع! الإحصاء البسيط مثل حساب المتوسط ضروري جداً لمتابعة الأمراض المزمنة وتقييم فعالية العلاج. ماذا بعد؟",
    icon: <CheckCircle2 className="w-12 h-12 md:w-16 md:h-16 text-emerald-500" />,
    color: "from-emerald-400 to-green-600",
    choices: [{ text: "العودة إلى الاستقبال", nextId: "start" }],
  },
  diabetes_wrong: {
    id: "diabetes_wrong",
    text: "حساباتك غير دقيقة. الخطأ في حساب المتوسط قد يؤدي إلى تعديل خاطئ في جرعة الأنسولين. حاول مرة أخرى.",
    icon: <XCircle className="w-12 h-12 md:w-16 md:h-16 text-red-500" />,
    color: "from-red-400 to-rose-600",
    choices: [{ text: "المحاولة مرة أخرى", nextId: "diabetes_case" }],
  },
};

export default function StoryMode() {
  const [currentNodeId, setCurrentNodeId] = useState("start");
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleChoice = (nextId: string, choiceFeedback?: string) => {
    if (choiceFeedback) {
      setFeedback(choiceFeedback);
    } else {
      setFeedback(null);
    }
    setCurrentNodeId(nextId);
  };

  const node = storyNodes[currentNodeId];

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 relative min-h-[calc(100vh-6rem)]">
      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-[-1]">
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-indigo-100/50 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-purple-100/50 rounded-full blur-3xl"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10 flex items-center gap-4 md:gap-6 bg-white/50 backdrop-blur-md p-4 md:p-6 rounded-3xl border border-white/20 shadow-xl"
      >
        <div className="relative">
          <div className="absolute inset-0 bg-indigo-400 blur-xl opacity-50 rounded-full animate-pulse"></div>
          <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg relative z-10 transform -rotate-3 hover:rotate-0 transition-transform">
            <Book className="w-8 h-8 md:w-10 md:h-10 text-white" />
          </div>
        </div>
        <div>
          <h1 className="text-2xl md:text-4xl font-extrabold text-slate-800 tracking-tight flex items-center gap-2 md:gap-3">
            يوميات طبيب متدرب
            <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-amber-400" />
          </h1>
          <p className="text-slate-600 mt-1 md:mt-2 text-sm md:text-lg font-medium">
            اتخذ القرارات الطبية الصحيحة باستخدام الرياضيات لإنقاذ المرضى
          </p>
        </div>
      </motion.div>

      <div className="bg-white rounded-[2rem] md:rounded-[3rem] shadow-2xl border border-slate-100 p-6 md:p-12 min-h-[500px] md:min-h-[600px] flex flex-col relative overflow-hidden">
        {/* Decorative elements */}
        <div className={`absolute top-0 right-0 w-96 h-96 bg-gradient-to-br ${node.color} rounded-full mix-blend-multiply filter blur-[80px] opacity-20 -translate-y-1/2 translate-x-1/3 pointer-events-none transition-colors duration-1000`}></div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentNodeId}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ type: "spring", bounce: 0.4 }}
            className="flex-1 flex flex-col z-10 relative"
          >
            <div className="flex flex-col items-center text-center mb-8 md:mb-12">
              <motion.div 
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", bounce: 0.6, delay: 0.2 }}
                className={`mb-6 md:mb-8 bg-gradient-to-br ${node.color} p-1 rounded-[1.5rem] md:rounded-[2rem] shadow-xl relative`}
              >
                <div className="absolute inset-0 bg-white/20 blur-md rounded-[1.5rem] md:rounded-[2rem] animate-pulse"></div>
                <div className="bg-white p-4 md:p-6 rounded-[1.3rem] md:rounded-[1.8rem] relative z-10">
                  {node.icon}
                </div>
              </motion.div>
              <h2 className="text-xl md:text-3xl lg:text-4xl font-bold text-slate-800 leading-relaxed max-w-3xl tracking-tight">
                {node.text}
              </h2>
            </div>

            <div className="space-y-3 md:space-y-4 mt-auto max-w-3xl mx-auto w-full">
              {node.choices.map((choice, index) => (
                <motion.button
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                  whileHover={{ scale: 1.02, x: -5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleChoice(choice.nextId, choice.feedback)}
                  className={`w-full bg-white hover:bg-indigo-50 border-2 border-slate-100 hover:border-indigo-300 text-slate-700 hover:text-indigo-800 font-bold py-4 px-5 md:py-5 md:px-8 rounded-2xl transition-all flex justify-between items-center group text-right shadow-sm hover:shadow-md text-base md:text-lg lg:text-xl relative overflow-hidden`}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <span className="relative z-10 pl-4">{choice.text}</span>
                  <div className="bg-indigo-100 p-1.5 md:p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all transform translate-x-4 group-hover:translate-x-0 relative z-10 shrink-0">
                    <ArrowRight className="w-5 h-5 md:w-6 md:h-6 text-indigo-600 rtl:rotate-180" />
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <AnimatePresence>
          {feedback && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: 20 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: 20 }}
              className="mt-8 md:mt-12 flex justify-center z-20 relative"
            >
              <EinsteinGuide message={feedback} autoPlay={true} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
