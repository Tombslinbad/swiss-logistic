import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { 
  PlaneTakeoff, 
  Ship, 
  Activity, 
  Truck, 
  CheckCircle2, 
  Menu,
  X,
  ArrowRight,
  Globe,
  ShieldCheck,
  Zap
} from "lucide-react";
import { useState, useEffect, FormEvent } from "react";
import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import TrackingPage from "./components/TrackingPage";
import ContactPage from "./components/ContactPage";

const CinematicOverlay = () => (
  <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden">
    <div className="noise-overlay absolute inset-0 opacity-[0.03]"></div>
    <div className="scanline"></div>
  </div>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/");
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
    setIsOpen(false);
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-[#0A192F]/90 backdrop-blur-xl border-b border-white/10 py-3' : 'bg-transparent py-6'}`}>
      <div className="flex justify-between items-center px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xl md:text-2xl font-black text-cyber-lime tracking-tighter uppercase font-headline flex items-center gap-2"
        >
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-cyber-lime rounded-sharp flex items-center justify-center">
              <Globe className="w-5 h-5 text-on-secondary" />
            </div>
            <span className="hidden sm:inline">Swiss Logistics</span>
            <span className="sm:hidden">Swiss</span>
          </Link>
        </motion.div>
        
        <div className="hidden md:flex gap-8 items-center font-headline tracking-tighter uppercase font-bold text-[10px] lg:text-xs">
          <button 
            onClick={() => scrollToSection("services")}
            className="text-text-secondary hover:text-cyber-lime transition-all relative group py-1"
          >
            Services
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyber-lime transition-all duration-300 group-hover:w-full"></span>
          </button>
          <Link 
            to="/tracking"
            className="text-text-secondary hover:text-cyber-lime transition-all relative group py-1"
          >
            Tracking
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyber-lime transition-all duration-300 group-hover:w-full"></span>
          </Link>
          <button 
            onClick={() => scrollToSection("fleets")}
            className="text-text-secondary hover:text-cyber-lime transition-all relative group py-1"
          >
            Fleets
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyber-lime transition-all duration-300 group-hover:w-full"></span>
          </button>
          <Link 
            to="/contact"
            className="text-text-secondary hover:text-cyber-lime transition-all relative group py-1"
          >
            Contact Us
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyber-lime transition-all duration-300 group-hover:w-full"></span>
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden lg:block font-mono text-[10px] uppercase tracking-widest text-text-secondary hover:text-cyber-lime underline transition-all">
            Partner With Us
          </button>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToSection("quote")}
            className="bg-cyber-lime text-on-secondary px-4 md:px-6 py-2 rounded-standard font-black uppercase text-[10px] md:text-xs tracking-tighter hover:shadow-[0_0_20px_rgba(204,255,0,0.4)] transition-all"
          >
            Quote Now
          </motion.button>
          <button className="md:hidden text-text-primary" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-surface-container-low border-b border-white/10 overflow-hidden"
          >
            <div className="p-6 flex flex-col gap-6 font-headline uppercase font-bold text-sm">
              <button className="text-left text-text-secondary hover:text-cyber-lime transition-colors" onClick={() => scrollToSection("services")}>Services</button>
              <Link className="text-text-secondary hover:text-cyber-lime transition-colors" to="/tracking" onClick={() => setIsOpen(false)}>Tracking</Link>
              <button className="text-left text-text-secondary hover:text-cyber-lime transition-colors" onClick={() => scrollToSection("fleets")}>Fleets</button>
              <Link className="text-text-secondary hover:text-cyber-lime transition-colors" to="/contact" onClick={() => setIsOpen(false)}>Contact Us</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const [trackingId, setTrackingId] = useState("");
  const navigate = useNavigate();

  const handleTrack = (e: FormEvent) => {
    e.preventDefault();
    if (trackingId.trim()) {
      navigate("/tracking");
    }
  };

  return (
    <section className="relative min-h-screen flex items-center px-6 md:px-12 overflow-hidden pt-20">
      <motion.div style={{ y: y1 }} className="absolute inset-0 z-0">
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          alt="Futuristic Logistics" 
          className="w-full h-full object-cover opacity-30 grayscale brightness-50"
          referrerPolicy="no-referrer"
          src="https://images.unsplash.com/photo-1494412574743-01947f155f31?auto=format&fit=crop&q=80&w=2000" 
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="max-w-4xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 mb-8 bg-cyber-lime/10 px-4 py-2 rounded-full border border-cyber-lime/20 backdrop-blur-sm"
          >
            <span className="pulse-ripple w-2 h-2 rounded-full bg-cyber-lime"></span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyber-lime">Operational Hubs: Guangzhou & Lagos Online</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="font-headline font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-text-primary tracking-tighter leading-[0.95] mb-10"
          >
            Air or Sea,<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-lime to-cyber-lime-dim">We Lead the Way.</span> <br />
            <span className="text-2xl sm:text-3xl md:text-4xl opacity-80">China to Nigeria. Simplified.</span>
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col gap-10"
          >
            <form onSubmit={handleTrack} className="relative max-w-md group">
              <div className="absolute -inset-1 bg-cyber-lime/20 rounded-standard blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative flex items-center bg-surface-container-low border border-white/10 rounded-standard overflow-hidden">
                <input 
                  type="text" 
                  placeholder="ENTER TRACKING ID (e.g. SW-2026-X)" 
                  value={trackingId}
                  onChange={(e) => setTrackingId(e.target.value)}
                  className="flex-grow bg-transparent border-none text-text-primary font-mono text-sm py-5 px-6 focus:ring-0 placeholder:text-text-secondary/50"
                />
                <button 
                  type="submit"
                  className="bg-cyber-lime text-on-secondary px-8 py-5 font-black uppercase text-xs tracking-tighter hover:bg-cyber-lime-dim transition-colors"
                >
                  Track
                </button>
              </div>
            </form>

            <div className="flex flex-col sm:flex-row gap-8 items-start sm:items-center">
              <motion.button 
                whileHover={{ scale: 1.02, x: 5 }}
                className="kinetic-gradient text-on-secondary px-10 py-5 rounded-standard font-black uppercase text-sm tracking-tight flex items-center gap-3 group"
              >
                Start Shipping
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              <div className="flex flex-col">
                <span className="font-mono text-[10px] text-text-secondary uppercase tracking-widest mb-1">Transit Times</span>
                <span className="font-mono text-xl md:text-2xl text-text-primary font-bold tracking-tighter uppercase">AIR: 3 DAYS | SEA: 28 DAYS</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const KPITicker = () => {
  const stats = [
    { label: "Network Volume", value: "25,000+", sub: "TEUs & AIR PALLETS", icon: <Ship className="w-4 h-4" /> },
    { label: "System Reliability", value: "99.8%", sub: "UPTIME PRECISION", icon: <ShieldCheck className="w-4 h-4" /> },
    { label: "Global Compliance", value: "ISO-2026", sub: "LOGISTICS STANDARD", icon: <Activity className="w-4 h-4" /> },
  ];

  return (
    <section id="fleets" className="bg-surface-container-low border-y border-white/5 py-12 md:py-16 px-6 md:px-12 overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex flex-col gap-3 group cursor-pointer"
          >
            <div className="flex items-center gap-2 text-cyber-lime">
              {stat.icon}
              <span className="font-label text-[10px] uppercase tracking-widest">{stat.label}</span>
            </div>
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-3xl md:text-4xl font-black text-text-primary group-hover:text-cyber-lime transition-colors duration-500">{stat.value}</span>
              <span className="font-label text-xs text-text-secondary uppercase">{stat.sub}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const ValueProps = () => {
  const props = [
    {
      icon: <PlaneTakeoff className="w-10 h-10" />,
      title: "Express Air Freight",
      desc: "Daily departures from Guangzhou. Our dedicated air network ensures your high-priority items reach Lagos with unparalleled speed."
    },
    {
      icon: <Ship className="w-10 h-10" />,
      title: "Ocean Container Lines",
      desc: "Cost-effective sea logistics for bulk cargo. Weekly vessel rotations with guaranteed terminal windows in Apapa and Tin Can ports."
    },
    {
      icon: <Zap className="w-10 h-10" />,
      title: "Hybrid Monitoring",
      desc: "Whether by sky or sea, our unified dashboard provides real-time telemetry from both aircraft transponders and vessel AIS data."
    }
  ];

  return (
    <section id="services" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto scroll-mt-20">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 border border-white/5">
        {props.map((prop, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-background py-16 px-8 group relative overflow-hidden cursor-pointer"
          >
            <div className="absolute inset-0 bg-cyber-lime/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10">
              <div className="mb-8 text-cyber-lime group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                {prop.icon}
              </div>
              <h3 className="font-headline text-2xl font-bold text-text-primary mb-4 group-hover:text-cyber-lime transition-colors">{prop.title}</h3>
              <p className="text-text-secondary leading-relaxed text-sm">{prop.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const KineticWorkflow = () => {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12 bg-surface-container-low relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.h2 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="font-headline text-3xl md:text-5xl font-black tracking-tighter uppercase mb-16 text-text-primary"
        >
          The Swiss Workflow
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Step 1 */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="md:col-span-8 glass-panel rounded-large p-8 md:p-10 flex flex-col justify-between group overflow-hidden relative min-h-[300px] border border-white/5 hover:border-cyber-lime/30 transition-all duration-500"
          >
            <div className="relative z-10">
              <span className="font-mono text-xs text-cyber-lime mb-4 block">01 / CONSOLIDATION</span>
              <h4 className="text-3xl font-bold text-text-primary mb-4">China Hub Processing</h4>
              <p className="max-w-md text-text-secondary">Goods are received at our Guangzhou high-tech facility. Our AI determines the optimal routing—Air or Sea—based on your priority and budget.</p>
            </div>
            <motion.img 
              whileHover={{ scale: 1.1 }}
              alt="Logistics Hub" 
              className="absolute top-0 right-0 w-1/2 h-full object-cover grayscale opacity-10 group-hover:opacity-30 transition-opacity duration-700"
              referrerPolicy="no-referrer"
              src="https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=1000" 
            />
          </motion.div>

          {/* Step 2 */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="md:col-span-4 bg-surface-container-highest rounded-large p-8 md:p-10 flex flex-col gap-6 border border-white/5 hover:border-cyber-lime/30 transition-all duration-500"
          >
            <div className="flex justify-between items-center">
              <span className="font-mono text-xs text-cyber-lime">02 / TRANSIT</span>
              <div className="flex gap-2">
                <PlaneTakeoff className="w-5 h-5 text-cyber-lime" />
                <Ship className="w-5 h-5 text-cyber-lime" />
              </div>
            </div>
            <h4 className="text-2xl font-bold text-text-primary">Dynamic Tracking</h4>
            <div className="flex-grow flex items-center justify-center">
              <div className="w-full h-2 bg-background rounded-full relative overflow-hidden">
                <motion.div 
                  initial={{ width: "0%" }}
                  whileInView={{ width: "66%" }}
                  transition={{ duration: 2, ease: "easeOut" }}
                  className="absolute top-0 left-0 h-full bg-cyber-lime shadow-[0_0_10px_#ccff00]"
                ></motion.div>
              </div>
            </div>
            <p className="text-sm text-text-secondary">Live feeds from our global fleet. Monitor airspeed or nautical knots with sub-meter precision.</p>
          </motion.div>

          {/* Step 3 */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:col-span-5 bg-surface-container-high rounded-large p-8 md:p-10 flex flex-col justify-end border border-white/5 min-h-[250px] hover:border-cyber-lime/30 transition-all duration-500"
          >
            <span className="font-mono text-xs text-cyber-lime mb-2">03 / ARRIVAL</span>
            <h4 className="text-2xl font-bold text-text-primary mb-2">Lagos Port & Air Clear</h4>
            <p className="text-sm text-text-secondary">Accelerated customs clearing for both air cargo and sea containers through our proprietary digital portal.</p>
          </motion.div>

          {/* Step 4 */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 0.98 }}
            className="md:col-span-7 kinetic-gradient rounded-large p-8 md:p-10 flex items-center justify-between group cursor-pointer shadow-xl"
          >
            <div>
              <span className="font-mono text-xs text-on-secondary mb-2 block">04 / DISPATCH</span>
              <h4 className="text-3xl md:text-4xl font-black text-on-secondary tracking-tighter uppercase">FINAL MILE DELIVERY</h4>
            </div>
            <Truck className="w-10 h-10 md:w-12 md:h-12 text-on-secondary group-hover:translate-x-4 transition-transform duration-500" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const VerificationDemo = () => {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 md:gap-20 items-center">
        <div className="lg:w-1/2">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-headline text-4xl md:text-5xl font-black tracking-tighter mb-8 text-text-primary"
          >
            Swiss Precision.<br />African Reach.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-text-secondary text-lg mb-10 leading-relaxed"
          >
            Swiss Logistics brings European operational standards to the China-Nigeria corridor. We utilize OCR label verification and automated weight matching to ensure every cargo, whether in a 40ft container or a small air packet, is perfectly accounted for.
          </motion.p>
          <ul className="space-y-6">
            {[
              "Multi-Modal Logistics Integration",
              "98.2% Seamless Customs Clearance",
              "Comprehensive Air & Sea Insurance"
            ].map((item, i) => (
              <motion.li 
                key={i} 
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="flex items-center gap-4 group"
              >
                <div className="bg-cyber-lime/10 p-1 rounded-sharp group-hover:bg-cyber-lime/20 transition-colors">
                  <CheckCircle2 className="text-cyber-lime w-5 h-5" />
                </div>
                <span className="font-mono text-xs md:text-sm tracking-tighter uppercase text-text-primary">{item}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:w-1/2 w-full"
        >
          <div className="bg-surface-container-low p-6 md:p-8 rounded-large border border-white/5 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-1 h-full bg-cyber-lime group-hover:w-2 transition-all duration-500"></div>
            <div className="flex justify-between items-start mb-12">
              <div>
                <div className="text-[10px] font-mono text-cyber-lime uppercase mb-1">Status Report</div>
                <div className="text-lg md:text-xl font-bold text-text-primary uppercase font-headline">CH-NG-9928-VX</div>
              </div>
              <div className="bg-cyber-lime text-on-secondary px-3 py-1 rounded-sharp text-[10px] font-black uppercase shadow-[0_0_15px_rgba(204,255,0,0.3)]">Fleet Active</div>
            </div>

            <div className="space-y-8">
              {[
                { label: "Freight Type", value: "OCEAN / LCL" },
                { label: "Optical Verification", value: "MATCHED (100%)", highlight: true },
                { label: "Current Coordinates", value: "1.2921° N / 103.8501° E (Malacca)" }
              ].map((row, i) => (
                <div key={i} className="flex flex-col sm:flex-row sm:justify-between border-b border-white/5 pb-4 gap-1">
                  <span className="font-mono text-[10px] text-text-secondary uppercase">{row.label}</span>
                  <span className={`font-mono text-xs md:text-sm font-bold ${row.highlight ? 'text-cyber-lime' : 'text-text-primary'}`}>{row.value}</span>
                </div>
              ))}
            </div>

            <div className="mt-12 p-4 bg-background rounded-sharp border border-white/5">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-1 h-1 bg-cyber-lime rounded-full animate-pulse"></div>
                <div className="font-mono text-[9px] text-cyber-lime uppercase">System Log</div>
              </div>
              <div className="font-mono text-[10px] text-text-secondary leading-tight space-y-1">
                <div>&gt; VESSEL 'SWISS-MARINER' MID-ATLANTIC</div>
                <div>&gt; CONTAINER SEAL VERIFIED BY HUB-SHANGHAI</div>
                <div>&gt; ESTIMATED LAGOS BERTHING: 14 DAYS</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section id="quote" className="bg-surface-container-highest py-24 md:py-32 px-6 md:px-12 text-center relative overflow-hidden scroll-mt-20">
      <motion.div 
        initial={{ scale: 1.1 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 10 }}
        className="absolute inset-0 opacity-10"
      >
        <img 
          alt="Cargo" 
          className="w-full h-full object-cover grayscale"
          referrerPolicy="no-referrer"
          src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=2000" 
        />
      </motion.div>
      <div className="relative z-10 max-w-3xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-black font-headline tracking-tighter text-text-primary mb-8"
        >
          Instant Shipping Quote
        </motion.h2>
        <div className="bg-background/80 backdrop-blur-xl p-8 rounded-large border border-white/10 shadow-2xl text-left mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="space-y-2">
              <label className="font-mono text-[10px] uppercase tracking-widest text-text-secondary">Route</label>
              <div className="text-cyber-lime font-bold">GUANGZHOU (CAN) → LAGOS (LOS)</div>
            </div>
            <div className="space-y-2">
              <label className="font-mono text-[10px] uppercase tracking-widest text-text-secondary">Estimated Rate</label>
              <div className="text-text-primary font-bold">$4.50 / KG (AIR) | $180 / CBM (SEA)</div>
            </div>
          </div>
          <p className="text-text-secondary text-sm mb-8">
            *Rates are subject to seasonal fluctuations and cargo type. Contact our agents for a definitive pro-forma invoice.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="kinetic-gradient text-on-secondary px-8 py-4 rounded-standard font-black uppercase text-xs tracking-tight shadow-lg"
            >
              Request Custom Quote
            </motion.button>
            <Link 
              to="/contact"
              className="bg-white/5 text-text-primary border border-white/10 px-8 py-4 rounded-standard font-bold uppercase text-xs tracking-tight transition-all text-center"
            >
              Talk to Agent
            </Link>
          </div>
        </div>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-text-secondary text-lg"
        >
          Join thousands of businesses relying on Swiss Logistics for reliable air and sea freight. Your bridge between China and Nigeria.
        </motion.p>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-surface-container-lowest border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="text-2xl font-black text-cyber-lime mb-6 tracking-tighter uppercase font-headline">Swiss Logistics</div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-text-secondary">
            © 2026 Swiss Logistics Group. Global Precision. Nigerian Presence.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-8 gap-y-4 md:justify-end">
          {["Privacy & Compliance", "Carriage Terms", "Marine Insurance", "Global Hubs", "Support"].map((link, i) => (
            <a key={i} className="font-mono text-[10px] uppercase tracking-widest text-text-secondary hover:text-cyber-lime underline transition-all opacity-80 hover:opacity-100" href="#">{link}</a>
          ))}
        </div>
      </div>
    </footer>
  );
};

const LandingPage = () => {
  return (
    <main>
      <Hero />
      <KPITicker />
      <ValueProps />
      <KineticWorkflow />
      <VerificationDemo />
      <CTA />
      <Footer />
    </main>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background selection:bg-cyber-lime selection:text-on-secondary">
        <CinematicOverlay />
        <Navbar />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/tracking" element={<TrackingPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
