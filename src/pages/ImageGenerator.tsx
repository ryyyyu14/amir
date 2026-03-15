import { useState } from "react";
import { motion } from "framer-motion";
import { Image as ImageIcon, Wand2, Download, Loader2 } from "lucide-react";
import { generateMedicalImage } from "../services/geminiService";

export default function ImageGenerator() {
  const [prompt, setPrompt] = useState("");
  const [size, setSize] = useState<"1K" | "2K" | "4K">("1K");
  const [modelType, setModelType] = useState<"pro" | "flash">("pro");
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isLoading) return;

    setIsLoading(true);
    setImageUrl(null);

    const url = await generateMedicalImage(prompt, size, modelType);
    setImageUrl(url);
    setIsLoading(false);
  };

  return (
    <div className="max-w-5xl mx-auto py-8">
      <div className="mb-8 flex items-center gap-4">
        <div className="w-16 h-16 bg-purple-500 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/30">
          <ImageIcon className="w-8 h-8 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            مُنشئ الصور الطبية بالذكاء الاصطناعي
          </h1>
          <p className="text-slate-500 mt-1">
            قم بتوليد رسومات طبية علمية دقيقة باستخدام Nano Banana Pro
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Controls */}
        <div className="md:col-span-1 space-y-6">
          <form
            onSubmit={handleGenerate}
            className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 space-y-6"
          >
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">
                وصف الصورة (Prompt)
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="مثال: رسم توضيحي ثلاثي الأبعاد لخلية دم حمراء تتدفق في شريان..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-purple-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">
                الدقة (Resolution)
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(["1K", "2K", "4K"] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`py-2 rounded-lg font-medium transition-colors ${
                      size === s
                        ? "bg-purple-500 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">
                النموذج (Model)
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setModelType("pro")}
                  className={`py-2 rounded-lg font-medium transition-colors ${
                    modelType === "pro"
                      ? "bg-purple-500 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  Nano Banana Pro
                </button>
                <button
                  type="button"
                  onClick={() => setModelType("flash")}
                  className={`py-2 rounded-lg font-medium transition-colors ${
                    modelType === "flash"
                      ? "bg-purple-500 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  Nano Banana 2
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading || !prompt.trim()}
              className="w-full bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-colors"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  جاري التوليد...
                </>
              ) : (
                <>
                  <Wand2 className="w-5 h-5" />
                  توليد الصورة
                </>
              )}
            </button>
          </form>
        </div>

        {/* Preview Area */}
        <div className="md:col-span-2">
          <div className="bg-slate-900 rounded-3xl aspect-video flex items-center justify-center relative overflow-hidden border border-slate-800 shadow-xl">
            {isLoading ? (
              <div className="flex flex-col items-center gap-4 text-slate-400">
                <Loader2 className="w-12 h-12 animate-spin text-purple-500" />
                <p className="font-medium animate-pulse">
                  يتم الآن رسم الصورة باستخدام الذكاء الاصطناعي...
                </p>
              </div>
            ) : imageUrl ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full h-full relative group"
              >
                <img
                  src={imageUrl}
                  alt="Generated Medical Image"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <a
                    href={imageUrl}
                    download="medical_image.png"
                    className="bg-white text-slate-900 px-6 py-3 rounded-full font-bold flex items-center gap-2 hover:scale-105 transition-transform"
                  >
                    <Download className="w-5 h-5" />
                    تحميل الصورة
                  </a>
                </div>
              </motion.div>
            ) : (
              <div className="text-slate-500 flex flex-col items-center gap-4">
                <ImageIcon className="w-16 h-16 opacity-50" />
                <p className="font-medium">الصور المولدة ستظهر هنا</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
