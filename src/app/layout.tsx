import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const dbHelvethaica = localFont({
  src: [
    {
      path: "../../public/fonts/dbhelvethaicax-webfont.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/dbhelvethaicaxmed-webfont.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/dbhelvethaicaxbd-webfont.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-db-helvethaica",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Short Co. | สื่อสารนโยบาย ปลุกการตระหนักรู้ ขับเคลื่อนประชาสังคม",
  description: "เราสร้างระบบวิดีโอสั้นเพื่อส่งเสียงของภาคพลเมือง ย่อยนโยบายที่ซับซ้อน และขับเคลื่อนประเด็นสังคมอย่างสร้างสรรค์",
  keywords: ["วิดีโอสั้นเชิงประเด็น", "รณรงค์นโยบาย", "ภาคประชาสังคม", "องค์กรพัฒนาเอกชน", "NGO", "CSO", "สื่อสารนโยบาย", "The Short Co", "ขับเคลื่อนสังคม"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="th"
      className={`${dbHelvethaica.variable} scroll-smooth`}
    >
      <body className="bg-[#121212] text-[#FAFAFA] font-sarabun antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
