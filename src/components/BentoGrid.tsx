"use client";

import { motion } from "framer-motion";
import { Zap, BookOpen, Users, Eye, HelpCircle } from "lucide-react";

export default function BentoGrid() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  return (
    <section id="features" className="py-28 bg-[#121212] border-t border-neutral-900 relative">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        
        {/* Header (The Breath Rule: spacious layouts) */}
        <div className="text-center max-w-3xl mx-auto mb-24 space-y-4">
          <h2 className="font-prompt text-xs font-semibold tracking-widest text-[#FF4B3E] uppercase">
            COMMUNICATION FRAMEWORK
          </h2>
          <p className="font-prompt text-3xl font-extrabold tracking-tight text-[#FAFAFA] sm:text-4xl md:text-5xl">
            สื่อสารอย่างมีพลังด้วยวิถีประชาสังคม
          </p>
          <p className="font-sarabun text-neutral-400 text-base sm:text-lg leading-relaxed">
            เรานำกรอบการวิเคราะห์พฤติกรรมและการรับรู้ทางปัญญามาใช้แปลงนโยบาย ประเด็นเชิงโครงสร้าง หรือเรื่องราวสังคมที่ยากและซับซ้อน ให้เกิดการตระหนักรู้และสร้างการเปลี่ยนแปลงจริง
          </p>
        </div>

        {/* Bento Grid (Signal 39: Rule of Three) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 gap-8 lg:grid-cols-12"
        >
          
          {/* Card 1: ATTENTION ENGINEERING (Spans 6) */}
          <motion.div
            variants={cardVariants}
            className="glow-card rounded-3xl p-8 flex flex-col justify-between overflow-hidden min-h-[380px] lg:col-span-6"
          >
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FF4B3E]/10 text-[#FF4B3E] mb-6">
                <Zap className="h-5.5 w-5.5" />
              </div>
              <h3 className="font-prompt text-xl font-bold text-[#FAFAFA] tracking-wide mb-3">
                ATTENTION ENGINEERING
              </h3>
              <p className="font-sarabun text-sm text-neutral-400 leading-relaxed">
                ออกแบบ 3 วินาทีแรกให้คนหยุดฟีดเพื่อหันมาสนใจปัญหาเชิงสังคม สื่อสารประเด็นความเดือดร้อนด้วยความเคารพสิทธิและศักดิ์ศรีความเป็นมนุษย์ (Empathetic Hook)
              </p>
            </div>

            {/* Inner Graphic */}
            <div className="mt-8 bg-neutral-950/60 rounded-2xl p-4.5 border border-neutral-900/80">
              <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] font-mono text-[#FF4B3E] font-bold tracking-wider">EMPATHETIC HOOK TIME</span>
                <span className="text-[10px] font-mono text-neutral-500">ENGAGEMENT FOCUS: 0-3s</span>
              </div>
              <div className="relative h-6 bg-neutral-900 rounded-lg overflow-hidden flex">
                <div className="w-[30%] bg-gradient-to-r from-[#FF4B3E] to-[#FF4B3E]/80 h-full flex items-center justify-center text-[9px] font-mono font-bold text-white tracking-widest">
                  EMPATHY HOOK
                </div>
                <div className="w-[70%] bg-neutral-800/30 h-full flex items-center justify-center text-[9px] font-mono text-neutral-600">
                  PROBLEM ANALYSIS
                </div>
                <motion.div
                  animate={{ left: ["0%", "100%", "0%"] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                  className="absolute top-0 bottom-0 w-0.5 bg-white z-10"
                />
              </div>
              <p className="text-[9px] text-neutral-500 mt-2.5 font-sarabun text-right">
                *รักษาสัดส่วนผู้รับชมจนจบเพิ่มขึ้น 2.8 เท่า เมื่อนำเสนอปัญหาอย่างโปร่งใสโดยไม่เน้นความรุนแรง
              </p>
            </div>
          </motion.div>

          {/* Card 2: COGNITIVE CLARITY (Spans 6) */}
          <motion.div
            variants={cardVariants}
            className="glow-card rounded-3xl p-8 flex flex-col justify-between overflow-hidden min-h-[380px] lg:col-span-6"
          >
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FF4B3E]/10 text-[#FF4B3E] mb-6">
                <BookOpen className="h-5.5 w-5.5" />
              </div>
              <h3 className="font-prompt text-xl font-bold text-[#FAFAFA] tracking-wide mb-3">
                COGNITIVE CLARITY
              </h3>
              <p className="font-sarabun text-sm text-neutral-400 leading-relaxed">
                ย่อยเอกสารนโยบาย งานวิจัย หรือข้อมูลความเหลื่อมล้ำที่หนาเตอะ ให้เป็นสรุปสารคดีสั้นกระชับ เล่าอย่างเป็นระบบ ตัดช่วงที่เวิ่นเว้อออกทั้งหมดเพื่อให้สาระสำคัญสื่อถึงสมองคนฟังทันที
              </p>
            </div>

            {/* Inner Graphic */}
            <div className="mt-8 h-32 bg-neutral-950/60 rounded-2xl p-4 border border-neutral-900/80 flex flex-col justify-between">
              <span className="text-[10px] font-mono text-neutral-500">INFORMATION RETENTION RATE (%)</span>
              <div className="relative flex-1 flex items-end justify-between gap-1 mt-2">
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 50" preserveAspectRatio="none">
                  {/* Flat text report */}
                  <motion.path
                    d="M 0 15 Q 35 45 100 48"
                    fill="none"
                    stroke="#404040"
                    strokeWidth="1.5"
                  />
                  {/* Video format */}
                  <motion.path
                    d="M 0 8 Q 45 12 100 22"
                    fill="none"
                    stroke="#FF4B3E"
                    strokeWidth="2"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.3 }}
                  />
                </svg>
                <div className="flex justify-between w-full text-[8px] text-neutral-500 font-mono mt-1 z-10 pt-8">
                  <span>START</span>
                  <span className="text-[#FF4B3E]">VIDEO EXPLAINER (84%)</span>
                  <span>TEXT REPORT (18%)</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 3: CIVIC ACTION & AMPLIFICATION (Spans 12) */}
          <motion.div
            variants={cardVariants}
            className="glow-card rounded-3xl p-8 flex flex-col justify-between overflow-hidden min-h-[380px] lg:col-span-12"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FF4B3E]/10 text-[#FF4B3E] mb-6">
                  <Users className="h-5.5 w-5.5" />
                </div>
                <h3 className="font-prompt text-xl font-bold text-[#FAFAFA] tracking-wide mb-3">
                  CIVIC ACTION & AMPLIFICATION
                </h3>
                <p className="font-sarabun text-sm text-neutral-400 leading-relaxed">
                  เป้าหมายสุดท้ายไม่ใช่แค่ยอดผู้ติดตาม แต่คือการผลักดันให้เกิดเครือข่ายแนวร่วม (Alliance Network) การรวบรวมรายชื่อรณรงค์ การเข้าร่วมอาสาสมัคร หรือการร่วมบริจาคสนับสนุนความเคลื่อนไหวทางสังคม
                </p>
              </div>

              {/* Conversion dashboard mockup but for NGOs */}
              <div className="lg:col-span-7 bg-neutral-950/60 rounded-2xl p-5 border border-neutral-900/80 w-full">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] font-mono text-neutral-500">CIVIC ENGAGEMENT METRICS</span>
                  <span className="text-[10px] font-mono text-[#FF4B3E] font-bold">ORGANIC REACH INDEX</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="border-r border-neutral-900 pr-2">
                    <span className="text-[9px] text-neutral-500 font-prompt">การแชร์และบอกต่อประเด็น</span>
                    <div className="flex items-baseline gap-1.5 mt-1.5">
                      <span className="text-xl font-bold text-[#FAFAFA] font-prompt">+342%</span>
                      <Users className="h-4 w-4 text-[#FF4B3E]" />
                    </div>
                  </div>
                  <div className="border-r border-neutral-900 px-2">
                    <span className="text-[9px] text-neutral-500 font-prompt">การรวบรวมชื่อสนับสนุน</span>
                    <div className="flex items-baseline gap-1.5 mt-1.5">
                      <span className="text-xl font-bold text-[#FAFAFA] font-prompt">86.2K</span>
                      <span className="text-[9px] text-green-500 font-mono">PETITION</span>
                    </div>
                  </div>
                  <div className="pl-2">
                    <span className="text-[9px] text-neutral-500 font-prompt">ผู้ประสงค์เข้าร่วมอาสา</span>
                    <div className="flex items-baseline gap-1.5 mt-1.5">
                      <span className="text-xl font-bold text-[#FAFAFA] font-prompt">3.8K+</span>
                      <span className="text-[9px] text-neutral-400 font-mono">VOLUNTEERS</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
