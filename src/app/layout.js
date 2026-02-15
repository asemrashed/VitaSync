import { Geist, Geist_Mono, Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/header/Navbar";
import Footer from "@/components/footer/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata = {
  title: "Care-io | Compassionate Home Care",
  description: "Experience premium medical home care tailored to your family's unique needs.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="mydark" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${manrope.variable} font-display antialiased bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 selection:bg-primary/30`}
      >
        <Navbar/>
        {children}
        <Footer />
      </body>
    </html>
  );
}
