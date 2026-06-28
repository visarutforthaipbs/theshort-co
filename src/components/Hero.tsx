"use client";

import { useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import { Play, Sparkles } from "lucide-react";

export default function Hero() {
  const [timecode, setTimecode] = useState("00:00:00");
  const [batteryLevel, setBatteryLevel] = useState(100);

  // Timecode simulation (MM:SS:CS)
  useEffect(() => {
    let minutes = 0;
    let seconds = 0;
    let centiseconds = 0;

    const interval = setInterval(() => {
      centiseconds += 8; // fast counting for high-fidelity look
      if (centiseconds >= 100) {
        seconds += 1;
        centiseconds = 0;
      }
      if (seconds >= 60) {
        minutes += 1;
        seconds = 0;
      }

      const mStr = minutes.toString().padStart(2, "0");
      const sStr = seconds.toString().padStart(2, "0");
      const cStr = centiseconds.toString().padStart(2, "0");

      setTimecode(`${mStr}:${sStr}:${cStr}`);
    }, 80);

    return () => clearInterval(interval);
  }, []);

  // Battery simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setBatteryLevel((prev) => (prev > 10 ? prev - 1 : 100));
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden pt-20 pb-24 md:pt-32 md:pb-36 radial-grid">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-8">
          
          {/* Left Column: Heading and CTAs */}
          <div className="text-center lg:col-span-7 lg:text-left space-y-8">
            {/* Tag/Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#FF4B3E]/30 bg-[#FF4B3E]/10 px-4 py-1.5 text-xs font-semibold tracking-wider uppercase text-[#FF4B3E] font-prompt"
            >
              <Sparkles className="h-3.5 w-3.5" />
              ADVOCACY & CIVIC IMPACT
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-prompt text-4xl font-extrabold tracking-tight text-[#FAFAFA] sm:text-5xl md:text-6xl leading-[1.15]"
            >
              เราสร้างระบบวิดีโอสั้น <br />
              เพื่อส่งเสียงภาคพลเมือง <br className="hidden md:inline" />
              และ<span className="text-[#FF4B3E]">ขับเคลื่อนสังคม</span>
            </motion.h1>

            {/* Sub-headline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-sarabun text-lg sm:text-xl text-neutral-400 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              "คุณเก็บข้อมูลภาคสนาม... ที่เหลือให้เป็นบทบาทการสื่อสารของเรา" <br />
              ช่วยย่อยนโยบายซับซ้อน ปลดล็อกความตระหนักรู้ของสาธารณะ และเปลี่ยนแรงขับเคลื่อนเป็นแนวร่วมพัฒนาสังคมอย่างแท้จริง
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start"
            >
              <a
                href="#pricing"
                className="glow-button w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-[#FF4B3E] px-8 py-4 text-base font-semibold text-[#FAFAFA] hover:bg-[#ff3526] transition-all font-sarabun"
              >
                ปรึกษาแผนแคมเปญ
              </a>
              <a
                href="#portfolio"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border border-neutral-800 bg-[#121212] px-8 py-4 text-base font-semibold text-[#FAFAFA] hover:border-neutral-700 hover:bg-neutral-900 transition-all font-sarabun"
              >
                ดูแคมเปญรณรงค์
              </a>
            </motion.div>
          </div>

          {/* Right Column: Interactive recording interface */}
          <div className="flex justify-center lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="relative aspect-[9/16] w-full max-w-[320px] rounded-3xl border border-neutral-800 bg-neutral-950 p-2 shadow-2xl"
            >
              {/* Internal phone screen outline */}
              <div className="relative h-full w-full overflow-hidden rounded-[22px] bg-neutral-900 glare-effect">
                {/* 1. Camera footage representation (abstract gradients) */}
                <div className="absolute inset-0 bg-radial-gradient -z-10">
                  <div className="absolute top-1/2 left-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-[#FF4B3E]/30 to-purple-900/10 blur-[60px]" />
                </div>

                {/* 2. Recording Info Header */}
                <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4 z-10 text-[10px] font-mono text-[#FAFAFA]">
                  {/* Left: Blinking REC dot */}
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#FF4B3E] animate-ping" />
                    <span className="h-2 w-2 absolute rounded-full bg-[#FF4B3E]" />
                    <span className="font-bold tracking-widest text-[#FF4B3E]">REC</span>
                  </div>

                  {/* Right: Resolution */}
                  <div className="flex items-center gap-1.5 bg-black/40 px-2 py-0.5 rounded backdrop-blur-sm">
                    <span>4K 60FPS</span>
                  </div>
                </div>

                {/* 3. Center Camera Bracket Focus Box */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="relative w-28 h-28">
                    {/* Top-Left Corner */}
                    <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#FAFAFA]/40" />
                    {/* Top-Right Corner */}
                    <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#FAFAFA]/40" />
                    {/* Bottom-Left Corner */}
                    <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#FAFAFA]/40" />
                    {/* Bottom-Right Corner */}
                    <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#FAFAFA]/40" />
                    
                    {/* Small center dot */}
                    <div className="absolute top-1/2 left-1/2 w-1 h-1 -translate-x-1/2 -translate-y-1/2 bg-[#FF4B3E]/60 rounded-full" />
                  </div>
                </div>

                {/* 4. Camera Grid Overlay */}
                <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 pointer-events-none opacity-25">
                  <div className="border-r border-b border-dashed border-neutral-600" />
                  <div className="border-r border-b border-dashed border-neutral-600" />
                  <div className="border-b border-dashed border-neutral-600" />
                  <div className="border-r border-b border-dashed border-neutral-600" />
                  <div className="border-r border-b border-dashed border-neutral-600" />
                  <div className="border-b border-dashed border-neutral-600" />
                  <div className="border-r border-dashed border-neutral-600" />
                  <div className="border-r border-dashed border-neutral-600" />
                  <div className="" />
                </div>

                {/* 5. Center Play Button Overlay representing Video conversion */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FF4B3E] text-white shadow-lg transition-transform duration-300 hover:scale-110 hover:bg-[#ff3526]">
                    <Play className="h-6 w-6 fill-white ml-1" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#FAFAFA]/70 bg-black/60 px-3 py-1 rounded-full backdrop-blur-sm font-prompt">
                    THE CIVIC METHOD
                  </span>
                </div>

                {/* 6. Footer Controls Panel */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 z-10 space-y-3 font-mono text-[10px] text-[#FAFAFA]">
                  {/* Battery and Timecode */}
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-1">
                      <span>BATT {batteryLevel}%</span>
                      <div className="w-6 h-3 border border-white/50 rounded-sm p-0.5 flex items-center">
                        <div className="h-full bg-green-500 rounded-2xs" style={{ width: `${batteryLevel}%` }} />
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-[#FAFAFA]">{timecode}</span>
                  </div>

                  {/* Real-time sound level visualizer */}
                  <div className="flex items-end justify-between h-8 gap-0.5 px-2 bg-black/40 rounded p-1.5 backdrop-blur-sm">
                    {Array.from({ length: 18 }).map((_, i) => {
                      const randomDuration = 0.4 + Math.random() * 0.4;
                      return (
                        <motion.div
                          key={i}
                          animate={{
                            height: ["20%", "95%", "40%", "100%", "10%"],
                          }}
                          transition={{
                            duration: randomDuration,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: i * 0.05,
                          }}
                          className={`w-[4px] rounded-full ${
                            i > 13 ? "bg-red-500" : i > 9 ? "bg-yellow-500" : "bg-[#FF4B3E]"
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>

              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
