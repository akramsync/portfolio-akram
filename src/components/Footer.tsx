"use client";
import { motion } from "framer-motion";
import { Github, Linkedin, ArrowUp, Terminal } from "lucide-react";

const socialLinks = [
  { id: 1, icon: Github, link: "https://github.com/akramsync" },
  {
    id: 2,
    icon: Linkedin,
    link: "https://www.linkedin.com/in/akram-ben-ali-a9b66b253/",
  },
  // Twitter removed per request
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-12 px-6 border-t border-brand ">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        {/* Copyright */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="flex items-center gap-2 text-brand font-bold text-xl">
            <Terminal size={20} />
            <span>Akram.dev</span>
          </div>
          <p className=" text-sm font-mono">
            © {new Date().getFullYear()} Designed & Built by Akram Ben Ali
          </p>
        </div>

        {/* Social Links */}
        <div className="flex gap-6">
          {socialLinks.map((item) => {
            const Icon = item.icon;
            return (
              <motion.a
                key={item.id}
                href={item.link}
                target="_blank"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: item.id * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="border-b border-b-2 cursor-pointer p-2"
              >
                <Icon size={22} className="text-brand " />
              </motion.a>
            );
          })}
        </div>

        {/* Back to Top */}
        <button
          onClick={scrollToTop}
          className="group flex items-center gap-2 hover:text-brand transition-colors text-sm font-mono cursor-pointer"
        >
          Back to top
          <div className="p-2 rounded-full hover:bg-gradient-to-br from-emerald-500/20 to-transparent backdrop-blur-sm border border-brand/30 group-hover:border-brand/50 transition-all">
            <ArrowUp size={16} />
          </div>
        </button>
      </div>
    </footer>
  );
}
