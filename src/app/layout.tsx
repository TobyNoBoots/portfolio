import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk, Yuji_Boku } from "next/font/google";
import "./globals.css";
import AnimatedCity from "@/components/AnimatedCity";
import Nav from "@/components/Nav";

const yujiBoku = Yuji_Boku({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "TobyNoBoots",
  description: "toby sans boots~",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.className} antialiased bg-mainLight dark:bg-mainDark dark:text-white `}
      >
        <Nav />
        <div className="flex flex-col max-w-3xl mx-auto px-4 py-8 leading-7 text-center overflow-x-hidden">
          {children}
        </div>
        <AnimatedCity />
        <div className="bg-linear-to-t to-secondaryLight  from-mainLight dark:to-mainDark dark:from-accentDark fixed bottom-0 left-0 right-0 h-screen pointer-events-none -z-11"></div>
      </body>
    </html>
  );
}
