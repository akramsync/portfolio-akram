"use client";

import { motion } from "framer-motion";

const educationItems = [
  {
    id: 1,
    degree: "Engineering Cycle in Cyber Security",
    school: "EPI Sousse",
    period: "2024 – 2026",
    status: "In progress",
    field: "Cyber Security",
    fieldStyle: "bg-red-500/10 text-red-400 border border-red-500/20",
    icon: "🎓",
  },
  {
    id: 2,
    degree: "Bachelor — Computer Systems & IoT",
    school: "Higher Institute of Computer Science (ISITCOM)",
    period: "2021 – 2024",
    status: "Graduated",
    field: "IoT / Embedded Systems",
    fieldStyle: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
    icon: "💻",
  },
];

const communityItems = [
  {
    id: 1,
    role: "Technical Lead",
    org: "ISITCOM Google Developer Club",
    description:
      "Led technical workshops and guided members on web and mobile development topics within the Google Developer ecosystem.",
    highlight: true,
  },
  {
    id: 2,
    role: "President",
    org: "IoT Developer Club — ISITCOM",
    description:
      "Founded and led the IoT club, organizing hands-on sessions around Arduino, sensors, and embedded systems for engineering students.",
    highlight: true,
  },
  {
    id: 3,
    role: "Exchange Participant",
    org: "AIESEC International",
    description:
      "Participated in an international exchange program, developing cross-cultural communication and collaboration skills.",
    highlight: false,
  },
  {
    id: 4,
    role: "Volunteer Member",
    org: "Red Crescent Tunisia",
    description:
      "Active volunteer contributing to humanitarian initiatives and community support efforts.",
    highlight: false,
  },
];

const languages = [
  { name: "Arabic", level: "Native", style: "bg-purple-500/10 text-purple-400 border border-purple-500/20" },
  { name: "French", level: "Fluent", style: "bg-blue-500/10 text-blue-400 border border-blue-500/20" },
  { name: "English", level: "Fluent", style: "bg-teal-500/10 text-teal-400 border border-teal-500/20" },
  { name: "German", level: "Basic", style: "bg-white/5 text-white/50 border border-white/10" },
];

export default function Education() {
  return (
    <section id="education" className="py-24 px-4 max-w-7xl mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <h1 className="text-4xl font-bold text-brand">Education & Community</h1>
        <div className="h-[1px] bg-brand/20 flex-grow" />
      </div>
      <motion.div className="flex items-center gap-2 text-brand font-mono mb-4">
        <span>Verified Education & Leadership</span>
      </motion.div>
      <p className="max-w-xl mb-10 text-white/80">
        Formation, engagement associatif, et compétences linguistiques, présentés dans un style cohérent avec la page certifications.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="flex flex-col gap-6">
          <div>
            <p className="text-xs font-medium text-white/30 uppercase tracking-widest mb-4">Formation</p>
            <div className="flex flex-col gap-4">
              {educationItems.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="group relative bg-gradient-to-br from-emerald-500/20 to-transparent backdrop-blur-sm border border-brand/30 rounded-2xl overflow-hidden hover:border-brand/40 transition-all duration-500 p-4"
                >
                  <div className="w-10 h-10 flex-shrink-0 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-lg">
                    {item.icon}
                  </div>
                  <div className="flex flex-col gap-1 min-w-0">
                    <p className="text-sm font-semibold text-white/90 leading-snug">{item.degree}</p>
                    <p className="text-xs text-white/45">{item.school}</p>
                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                      <span className="text-[11px] text-white/30 font-mono">{item.period}</span>
                      <span className="text-white/20">·</span>
                      <span
                        className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${
                          item.status === "In progress"
                            ? "bg-green-500/10 text-green-400 border border-green-500/20"
                            : "bg-white/5 text-white/40 border border-white/10"
                        }`}
                      >
                        {item.status}
                      </span>
                      <span className={`text-[11px] px-2 py-0.5 rounded-full border ${item.fieldStyle}`}>{item.field}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="h-px bg-white/[0.06]" />

          <div>
            <p className="text-xs font-medium text-white/30 uppercase tracking-widest mb-4">Languages</p>
            <div className="flex flex-wrap gap-2">
              {languages.map((lang) => (
                <div
                  key={lang.name}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-sm ${lang.style}`}
                >
                  <span className="font-medium">{lang.name}</span>
                  <span className="opacity-60 text-xs">·</span>
                  <span className="text-xs opacity-75">{lang.level}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <p className="text-xs font-medium text-white/30 uppercase tracking-widest mb-4">Community & Leadership</p>
          <div className="flex flex-col gap-3">
            {communityItems.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="group relative bg-gradient-to-br from-emerald-500/20 to-transparent backdrop-blur-sm border border-brand/30 rounded-2xl overflow-hidden hover:border-brand/40 transition-all duration-500 p-4"
              >
                <div className="flex flex-col items-center pt-1.5 flex-shrink-0">
                  <div className={`w-2 h-2 rounded-full ${item.highlight ? "bg-blue-400" : "bg-white/20"}`} />
                </div>
                <div className="flex flex-col gap-0.5 min-w-0">
                  <p className="text-sm font-semibold text-white/90 leading-snug">{item.role}</p>
                  <p className="text-xs text-white/45">{item.org}</p>
                  <p className="text-xs text-white/40 leading-relaxed mt-1">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
