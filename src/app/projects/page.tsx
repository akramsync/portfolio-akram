"use client";
import { motion } from "framer-motion";
import {  ExternalLink, Code2 } from "lucide-react";

const projects = [
  {
    title: "Fly Delivery",
    description:
      "A comprehensive mobile delivery application developed with Flutter and Node.js. Features real-time delivery tracking, order management, and an intuitive user interface for seamless delivery experiences.",
    tech: [
      "Flutter",
      "Node.js",
      "JavaScript",
      "Firebase",
      "Google Maps API",
      "Real-time Tracking",
    ],

    
    live: "https://play.google.com/store/apps/details?id=tn.flydelivery.client&pcampaignid=web_share",
    image:
      "https://res.cloudinary.com/dom5hc3su/image/upload/v1770565000/Capture_d_%C3%A9cran_2026-02-08_162431_pbnrpl.png",
  },
  {
    title: "GazRadon Quebec",
    description:
      "An internal application for gas monitoring and management. Built with modern web technologies for reliable tracking and reporting of radon levels.",
    tech: [
      "HTML/CSS",
      "JavaScript",
      "PHP",
      "MySQL",
      "Bootstrap",
      "Responsive Design",
    ],
    live: "https://gazradonquebec.com",
    image:
      "https://res.cloudinary.com/dom5hc3su/image/upload/v1770565002/Capture_d_%C3%A9cran_2026-02-08_162111_m6of2x.png",
  },
  {
    title: "GPS Auto 24",
    description:
      "A GPS tracking application for vehicle and asset monitoring. Designed and implemented tracking features to optimize location accuracy and user-friendly interface.",
    tech: ["Flutter", "Node.js", "GPS API", "Firebase", "Real-time Updates", "Maps"],
    
    live: "https://play.google.com/store/apps/details?id=tn.gps.auto24&pcampaignid=web_share",
    image:
      "https://res.cloudinary.com/dom5hc3su/image/upload/v1770565002/3_gr7lxv.png",
  },
  {
    title: "Cyber Security Infrastructure",
    description:
      "Designed and audited a multi-domain Active Directory infrastructure with trust relationships, MSSQL trusted links, and AD CS. Performed internal attack surface analysis including LLMNR poisoning and privilege escalation. Hardened the network perimeter using pfSense with VPN tunnels, restricted SSH, and web filtering across LAN/WAN/DMZ zones.",
    tech: [
      "Active Directory", "pfSense", "VPN",
      "AD CS", "MSSQL", "LLMNR", "Network Security",
    ],
    live: "",
    image: "https://res.cloudinary.com/dom5hc3su/image/upload/v1774652335/Infrastructure_de_cybers%C3%A9curit%C3%A9_avanc%C3%A9e_zp8y90.png",
  },
  {
    title: "IoT Climate Monitor",
    description:
      "End-to-end IoT system for real-time temperature and humidity monitoring in refrigerated trucks, poultry buildings, and large farms. Developed the full stack: embedded firmware on Arduino sensors, a Node.js backend for data ingestion, and a Flutter mobile app for live visualization and alerts. Currently seeking sponsors to scale to production.",
    tech: [
      "Flutter", "Node.js", "Arduino",
      "IoT", "Sensors", "Embedded Systems", "Hardware",
    ],
    live: "https://github.com/akramsync/pfe",
    image: "https://res.cloudinary.com/dom5hc3su/image/upload/v1774652615/ChatGPT_Image_28_mars_2026_00_03_15_rrcpth.png",
  },
  {
    title: "Shotzfilm",
    description:
      "Designed and developed a full e-commerce website for a film and photography brand based in Germany. Custom WordPress theme, structured product catalog, and checkout optimization for an international customer base.",
    tech: ["WordPress", "WooCommerce", "E-commerce", "UI/UX"],
    live: "https://shotzfilm.de/",
    image: "https://res.cloudinary.com/dom5hc3su/image/upload/v1774652456/Capture_d_%C3%A9cran_2026-03-28_000029_zbgjcz.png",
  },
  {
    title: "Kris Translation",
    description:
      "Built a professional e-commerce website for a translation services company. Service catalog pages, a quote request flow, and a clean multilingual-ready layout tailored to a professional services audience.",
    tech: ["WordPress", "WooCommerce", "E-commerce", "Multilingual"],
    live: "https://kristranslation.com/",
    image: "https://res.cloudinary.com/dom5hc3su/image/upload/v1774652457/Capture_d_%C3%A9cran_2026-03-27_235925_uhohig.png",
  },
];

export default function ProjectsPage() {
  return (
    <section id="projects" className="py-24">
      <div className=" mx-auto">
        <div className="flex items-center gap-4 mb-16">
          <h2 className="text-4xl font-bold text-brand">Projects</h2>
          <div className="h-[1px] bg-brand/20 flex-grow" />
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group relative bg-gradient-to-br from-emerald-500/20 to-transparent backdrop-blur-sm border border-brand/30 rounded-2xl overflow-hidden "
            >
              {/* Image Container */}
              <div className="relative h-64 w-full overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                />
              </div>
              {/* Content */}
              <div className="p-4 md:p-8">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold group-hover:text-brand transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex gap-4">
                    <a
                      
                      target="_blank"
                      title="view code"
                      className="hover:text-brand transition-colors"
                    >
                      
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      title="live demo"
                      className=" hover:text-brand transition-colors"
                    >
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>

                <p className="mb-6 text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t, idx) => (
                    <motion.span
                      key={t}
                      initial={{ opacity: 0, y: 50 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: idx * 0.1 }}
                      whileHover={{ scale: 1.05 }}
                      className="text-[10px] uppercase tracking-wider font-mono px-3 py-1 rounded-full bg-brand/5 border border-brand/20 text-brand cursor-default"
                    >
                      {t}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* GitHub Call to Action */}
        <div className="mt-20 text-center">
          <p className="mb-4">Want to see more?</p>
          <motion.a
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            whileHover={{ scale: 1.05 }}
            href="https://github.com/akramsync"
            target="_blank"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-brand/30 hover:border-brand/50 hover:bg-gradient-to-br from-emerald-500/20 to-transparent backdrop-blur-sm transition-all"
          >
            <Code2 size={18} className="text-brand" />
            <span>Archive on GitHub</span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
