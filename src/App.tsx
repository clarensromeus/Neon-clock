import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function AsmrClock() {
  const [time, setTime] = useState(new Date());
  const [customTime, setCustomTime] = useState<string>("");
  const [isLive, setIsLive] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      if (isLive) setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, [isLive]);

  const handleSetTime = () => {
    if (!customTime) return;
    const [h, m] = customTime.split(":").map(Number);
    const newDate = new Date(time);
    newDate.setHours(h);
    newDate.setMinutes(m);
    newDate.setSeconds(0);
    newDate.setMilliseconds(0);
    setTime(newDate);
    setIsLive(false);
  };

  const resetLive = () => {
    setCustomTime("");
    setIsLive(true);
  };

  const format = (date: Date) =>
    date.toLocaleTimeString([], { hour12: false });

  const digits = format(time).split("");

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white relative overflow-hidden">

      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-900 via-black to-blue-900 animate-gradient blur-3xl opacity-40" />

      {/* CLOCK */}
      <div className="relative glow">
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 animate-spin-slow blur-md" />

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative bg-black rounded-3xl px-12 py-10 backdrop-blur-xl"
        >
          <div className="flex text-6xl md:text-7xl font-bold tracking-widest">
            {digits.map((char, i) => (
              <AnimatePresence mode="wait" key={i}>
                <motion.span
                  key={char + i}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400"
                >
                  {char}
                </motion.span>
              </AnimatePresence>
            ))}
          </div>

          <p className="text-center mt-3 text-gray-500 text-xs tracking-[0.3em] uppercase">
            {isLive ? "● Live" : "⏸ Paused"}
          </p>
        </motion.div>
      </div>

      {/* CONTROLS — modern glass card */}
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="mt-10 w-[440px] flex flex-col items-center gap-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl px-10 py-7 shadow-2xl"
      >
        <p className="text-xs tracking-widest text-gray-400 uppercase">Set Custom Time</p>

        <input
          type="time"
          value={customTime}
          onChange={(e) => setCustomTime(e.target.value)}
          className="w-full bg-black/60 border border-white/10 text-white text-center text-lg px-5 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
        />

        <div className="flex gap-3 w-full">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleSetTime}
            className="flex-1 py-3 rounded-xl font-semibold bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg shadow-purple-900/40 transition"
          >
            Set Time
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={resetLive}
            className="flex-1 py-3 rounded-xl font-semibold bg-white/10 border border-white/10 hover:bg-white/20 transition"
          >
            ↺ Live
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}