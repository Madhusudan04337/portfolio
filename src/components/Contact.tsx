import { useState, useRef } from "react";
import { motion } from "motion/react";
import { MapPin, Mail, Phone, Github, Linkedin, Send, User, Type, MessageSquare, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import emailjs from '@emailjs/browser';

export function Contact() {
  const form = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.current) return;

    setIsSubmitting(true);
    setStatus('idle');

    const formData = new FormData(form.current);
    const templateParams = {
      name: formData.get('name'),
      email: formData.get('email'),
      subject: formData.get('subject'),
      message: formData.get('message'),
    };

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_AUTO_REPLY_TEMPLATE_ID,
        templateParams,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setStatus('success');
      form.current.reset();
    } catch (error) {
      console.error('EmailJS Error:', error);
      setStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <section className="pt-16 pb-0 md:py-24 px-6 bg-zinc-50 relative overflow-x-clip border-t border-zinc-200" id="contact">
      {/* Background ambient gradient glow */}
      <div className="hidden md:block absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-[#5E35B1]/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="hidden md:block absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#4A32A1]/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row gap-8 md:gap-12 items-start">
          {/* Left Column: Header & Info */}
          <div className="lg:w-5/12 space-y-10">
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#5E35B1]/10 border border-[#5E35B1]/20 text-[#5E35B1] text-xs font-mono uppercase tracking-wider font-bold"
              >
                <span className="w-2 h-2 rounded-full bg-[#5E35B1] animate-pulse" />
                Available for projects
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="text-3xl md:text-5xl font-display font-bold text-zinc-900 tracking-tight leading-tight"
              >
                Let's build <br />
                <span className="text-[#4A32A1]">something </span>
                great.
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="text-zinc-600 text-base max-w-md leading-relaxed"
              >
                Have a vision? I have the tools. Reach out and let's turn your ideas into crisp, high-performance digital reality.
              </motion.p>
            </div>

            <div className="space-y-6">
              {[
                { icon: MapPin, label: "Location", value: "Chennai, India" },
                { icon: Mail, label: "Email", value: "madhusudan27102005@gmail.com" },
                { icon: Phone, label: "Phone", value: "+91 9360331266" },
              ].map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.6, delay: 0.08 * idx, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-2xl bg-white border border-zinc-200 flex items-center justify-center shadow-sm group-hover:border-[#4A32A1]/40 group-hover:shadow-[#4A32A1]/10 transition-all duration-300 shrink-0">
                    <item.icon className="w-5 h-5 text-[#5E35B1]" />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 font-bold mb-0.5">
                      {item.label}
                    </p>
                    <p className="text-zinc-900 font-bold text-sm md:text-base">
                      {item.value}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="pt-6 border-t border-zinc-200"
            >
              <p className="text-xs font-mono uppercase tracking-widest text-zinc-500 font-bold mb-4">
                Connect Socially
              </p>
              <div className="flex gap-3">
                <a
                  href="https://github.com/Madhusudan04337"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile"
                  className="w-11 h-11 rounded-xl bg-white border border-zinc-200 flex items-center justify-center text-zinc-600 hover:bg-[#181717] hover:text-white hover:border-[#181717] transition-all duration-300 shadow-sm"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/madhu-sudan-0006a429a/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  className="w-11 h-11 rounded-xl bg-white border border-zinc-200 flex items-center justify-center text-zinc-600 hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2] transition-all duration-300 shadow-sm"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Attached on mobile, elevated card on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:w-7/12 w-full relative"
          >
            <div className="hidden md:block absolute -top-6 -right-6 w-24 h-24 bg-[#5E35B1]/10 rounded-full blur-2xl" />
            <div className="hidden md:block absolute -bottom-6 -left-6 w-32 h-32 bg-[#4A32A1]/10 rounded-full blur-2xl" />

            <div className="relative -mx-6 px-6 pt-8 pb-10 bg-zinc-100/90 rounded-none border-0 shadow-none md:mx-0 md:p-10 md:bg-white md:border md:border-zinc-200 md:rounded-3xl md:shadow-xl">
              <div className="mb-7 md:mb-8">
                <h3 className="text-xl md:text-2xl font-display font-bold text-zinc-900">
                  Send Me a Message
                </h3>
                <div className="h-1 w-10 bg-[#4A32A1] rounded-full mt-3" />
              </div>

              <form ref={form} onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
                  <div className="group relative">
                    <label className="block mb-1.5 ml-1 text-[10px] font-mono uppercase tracking-wider text-zinc-500 font-bold md:mb-0 md:ml-0 md:absolute md:-top-2.5 md:left-4 md:bg-white md:px-2 z-10 transition-colors group-focus-within:text-[#4A32A1]">
                      Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 group-focus-within:text-[#4A32A1] transition-colors" />
                      <input
                        name="name"
                        type="text"
                        required
                        placeholder="John Doe"
                        className="w-full bg-white md:bg-zinc-50/50 border-0 md:border md:border-zinc-200 rounded-2xl pl-12 pr-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400/70 focus:outline-none focus:ring-2 focus:ring-[#4A32A1]/20 md:focus:border-[#4A32A1] transition-all duration-300"
                      />
                    </div>
                  </div>

                  <div className="group relative">
                    <label className="block mb-1.5 ml-1 text-[10px] font-mono uppercase tracking-wider text-zinc-500 font-bold md:mb-0 md:ml-0 md:absolute md:-top-2.5 md:left-4 md:bg-white md:px-2 z-10 transition-colors group-focus-within:text-[#4A32A1]">
                      Email
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 group-focus-within:text-[#4A32A1] transition-colors" />
                      <input
                        name="email"
                        type="email"
                        required
                        placeholder="john@example.com"
                        className="w-full bg-white md:bg-zinc-50/50 border-0 md:border md:border-zinc-200 rounded-2xl pl-12 pr-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400/70 focus:outline-none focus:ring-2 focus:ring-[#4A32A1]/20 md:focus:border-[#4A32A1] transition-all duration-300"
                      />
                    </div>
                  </div>
                </div>

                <div className="group relative">
                  <label className="block mb-1.5 ml-1 text-[10px] font-mono uppercase tracking-wider text-zinc-500 font-bold md:mb-0 md:ml-0 md:absolute md:-top-2.5 md:left-4 md:bg-white md:px-2 z-10 transition-colors group-focus-within:text-[#4A32A1]">
                    Subject
                  </label>
                  <div className="relative">
                    <Type className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 group-focus-within:text-[#4A32A1] transition-colors" />
                    <input
                      name="subject"
                      type="text"
                      required
                      placeholder="Collaboration inquiry"
                      className="w-full bg-white md:bg-zinc-50/50 border-0 md:border md:border-zinc-200 rounded-2xl pl-12 pr-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400/70 focus:outline-none focus:ring-2 focus:ring-[#4A32A1]/20 md:focus:border-[#4A32A1] transition-all duration-300"
                    />
                  </div>
                </div>

                <div className="group relative">
                  <label className="block mb-1.5 ml-1 text-[10px] font-mono uppercase tracking-wider text-zinc-500 font-bold md:mb-0 md:ml-0 md:absolute md:-top-2.5 md:left-4 md:bg-white md:px-2 z-10 transition-colors group-focus-within:text-[#4A32A1]">
                    Message
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute left-4 top-5 w-4 h-4 text-zinc-400 group-focus-within:text-[#4A32A1] transition-colors" />
                    <textarea
                      name="message"
                      required
                      placeholder="Tell me about your project..."
                      className="w-full bg-white md:bg-zinc-50/50 border-0 md:border md:border-zinc-200 rounded-2xl pl-12 pr-4 py-4 text-sm text-zinc-900 placeholder:text-zinc-400/70 focus:outline-none focus:ring-2 focus:ring-[#4A32A1]/20 md:focus:border-[#4A32A1] transition-all duration-300 min-h-[140px] resize-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full group relative overflow-hidden py-4 rounded-2xl font-bold text-sm transition-all duration-300 shadow-lg active:scale-[0.98] cursor-pointer
                    ${status === 'success' ? 'bg-emerald-600' : status === 'error' ? 'bg-red-600' : 'bg-[#4A32A1] hover:bg-[#3D2887]'} text-white`}
                >
                  <div className="relative z-10 flex items-center justify-center gap-3">
                    {isSubmitting ? (
                      <>Processing <Loader2 className="w-4 h-4 animate-spin" /></>
                    ) : status === 'success' ? (
                      <>Message Dispatched <CheckCircle2 className="w-4 h-4" /></>
                    ) : status === 'error' ? (
                      <>Submission Failed <AlertCircle className="w-4 h-4" /></>
                    ) : (
                      <>Send Message <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></>
                    )}
                  </div>
                </button>

                <p className="text-center text-xs text-zinc-400 font-medium">
                  I usually respond within 24 business hours.
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
