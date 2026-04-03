import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send, Globe } from "lucide-react";
import { useState, FormEvent } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto min-h-screen">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="font-headline font-black text-5xl md:text-7xl text-text-primary tracking-tighter uppercase mb-6">
          Contact <span className="text-cyber-lime">Us</span>
        </h1>
        <p className="text-text-secondary text-lg max-w-2xl mx-auto font-mono uppercase tracking-widest">
          Global Precision. Local Support. Reach out to our hubs in Guangzhou or Lagos.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Contact Info */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-12"
        >
          <div className="space-y-8">
            <div className="flex items-start gap-6 group">
              <div className="w-12 h-12 bg-cyber-lime/10 rounded-sharp flex items-center justify-center border border-cyber-lime/20 group-hover:bg-cyber-lime/20 transition-colors">
                <MapPin className="text-cyber-lime w-6 h-6" />
              </div>
              <div>
                <h3 className="text-text-primary font-headline font-bold text-xl uppercase mb-2">Guangzhou Hub</h3>
                <p className="text-text-secondary leading-relaxed">
                  Building A, Logistics Park, Baiyun District,<br />
                  Guangzhou, Guangdong, China
                </p>
              </div>
            </div>

            <div className="flex items-start gap-6 group">
              <div className="w-12 h-12 bg-cyber-lime/10 rounded-sharp flex items-center justify-center border border-cyber-lime/20 group-hover:bg-cyber-lime/20 transition-colors">
                <MapPin className="text-cyber-lime w-6 h-6" />
              </div>
              <div>
                <h3 className="text-text-primary font-headline font-bold text-xl uppercase mb-2">Lagos Headquarters</h3>
                <p className="text-text-secondary leading-relaxed">
                  12 Marine Road, Apapa,<br />
                  Lagos, Nigeria
                </p>
              </div>
            </div>

            <div className="flex items-start gap-6 group">
              <div className="w-12 h-12 bg-cyber-lime/10 rounded-sharp flex items-center justify-center border border-cyber-lime/20 group-hover:bg-cyber-lime/20 transition-colors">
                <Phone className="text-cyber-lime w-6 h-6" />
              </div>
              <div>
                <h3 className="text-text-primary font-headline font-bold text-xl uppercase mb-2">Phone Support</h3>
                <p className="text-text-secondary leading-relaxed">+234 (0) 800 SWISS LOG</p>
                <p className="text-text-secondary leading-relaxed">+86 20 1234 5678</p>
              </div>
            </div>

            <div className="flex items-start gap-6 group">
              <div className="w-12 h-12 bg-cyber-lime/10 rounded-sharp flex items-center justify-center border border-cyber-lime/20 group-hover:bg-cyber-lime/20 transition-colors">
                <Mail className="text-cyber-lime w-6 h-6" />
              </div>
              <div>
                <h3 className="text-text-primary font-headline font-bold text-xl uppercase mb-2">Email Inquiries</h3>
                <p className="text-text-secondary leading-relaxed">ops@swisslogistics.com</p>
                <p className="text-text-secondary leading-relaxed">support@swisslogistics.com</p>
              </div>
            </div>
          </div>

          <div className="p-8 bg-surface-container-low rounded-large border border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyber-lime/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
            <h4 className="text-cyber-lime font-mono text-xs uppercase tracking-widest mb-4 flex items-center gap-2">
              <Globe className="w-4 h-4" /> Global Network Status
            </h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-text-secondary text-sm">Guangzhou Terminal</span>
                <span className="text-cyber-lime text-[10px] font-bold uppercase px-2 py-0.5 bg-cyber-lime/10 rounded-sharp">Operational</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-text-secondary text-sm">Lagos Port Access</span>
                <span className="text-cyber-lime text-[10px] font-bold uppercase px-2 py-0.5 bg-cyber-lime/10 rounded-sharp">Operational</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-text-secondary text-sm">Air Freight Corridor</span>
                <span className="text-cyber-lime text-[10px] font-bold uppercase px-2 py-0.5 bg-cyber-lime/10 rounded-sharp">Operational</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-surface-container-low p-8 md:p-12 rounded-large border border-white/5 shadow-2xl"
        >
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-6 py-12">
              <div className="w-20 h-20 bg-cyber-lime rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(204,255,0,0.4)]">
                <Send className="text-on-secondary w-10 h-10" />
              </div>
              <h3 className="text-text-primary font-headline font-bold text-3xl uppercase">Message Sent</h3>
              <p className="text-text-secondary max-w-xs">Our logistics specialists will review your inquiry and respond within 24 hours.</p>
              <button 
                onClick={() => setSubmitted(false)}
                className="text-cyber-lime font-mono text-xs uppercase tracking-widest underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="font-mono text-[10px] uppercase tracking-widest text-text-secondary">Full Name</label>
                  <input 
                    required
                    type="text" 
                    className="w-full bg-background border border-white/10 rounded-standard px-4 py-4 text-text-primary focus:border-cyber-lime focus:ring-0 transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="font-mono text-[10px] uppercase tracking-widest text-text-secondary">Email Address</label>
                  <input 
                    required
                    type="email" 
                    className="w-full bg-background border border-white/10 rounded-standard px-4 py-4 text-text-primary focus:border-cyber-lime focus:ring-0 transition-colors"
                    placeholder="john@company.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="font-mono text-[10px] uppercase tracking-widest text-text-secondary">Subject</label>
                <select className="w-full bg-background border border-white/10 rounded-standard px-4 py-4 text-text-primary focus:border-cyber-lime focus:ring-0 transition-colors appearance-none">
                  <option>General Inquiry</option>
                  <option>Shipping Quote</option>
                  <option>Partnership Opportunity</option>
                  <option>Tracking Assistance</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="font-mono text-[10px] uppercase tracking-widest text-text-secondary">Message</label>
                <textarea 
                  required
                  rows={6}
                  className="w-full bg-background border border-white/10 rounded-standard px-4 py-4 text-text-primary focus:border-cyber-lime focus:ring-0 transition-colors resize-none"
                  placeholder="How can we help with your logistics needs?"
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full kinetic-gradient text-on-secondary py-5 rounded-standard font-black uppercase text-sm tracking-tight shadow-lg hover:shadow-[0_0_20px_rgba(204,255,0,0.4)] transition-all"
              >
                Send Message
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
