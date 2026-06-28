"use client";

import { motion } from "framer-motion";
import { Eye } from "lucide-react";

interface PortfolioItem {
  id: string; // Facebook Reel ID
}

const portfolioItems: PortfolioItem[] = [
  { id: "25098986883132001" },
  { id: "2754875328180204" },
  { id: "795338826279362" },
];

export default function Portfolio() {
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
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  return (
    <section id="portfolio" className="py-24 bg-[#121212] border-t border-neutral-900 relative">
      {/* Background radial soft light */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -z-10 h-72 w-72 rounded-full bg-[#FF4B3E]/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div className="space-y-4 max-w-xl">
            <h2 className="font-prompt text-xs font-semibold tracking-widest text-[#FF4B3E] uppercase">
              CAMPAIGNS & PUBLIC IMPACT
            </h2>
            <p className="font-prompt text-3xl font-extrabold tracking-tight text-[#FAFAFA] sm:text-4xl">
              แคมเปญสร้างการเปลี่ยนแปลง
            </p>
            <p className="font-sarabun text-neutral-400 text-sm sm:text-base">
              วิดีโอผลงานจริงจากระบบแคมเปญของเรา สามารถกดเพื่อเล่นวิดีโอและฟังเสียงได้โดยตรงจากเครื่องเล่นด้านล่าง
            </p>
          </div>
          
          <div className="flex items-center gap-2 text-xs font-semibold text-neutral-400 border border-neutral-800 rounded-full px-4 py-2 bg-neutral-900/50 backdrop-blur-sm self-start md:self-auto font-prompt">
            <Eye className="h-4.5 w-4.5 text-[#FF4B3E]" />
            การเข้าถึงประเด็นกว่า 12,000,000+ ครั้ง
          </div>
        </div>

        {/* Smartphone Grid (3-Column Layout - Signal 39 Rule of Three) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-items-center"
        >
          {portfolioItems.map((item) => {
            return (
              <motion.div
                key={item.id}
                variants={cardVariants}
                className="relative w-full max-w-[280px] aspect-[9/16] rounded-[32px] border border-neutral-800 bg-[#121212] p-1.5 shadow-xl hover:shadow-2xl transition-all duration-300 hover:border-neutral-700/80 group"
              >
                {/* Internal Mock Screen */}
                <div className="relative h-full w-full overflow-hidden rounded-[26px] bg-black glare-effect">
                  
                  {/* Real Embedded Facebook Video Player */}
                  <iframe
                    src={`https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F${item.id}&show_text=0&t=0`}
                    className="w-full h-full border-none overflow-hidden"
                    scrolling="no"
                    frameBorder="0"
                    allowFullScreen={true}
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  />

                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
