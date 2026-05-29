import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Pause, Play, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { Toaster, toast } from 'sonner';

const MESSAGES = [
  "أحبك يا هجيرة ❤️",
  "أنتِ كل حياتي يا أغلى هجيرة ✨",
  "ربي يخليك ليا يا وردة حياتي 🌹",
  "هجيرة، قلبك أطيب قلب شفته في حياتي 💖",
  "نعشقك يا بنت بلادي الغالية 🇩🇿",
  "هجيرة، أنتِ ملكة هذا القلب 👑",
  "ربي يحفظنا لبعضنا يا هجيرة يا عمري 😍",
  "كل دقة في قلبي تقول اسمك: هجيرة 💞"
];

const ROMANTIC_IMAGE = "https://storage.googleapis.com/dala-prod-public-storage/generated-images/33490d3d-ffe8-47cd-95cd-a656ebf8655f/romantic-background-8cd5eb63-1779389620588.webp";

// ✅ الرابط المباشر للأغنية
const ROMANTIC_TRACK = "https://d.uguu.se/SuuNlDCn.mp3";

const FloatingHearts = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: "110vh", opacity: 0, x: `${Math.random() * 100}vw`, scale: 0.5 + Math.random() }}
          animate={{ y: "-10vh", opacity: [0, 1, 1, 0], x: `${(Math.random() - 0.5) * 50 + (i * 7)}vw`, rotate: [0, 45, -45, 0] }}
          transition={{ duration: 10 + Math.random() * 15, repeat: Infinity, delay: Math.random() * 20, ease: "linear" }}
          className="absolute text-red-500/20"
        >
          <Heart size={20 + Math.random() * 30} fill="currentColor" />
        </motion.div>
      ))}
    </div>
  );
};

function App() {
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleHeartClick = () => {
    if (!isPlaying && audioRef.current) {
      audioRef.current.play().catch(err => console.log("Audio play blocked", err));
      setIsPlaying(true);
      toast.success("بدأت الموسيقى.. استمتعي يا هجيرة ✨", { style: { fontFamily: 'Amiri, serif' } });
    }
    setCurrentIndex((prev) => (prev + 1) % MESSAGES.length);
    if (currentIndex === -1) {
      toast("رسالة حب جديدة لكِ يا هجيرة! ❤️", { icon: "✨", style: { fontFamily: 'Amiri, serif' } });
    }
  };

  const toggleMusic = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(err => console.log("Audio play blocked", err));
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-center bg-cover bg-center bg-no-repeat overflow-hidden relative"
      dir="rtl"
      style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('${ROMANTIC_IMAGE}')` }}
    >
      <Toaster position="top-center" richColors />
      <audio ref={audioRef} src={ROMANTIC_TRACK} loop />
      <FloatingHearts />

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 p-8 md:p-12 rounded-[2rem] bg-white/5 backdrop-blur-xl border border-white/20 shadow-[0_0_50px_rgba(0,0,0,0.3)] flex flex-col items-center max-w-md w-[90%] mx-4 text-center"
      >
        <motion.h1
          className="text-6xl md:text-7xl font-bold text-white mb-10 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] font-reem"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          هجيرة
        </motion.h1>

        <div className="relative group cursor-pointer" onClick={handleHeartClick}>
          <motion.div
            className="absolute inset-0 bg-red-600 rounded-full blur-3xl opacity-30 group-hover:opacity-60 transition-opacity"
            animate={{ scale: [1, 1.4, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.button
            whileHover={{ scale: 1.15, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
            className="relative z-20 bg-gradient-to-br from-red-500 via-pink-600 to-rose-700 p-10 rounded-full shadow-[0_0_40px_rgba(239,68,68,0.6)] border-4 border-white/40 group"
          >
            <Heart className="text-white fill-white transition-all duration-300 group-hover:fill-red-50" size={80} />
          </motion.button>
          <motion.div
            className="mt-8 text-white/90 font-medium flex items-center justify-center gap-3 text-lg"
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          >
            <Sparkles size={18} className="text-yellow-400 animate-pulse" />
            <span className="tracking-wide">اضغطي على قلبي يا هجيرة</span>
            <Sparkles size={18} className="text-yellow-400 animate-pulse" />
          </motion.div>
        </div>

        <div className="min-h-[140px] mt-12 flex items-center justify-center w-full bg-black/10 rounded-2xl p-6 border border-white/5">
          <AnimatePresence mode="wait">
            {currentIndex >= 0 ? (
              <motion.p
                key={currentIndex}
                initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                className="text-2xl md:text-3xl text-white font-bold leading-relaxed drop-shadow-md text-center"
              >
                {MESSAGES[currentIndex]}
              </motion.p>
            ) : (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.8 }} className="text-white/60 text-lg italic">
                في انتظار رسالة لكِ...
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      <motion.button
        onClick={toggleMusic}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 p-5 rounded-full bg-white/10 backdrop-blur-xl border border-white/30 text-white hover:bg-white/20 transition-all z-50 shadow-2xl group"
      >
        {isPlaying ? (
          <div className="flex items-center gap-2">
            <Volume2 size={24} className="text-pink-300" />
            <Pause size={24} />
          </div>
        ) : (
          <div className="relative">
            <Play size={24} />
            <div className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 rounded-full animate-ping" />
            <VolumeX size={16} className="absolute -bottom-1 -left-1 text-white/50" />
          </div>
        )}
      </motion.button>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 0.6, y: 0 }}
        transition={{ delay: 1 }}
        className="fixed bottom-8 left-8 text-white/70 text-base font-light italic flex items-center gap-2"
      >
        <Heart size={14} className="fill-red-400 text-red-400" />
        <span>من قلب يحبك دائماً، هجيرة...</span>
      </motion.div>
    </div>
  );
}

export default App;