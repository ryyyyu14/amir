import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { generateSpeech } from "../services/geminiService";
import { Volume2, VolumeX } from "lucide-react";

interface EinsteinGuideProps {
  message: string;
  autoPlay?: boolean;
}

export default function EinsteinGuide({
  message,
  autoPlay = true,
}: EinsteinGuideProps) {
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    let isMounted = true;
    const fetchAudio = async () => {
      if (!message) return;
      const url = await generateSpeech(message);
      if (isMounted && url) {
        setAudioUrl(url);
      }
    };
    fetchAudio();
    return () => {
      isMounted = false;
    };
  }, [message]);

  useEffect(() => {
    if (audioUrl && autoPlay && !isMuted) {
      if (audioRef.current) {
        audioRef.current
          .play()
          .catch((e) => console.error("Audio play failed:", e));
        setIsPlaying(true);
      }
    }
  }, [audioUrl, autoPlay, isMuted]);

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current
          .play()
          .catch((e) => console.error("Audio play failed:", e));
        setIsPlaying(true);
      }
    }
  };

  return (
    <div className="flex items-end gap-4 relative z-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", bounce: 0.5 }}
        className="bg-white p-5 rounded-3xl rounded-br-none shadow-2xl border border-slate-100 max-w-md relative"
      >
        <p className="text-lg font-bold text-slate-800 leading-relaxed">
          {message}
        </p>

        <button
          onClick={() => setIsMuted(!isMuted)}
          className="absolute -top-4 -left-4 bg-white p-3 rounded-full shadow-lg hover:bg-slate-50 transition-colors border border-slate-100"
        >
          {isMuted ? (
            <VolumeX className="w-5 h-5 text-slate-400" />
          ) : (
            <Volume2 className="w-5 h-5 text-emerald-500" />
          )}
        </button>
      </motion.div>

      {/* Einstein Avatar */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        className="w-28 h-28 shrink-0 relative"
      >
        <div className="w-full h-full bg-amber-100 rounded-full overflow-hidden border-4 border-white shadow-xl flex items-center justify-center relative">
          <img
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Einstein&hair=SilverGray&facialHair=MoustacheMagnum&clothes=BlazerShirt&eyes=Happy&mouth=Smile&skinColor=Light"
            alt="Einstein"
            className="w-[120%] h-[120%] object-cover mt-4"
          />
        </div>
      </motion.div>

      {audioUrl && (
        <audio
          ref={audioRef}
          src={audioUrl}
          onEnded={() => setIsPlaying(false)}
          className="hidden"
        />
      )}
    </div>
  );
}
