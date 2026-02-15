import Link from "next/link";
import React from "react";
import logo from "../../assets/VitaSync.png";
import Image from "next/image";
import { MdPublic, MdAlternateEmail, MdArrowForward } from "react-icons/md";

function Footer() {
  return (
    <footer className="bg-background-dark border-t border-white/5 pt-20 pb-10 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-20">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <div className="size-10 flex items-center justify-center rounded-lg">
              <Image src={logo} alt="Logo" width={40} height={40} />
            </div>
            <h2 className="text-white text-xl font-extrabold tracking-tight">
              Care-io
            </h2>
          </div>
          <p className="text-slate-500 leading-relaxed">
            Professional, heart-centered home care for every stage of life.
            Available 24/7 across the nation.
          </p>
          <div className="flex gap-4">
            <Link
              href="#"
              className="size-10 rounded-full bg-surface-dark flex items-center justify-center text-slate-400 hover:text-primary transition-colors"
            >
              <MdPublic />
            </Link>
            <Link
              href="#"
              className="size-10 rounded-full bg-surface-dark flex items-center justify-center text-slate-400 hover:text-primary transition-colors"
            >
              <MdAlternateEmail />
            </Link>
          </div>
        </div>
        <div>
          <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">
            Services
          </h4>
          <ul className="flex flex-col gap-4 text-slate-500 text-sm">
            <li>
                <Link href="#" className="hover:text-primary transition-colors">Infant Nursing</Link>
            </li>
            <li>
                <Link href="#" className="hover:text-primary transition-colors">Elderly Companionship</Link>
            </li>
            <li>
                <Link href="#" className="hover:text-primary transition-colors">Post-Op Recovery</Link>
            </li>
            <li>
                <Link href="#" className="hover:text-primary transition-colors">Dementia Care</Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">
            Company
          </h4>
          <ul className="flex flex-col gap-4 text-slate-500 text-sm">
            <li>
                <Link href="#" className="hover:text-primary transition-colors">About Us</Link>
            </li>
            <li>
                <Link href="#" className="hover:text-primary transition-colors">Our Mission</Link>
            </li>
            <li>
                <Link href="#" className="hover:text-primary transition-colors">Careers</Link>
            </li>
            <li>
                <Link href="#" className="hover:text-primary transition-colors">Contact</Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">
            Stay Updated
          </h4>
          <p className="text-slate-500 text-sm mb-4">
            Join our newsletter for healthcare tips and news.
          </p>
          <div className="flex gap-2">
            <input
              className="bg-surface-dark border-white/10 rounded-xl px-4 py-2 w-full text-white text-sm focus:ring-primary focus:border-primary"
              placeholder="Email address"
              type="email"
            />
            <button className="bg-primary text-white p-2 rounded-xl">
              <MdArrowForward />
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 pt-10 border-t border-white/5">
        <p className="text-slate-600 text-sm">
          © 2024 Care-io Inc. All rights reserved.
        </p>
        <div className="flex gap-8 text-slate-600 text-sm">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;