"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, MapPin, Github, Linkedin } from "lucide-react";
import { toast } from "sonner";

export default function ContactPage() {
  const social = [
    {
      id: 1,
      link: "https://github.com/akramsync",
      logo: <Github />,
    },
    {
      id: 2,
      link: "https://www.linkedin.com/in/akram-ben-ali-a9b66b253/",
      logo: <Linkedin />,
    },
    // Twitter removed per request
  ];
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const subject = formData.get("subject") as string;
    const message = formData.get("message") as string;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, subject, message }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success("Message sent! I'll get back to you soon.");
        (e.target as HTMLFormElement).reset();
      } else {
        toast.error(data.error || "Failed to send message. Please try again.");
      }
    } catch (error) {
      toast.error("Network error. Please check your connection.");
      console.error("Error:", error);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className=" mx-auto">
        <div className="flex items-center gap-4 mb-16">
          <h2 className="text-4xl font-bold text-brand">Get In Touch</h2>
          <div className="h-[1px] bg-brand/20 flex-grow" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left Side: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold mb-4 text-brand">
                Let's Chat!
              </h3>
              <p className="leading-relaxed max-w-md">
                Whether you have a question about a project or just want to say
                hi, my inbox is always open. I'll do my best to get back to you!
              </p>
            </div>

            <div className="space-y-6">
              <ContactInfo
                icon={<Mail />}
                label="Email"
                value="akram@tbolba.com"
              />
              <ContactInfo icon={<MapPin />} label="Location" value="Sousse, Tunisia" />
            </div>

            {/* Social Button */}
            <div className="ml-1 flex gap-4 flex-wrap justify-center md:justify-start mb-8 md:mb-0 ">
              {social.map((item) => {
                return (
                  <motion.a
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: item.id * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    key={item.id}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-15 w-15 p-3 rounded-full flex items-center justify-center border border-brand/30 hover:bg-gradient-to-br from-emerald-500/20 to-transparent backdrop-blur-sm font-bold transition-transform duration-300 cursor-pointer hover:text-brand "
                  >
                    {item.logo}
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
          {/* Right Side: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="bg-gradient-to-br from-emerald-500/20 to-transparent backdrop-blur-sm border border-brand/30 p-4 md:p-8 rounded-2xl backdrop-blur-sm"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <InputGroup
                  label="Name"
                  name="name"
                  type="text"
                  placeholder="Enter name"
                  title="Enter name"
                />
                <InputGroup
                  label="Email"
                  name="email"
                  type="email"
                  placeholder="Enter email"
                  title="Enter email 📧 "
                />
              </div>
              <InputGroup
                label="Subject"
                name="subject"
                type="text"
                placeholder="Enter subject"
                title="Enter subject "
              />

              <div className="flex flex-col gap-2">
                <label className="text-xs font-mono uppercase text-brand tracking-widest ml-1">
                  Message
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  title="Enter Message 💬"
                  className="w-full bg-brand/10 border border-brand/30 rounded-xl p-4 focus:border-brand/50 focus:ring-1 focus:ring-brand/50 outline-none transition-all resize-none"
                />
              </div>
              {/* Submit button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-brand text-black font-bold rounded-xl flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {isSubmitting ? (
                  "Sending..."
                ) : (
                  <>
                    Send Message <Send size={18} />
                  </>
                )}
              </button>
            </form>
            <p className="mt-4 text-sm opacity-70">
              ✅ Your messages are sent directly to <strong>akram@tbolba.com</strong> using SendGrid. You will receive a confirmation email immediately.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* Helper Components */
// Input : Name, Email, Subject.
function InputGroup({ label, name, type, placeholder, title }: any) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-xs font-mono uppercase text-brand tracking-widest ml-1">
        {label}
      </label>
      <input
        required
        type={type}
        name={name}
        placeholder={placeholder}
        title={title}
        className="bg-brand/10 border border-brand/30 rounded-xl p-4 focus:border-brand/50 focus:ring-1 focus:ring-brand/50 outline-none transition-all"
      />
    </div>
  );
}
// Contact info
function ContactInfo({ icon, label, value }: any) {
  return (
    <div className="flex items-center gap-4">
      <div className="p-3 bg-brand/10 text-brand rounded-lg">{icon}</div>
      <div>
        <p className="text-xs text-brand font-mono uppercase tracking-widest">
          {label}
        </p>
        <a href={`mailto:${value}`} className="font-medium">
          {value}
        </a>
      </div>
    </div>
  );
}
