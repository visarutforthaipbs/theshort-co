"use client";

import { motion } from "framer-motion";
import { Mail, MessageCircle, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-neutral-900 bg-[#121212] pt-24 pb-12">
      {/* Background radial highlight */}
      <div className="absolute inset-x-0 bottom-0 -z-10 h-96 bg-gradient-to-t from-[#FF4B3E]/5 to-transparent blur-3xl" />

      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Large Brand Tagline */}
        <div className="mb-20 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-prompt text-3xl font-extrabold tracking-tight text-[#FAFAFA] sm:text-5xl md:text-6xl"
          >
            คุณเก็บข้อมูลภาคสนาม... <br className="sm:hidden" />
            <span className="text-[#FF4B3E]">ที่เหลือให้เป็นบทบาทการสื่อสารของเรา</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-6 font-sarabun text-neutral-500 text-base sm:text-lg"
          >
            สร้างระบบวิดีโอรณรงค์สั้นแบบครบวงจร เพื่อขยายเสียงภาคพลเมืองและขับเคลื่อนความตระหนักรู้สังคม
          </motion.p>
        </div>

        {/* Footer Link Grid */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4 md:gap-8 border-b border-neutral-900 pb-16">
          {/* Column 1: Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-1">
              <span className="font-prompt text-lg font-extrabold text-[#FAFAFA]">
                THE SHORT CO
              </span>
              <span className="h-2 w-2 rounded-full bg-[#FF4B3E]"></span>
            </div>
            <p className="font-sarabun text-sm text-neutral-400 leading-relaxed">
              ผู้นำระบบการวางกลยุทธ์ ผลิต และสื่อสารวิดีโอสั้นเชิงประเด็นสำหรับองค์กรประชาสังคมและหน่วยงานไม่แสวงหากำไร
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h3 className="font-prompt text-sm font-bold tracking-wider text-[#FAFAFA] uppercase mb-4">
              งานสื่อสารแคมเปญ
            </h3>
            <ul className="space-y-2.5 font-sarabun text-sm text-neutral-400">
              <li>
                <a href="#features" className="hover:text-[#FF4B3E] transition-colors">
                  กระบวนการทำงาน
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-[#FF4B3E] transition-colors">
                  ผลงานที่ผ่านมา
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-[#FF4B3E] transition-colors">
                  แคมเปญและงบประมาณ
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h3 className="font-prompt text-sm font-bold tracking-wider text-[#FAFAFA] uppercase mb-4">
              ช่องทางติดต่อ
            </h3>
            <ul className="space-y-3 font-sarabun text-sm text-neutral-400">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#FF4B3E]" />
                <a href="mailto:hello@theshort.co" className="hover:text-[#FAFAFA] transition-colors">
                  hello@theshort.co
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 text-[#FF4B3E]" />
                <a href="https://line.me" target="_blank" rel="noreferrer" className="hover:text-[#FAFAFA] transition-colors">
                  Line: @theshortco
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Socials */}
          <div>
            <h3 className="font-prompt text-sm font-bold tracking-wider text-[#FAFAFA] uppercase mb-4">
              ติดตามเรา
            </h3>
            <div className="flex gap-4">
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-900 text-neutral-400 hover:bg-[#FF4B3E] hover:text-[#FAFAFA] transition-all"
                aria-label="YouTube"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.107C19.52 3.5 12 3.5 12 3.5s-7.52 0-9.388.556a3.005 3.005 0 0 0-2.11 2.107C0 8.028 0 12 0 12s0 3.972.502 5.837a3.003 3.003 0 0 0 2.11 2.107C4.48 20.5 12 20.5 12 20.5s7.52 0 9.388-.556a3.005 3.005 0 0 0 2.11-2.107C24 15.972 24 12 24 12s0-3.972-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-900 text-neutral-400 hover:bg-[#FF4B3E] hover:text-[#FAFAFA] transition-all"
                aria-label="Instagram"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright and Scroll-to-top */}
        <div className="mt-12 flex flex-col-reverse items-center justify-between gap-6 sm:flex-row">
          <p className="font-sarabun text-xs text-neutral-500">
            &copy; {new Date().getFullYear()} The Short Co. All rights reserved. | สื่อสารนโยบาย ปลุกการตระหนักรู้ ขับเคลื่อนประชาสังคม
          </p>

          <button
            onClick={scrollToTop}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-800 bg-neutral-950 text-neutral-400 hover:border-[#FF4B3E]/50 hover:text-[#FF4B3E] transition-all"
            aria-label="Scroll to top"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
