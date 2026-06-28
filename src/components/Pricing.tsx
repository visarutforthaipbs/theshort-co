"use client";

import { motion } from "framer-motion";
import { Check, Flame, Sparkles, Trophy } from "lucide-react";

interface PricingTier {
  name: string;
  price: string;
  description: string;
  volume: string;
  features: string[];
  isPopular: boolean;
  ctaText: string;
  badge?: string;
  icon: React.ReactNode;
}

export default function Pricing() {
  const tiers: PricingTier[] = [
    {
      name: "Campaign Starter",
      price: "฿18,900",
      description: "เหมาะสำหรับการรณรงค์แคมเปญเฉพาะกิจ หรือประเด็นทางสังคมในระดับท้องถิ่นที่ต้องการผลงานตัดต่อคุณภาพสูง",
      volume: "8 - 10 คลิปประเด็นสั้น / เดือน",
      features: [
        "ตัดต่อวิดีโอสั้นแนวตั้ง (9:16)",
        "โครงสร้างตัดต่อลดภาระการรับรู้ (Cognitive Clarity)",
        "คำบรรยาย (Subtitles) ภาษาไทยถูกต้องตรงจุด",
        "ปรับแต่งเสียงรบกวนและความสว่างของภาพ",
        "แก้งานได้ 2 ครั้งต่อวิดีโอ",
        "ส่งมอบงานวิดีโอใน 3-5 วันทำการ"
      ],
      isPopular: false,
      ctaText: "เริ่มแคมเปญ Starter",
      icon: <Sparkles className="h-5 w-5 text-neutral-400" />
    },
    {
      name: "Advocacy Booster",
      price: "฿34,900",
      description: "เพื่อการรณรงค์ประเด็นสาธารณะ ขยายฐานแนวร่วมพลเมือง และผลักดันนโยบายไปถึงผู้กำหนดการตัดสินใจ",
      volume: "15 - 20 คลิปประเด็นสั้น / เดือน",
      features: [
        "ทุกประโยชน์จากแพ็กเกจ Campaign Starter",
        "ออกแบบประโยคเปิดหัวเรื่อง (Empathetic Hook)",
        "ช่วยขัดเกลาบทพูดเพื่อให้เข้าใจปัญหาเชิงโครงสร้างง่ายขึ้น",
        "คุมสีภาพและการออกแบบกราฟิกให้น่าเชื่อถือ",
        "คำปรึกษาในการสื่อสารประเด็นที่เปราะบางเชิงสังคม",
        "ให้คำแนะนำช่วงเวลาเผยแพร่เพื่อเข้าถึงแนวร่วมที่ดีที่สุด",
        "ลำดับคิวผลิตด่วน (Priority Support)"
      ],
      isPopular: true,
      ctaText: "เริ่มรณรงค์แบบ Booster",
      badge: "POPULAR CHOICE",
      icon: <Flame className="h-5 w-5 text-[#FF4B3E]" />
    },
    {
      name: "Structural Change",
      price: "฿59,900",
      description: "ระบบสนับสนุนการทำงานระดับชาติ วางโครงสร้างกลยุทธ์การสื่อสารเพื่อการปฏิรูปและเปลี่ยนแปลงในระยะยาว",
      volume: "30 คลิป / เดือน (สื่อสารและรายงานต่อเนื่องทุกวัน)",
      features: [
        "ทุกประโยชน์จากแพ็กเกจ Advocacy Booster",
        "ที่ปรึกษาด้าน Campaign & Content Strategy ส่วนตัว",
        "ติดตามและวิเคราะห์ยอดการมีส่วนร่วมทางประชาธิปไตย (Civic Impact)",
        "ออกแบบภาพปกแคมเปญเฉพาะหัวข้อ (Cover Design)",
        "วางคิวลงวิดีโอและช่วยดูแลกล่องข้อความความเห็นเบื้องต้น",
        "ช่วยค้นหาและรวบรวมข้อมูลสนับสนุนจากแหล่งที่น่าเชื่อถือ",
        "แก้งานได้ไม่จำกัดจำนวนครั้งเพื่อความถูกต้องสูงสุดของข้อมูล"
      ],
      isPopular: false,
      ctaText: "เลือกแคมเปญระดับโครงสร้าง",
      icon: <Trophy className="h-5 w-5 text-[#FF4B3E]" />
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-[#121212] border-t border-neutral-900 relative">
      {/* Background accents */}
      <div className="absolute right-0 bottom-1/4 -z-10 h-96 w-96 rounded-full bg-[#FF4B3E]/3 blur-[140px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <h2 className="font-prompt text-xs font-semibold tracking-widest text-[#FF4B3E] uppercase">
            CAMPAIGN SUPPORT
          </h2>
          <p className="font-prompt text-3xl font-extrabold tracking-tight text-[#FAFAFA] sm:text-4xl md:text-5xl">
            เลือกแพ็กเกจที่ตรงเป้าหมายคุณ
          </p>
          <p className="font-sarabun text-neutral-400 text-base sm:text-lg">
            ยินดีต้อนรับสู่บริการทำวิดีโอแคมเปญแบบรายเดือน ไม่ผูกมัดระยะยาว มุ่งเน้นการสร้างผลกระทบทางสังคม (Social Impact)
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:items-stretch">
          {tiers.map((tier, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className={`flex flex-col justify-between rounded-3xl p-8 relative transition-all duration-300 ${
                tier.isPopular
                  ? "bg-[#161616] border-2 border-[#FF4B3E] shadow-[0_0_30px_rgba(255,75,62,0.15)]"
                  : "bg-neutral-900/40 border border-neutral-800"
              }`}
            >
              {/* Popular Badge */}
              {tier.isPopular && tier.badge && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#FF4B3E] text-white text-[10px] font-bold tracking-widest uppercase px-4 py-1.5 rounded-full shadow-lg font-prompt">
                  {tier.badge}
                </span>
              )}

              {/* Card Top */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-prompt text-lg font-bold text-[#FAFAFA]">
                    {tier.name}
                  </span>
                  {tier.icon}
                </div>

                <div className="mb-4">
                  <span className="font-prompt text-3xl font-extrabold text-[#FAFAFA] tracking-tight">
                    {tier.price}
                  </span>
                  <span className="font-sarabun text-xs text-neutral-400"> / เดือน</span>
                </div>

                <p className="font-sarabun text-xs text-neutral-400 mb-6 leading-relaxed">
                  {tier.description}
                </p>

                {/* Video quantity indicator */}
                <div className="bg-[#FF4B3E]/10 border border-[#FF4B3E]/20 text-[#FF4B3E] font-prompt text-xs font-bold text-center py-2.5 rounded-xl mb-8">
                  {tier.volume}
                </div>

                {/* Features Checklist */}
                <ul className="space-y-4 mb-8 font-sarabun text-xs text-neutral-300">
                  {tier.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3">
                      <span className={`h-4.5 w-4.5 rounded-full flex items-center justify-center shrink-0 ${
                        tier.isPopular ? "bg-[#FF4B3E]/20 text-[#FF4B3E]" : "bg-neutral-800 text-neutral-400"
                      }`}>
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Action */}
              <div className="mt-auto">
                <a
                  href={`https://line.me`}
                  target="_blank"
                  rel="noreferrer"
                  className={`w-full inline-flex items-center justify-center rounded-full py-3.5 text-xs font-bold tracking-wider uppercase transition-all duration-300 ${
                    tier.isPopular
                      ? "bg-[#FF4B3E] text-white hover:bg-[#ff3526] glow-button"
                      : "bg-neutral-800 text-neutral-300 hover:bg-neutral-700 hover:text-white"
                  }`}
                >
                  {tier.ctaText}
                </a>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
