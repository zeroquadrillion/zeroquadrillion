import { useState, FormEvent } from "react";
import { Send, CornerDownRight, CheckCircle2, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function ContactFooter() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [inquiry, setInquiry] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;
    
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setName("");
      setEmail("");
      setInquiry("");
    }, 5000);
  };

  return (
    <footer id="contact" className="relative bg-[#0A0A0A] border-t border-white/10 py-16 md:py-28 text-left overflow-hidden">
      


      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Call to action & Links */}
          <div className="lg:col-span-6 space-y-8 text-left">
            <div>
              <motion.p
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, margin: "-10%" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="font-mono text-[10px] sm:text-xs text-[#555] uppercase tracking-widest mb-3"
              >
                // Get in touch
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: "-10%" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
                className="font-serif text-3xl sm:text-5xl md:text-[63px] tracking-tight text-white uppercase leading-[0.95]"
              >
                CONTACT<br />US NOW.
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: "-10%" }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
                className="font-sans text-sm text-[#888] mt-4 max-w-md leading-relaxed"
              >
                Reach out to our teams in New York or Tokyo for general inquiries, support, press, partnerships, or direct collaboration. We are here to help you interface with our media systems and services.
              </motion.p>
            </div>

            {/* Social credentials */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10 font-mono text-xs max-w-sm">
              <a
                href="#works"
                className="group flex items-center justify-between p-3 border border-white/10 rounded bg-[#111111]/40 hover:bg-[#111111]/85 transition-all"
              >
                <span className="text-[#888] group-hover:text-white">Selected Works</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#555] group-hover:text-white" />
              </a>
              <a
                href="#services"
                className="group flex items-center justify-between p-3 border border-white/10 rounded bg-[#111111]/40 hover:bg-[#111111]/85 transition-all"
              >
                <span className="text-[#888] group-hover:text-white">Our Services</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#555] group-hover:text-white" />
              </a>
            </div>

            {/* Address specs */}
            <div className="space-y-3 pt-6 border-t border-white/10 font-mono text-[11px] text-[#555] uppercase tracking-wider max-w-md">
              <div className="flex items-center gap-2">
                <CornerDownRight className="w-3.5 h-3.5 text-[#555]" />
                <span>Headquarters: 298 Mercer St, New York, NY 10003</span>
              </div>
              <div className="flex items-center gap-2">
                <CornerDownRight className="w-3.5 h-3.5 text-[#555]" />
                <span>Tokyo Office: 2-3 Shibu-ku, Tokyo 150-0002</span>
              </div>
              <div className="flex items-center gap-2">
                <CornerDownRight className="w-3.5 h-3.5 text-[#555]" />
                <span>Email: holdings@zeroquadrillion.com</span>
              </div>
            </div>
          </div>

          {/* Right Column: Inquiry Input form */}
          <div className="lg:col-span-6 w-full">
            <div className="relative p-6 sm:p-10 border border-white/10 bg-[#111111] rounded-lg shadow-xl">
              
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    id="contact-form"
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6 text-left"
                  >
                    <div className="space-y-1 block">
                      <label className="font-mono text-[10px] text-[#555] uppercase tracking-widest block font-bold">
                        Full Name *
                      </label>
                      <input
                        id="contact-name-input"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full bg-[#0A0A0A] border border-white/10 focus:border-white text-sm text-white px-4 py-3 rounded outline-none transition-colors font-mono placeholder:text-neutral-600"
                      />
                    </div>

                    <div className="space-y-1 block">
                      <label className="font-mono text-[10px] text-[#555] uppercase tracking-widest block font-bold">
                        Email Address *
                      </label>
                      <input
                        id="contact-email-input"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john@example.com"
                        className="w-full bg-[#0A0A0A] border border-white/10 focus:border-white text-sm text-white px-4 py-3 rounded outline-none transition-colors font-mono placeholder:text-[#555]"
                      />
                    </div>

                    <div className="space-y-1 block">
                      <label className="font-mono text-[10px] text-[#555] uppercase tracking-widest block font-bold">
                        Message (Optional)
                      </label>
                      <textarea
                        id="contact-message-input"
                        rows={4}
                        value={inquiry}
                        onChange={(e) => setInquiry(e.target.value)}
                        placeholder="How can we help you? Write your message here..."
                        className="w-full bg-[#0A0A0A] border border-white/10 focus:border-white text-sm text-white px-4 py-3 rounded outline-none transition-colors font-mono placeholder:text-[#555] resize-none"
                      />
                    </div>

                    <button
                      id="contact-submit-btn"
                      type="submit"
                      className="w-full py-4 px-6 bg-white text-[#0A0A0A] hover:bg-[#E5E5E5] active:scale-98 text-xs font-mono uppercase tracking-widest font-bold flex items-center justify-center gap-2 rounded transition-all duration-300 pointer-events-auto shadow"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Send Message</span>
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-16 text-center space-y-4 flex flex-col items-center justify-center"
                  >
                    <CheckCircle2 className="w-12 h-12 text-green-500" />
                    <h3 className="font-serif text-lg text-white uppercase tracking-wider block">
                      Message Sent Successfully
                    </h3>
                    <p className="font-sans text-sm text-[#888] max-w-sm mx-auto leading-relaxed">
                      Thank you, <span className="font-bold text-white">{name}</span>. We've received your query. Our team will read your message and respond shortly.
                    </p>
                    <div className="pt-4 font-mono text-[10px] text-[#555] uppercase">
                      MESSAGE TRANSMITTED SECURELY
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

        {/* Real Bottom Footer details */}
        <div className="border-t border-white/10 pt-10 mt-16 flex flex-col md:flex-row justify-between items-center font-mono text-[10px] text-[#555] tracking-widest gap-4">
          <span>© 2026 ZEROQUADRILLION® HOLDINGS GROUP // SYSTEM SECURED</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <span>/</span>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            <span>/</span>
            <a href="#" className="hover:text-white transition-colors">Behance</a>
            <span>/</span>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
          </div>
          <span>BUILT BEYOND EXECUTION</span>
        </div>

      </div>

    </footer>
  );
}
