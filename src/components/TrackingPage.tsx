import { motion } from "motion/react";
import { Link } from "react-router-dom";

const MaterialIcon = ({ name, className = "" }: { name: string, className?: string }) => (
  <span className={`material-symbols-outlined ${className}`}>{name}</span>
);

const RadarSweep = () => (
  <motion.div 
    animate={{ rotate: 360 }}
    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
    className="absolute inset-0 pointer-events-none z-10"
    style={{
      background: "conic-gradient(from 0deg, transparent 0deg, rgba(204, 255, 0, 0.05) 90deg, rgba(204, 255, 0, 0.15) 100deg, transparent 100deg)"
    }}
  />
);

export default function TrackingPage() {
  return (
    <div className="bg-background text-on-surface font-body selection:bg-secondary-container selection:text-on-secondary min-h-screen">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-slate-900/60 backdrop-blur-xl flex justify-between items-center px-8 h-16 shadow-[0_24px_48px_-12px_rgba(6,14,32,0.4)]">
        <Link to="/" className="text-xl font-black text-[#CCFF00] tracking-widest font-headline uppercase">SWISS LOGISTICS</Link>
        <div className="hidden md:flex items-center space-x-8 font-headline tracking-tighter uppercase font-bold">
          <Link className="text-slate-400 font-medium hover:text-[#CCFF00] transition-colors active:scale-95 duration-200" to="/">Network</Link>
          <a className="text-[#CCFF00] border-b-2 border-[#CCFF00] pb-1 hover:text-[#CCFF00] transition-colors active:scale-95 duration-200" href="#">Assets</a>
          <a className="text-slate-400 font-medium hover:text-[#CCFF00] transition-colors active:scale-95 duration-200" href="#">Compliance</a>
        </div>
        <div className="flex items-center space-x-6">
          <div className="relative hidden sm:block">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-500 text-sm">search</span>
            <input className="bg-surface-container-lowest border-none text-xs font-mono py-2 pl-10 pr-4 w-48 focus:ring-0 focus:border-b-2 focus:border-[#CCFF00] transition-all" placeholder="TRACK_ID..." type="text"/>
          </div>
          <MaterialIcon name="notifications_active" className="text-on-surface-variant cursor-pointer hover:text-secondary-fixed transition-colors" />
          <MaterialIcon name="settings" className="text-on-surface-variant cursor-pointer hover:text-secondary-fixed transition-colors" />
          <div className="w-8 h-8 rounded-lg overflow-hidden border border-outline-variant">
            <img alt="Operator Avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9NJERSio7Wa0rgRE4MIMKOStX-tuYpt8P6B2SlCgynhcMcYwm_7kt-5vrG8IUCvAJ_vr5eK30aGG2cKXBSYPVNascQzgWcQz2kzFAF_ts_ITCPDCv6Q6jV8n07qcoWOkwNbbn9PwCk9UOQc9Uyo8lIcO9GnnQi-FZV5-ke2z_pDqytpBrRMpj5d5xGniPPuuc1NiMi_XINuXiGghfpgmw9je5eeIiHFxtscgEx5c06avNOPmSjt1r75qNNAxB_xQ_r8u1SGZs3Rw" referrerPolicy="no-referrer" />
          </div>
        </div>
      </nav>

      {/* SideNavBar (Desktop Only) */}
      <aside className="fixed left-0 top-0 h-full w-20 border-r border-slate-800/30 bg-[#0b1326] hidden md:flex flex-col items-center py-8 space-y-8 z-40 pt-24">
        <div className="flex flex-col items-center space-y-6 flex-1">
          <div className="p-3 hover:bg-slate-800/50 transition-all duration-300 ease-in-out text-slate-500 cursor-pointer">
            <MaterialIcon name="dashboard" />
          </div>
          <div className="p-3 bg-[#CCFF00] text-[#0b1326] rounded-sm transition-all duration-300 ease-in-out cursor-pointer shadow-[0_0_15px_rgba(204,255,0,0.3)]">
            <MaterialIcon name="local_shipping" />
          </div>
          <div className="p-3 hover:bg-slate-800/50 transition-all duration-300 ease-in-out text-slate-500 cursor-pointer">
            <MaterialIcon name="hub" />
          </div>
          <div className="p-3 hover:bg-slate-800/50 transition-all duration-300 ease-in-out text-slate-500 cursor-pointer">
            <MaterialIcon name="monitoring" />
          </div>
          <div className="p-3 hover:bg-slate-800/50 transition-all duration-300 ease-in-out text-slate-500 cursor-pointer">
            <MaterialIcon name="contact_support" />
          </div>
        </div>
        <div className="flex flex-col items-center space-y-6 pb-4">
          <MaterialIcon name="terminal" className="text-slate-500 hover:text-[#CCFF00] cursor-pointer" />
          <MaterialIcon name="dns" className="text-slate-500 hover:text-[#CCFF00] cursor-pointer" />
        </div>
      </aside>

      <main className="md:ml-20 pt-24 pb-12 px-6 lg:px-12 max-w-7xl mx-auto">
        {/* Hero Section: Map & Primary Status */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          {/* Map Visualization */}
          <div className="lg:col-span-8 relative min-h-[500px] bg-surface-container-low rounded-xl overflow-hidden shadow-2xl border border-white/5">
            {/* Map Background */}
            <div className="absolute inset-0 grayscale opacity-30 mix-blend-luminosity">
              <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUWYi5TuSJ7mEyx58ZOYLbsJuK8lbm1geSq7V1jELRVdfYSBQC-DPxfTe64_maMXeFe5RHfm4y-GY7jDfjvOGgo0aKMbw5DxCdccr09lziW2Pf2-lcP2sPz8aoHWf0qKYaID5c0tldmej_sVKzQyqaWWL4NMiWiezBU2XRp9bh59XYXgFaFDlOKbmx9KZNr-Gyyo_W-wh4R9zECVmPp9Ah0UAOJWSUabu04CQ2iUM5Blq2dwRCtZf7CLV5YolSzJg6v8osoXtUOp4" referrerPolicy="no-referrer" />
            </div>
            
            {/* Cinematic Map Effects */}
            <RadarSweep />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(11,19,38,0.4)_100%)] pointer-events-none"></div>
            <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>

            {/* Flight Arc SVG */}
            <svg className="absolute inset-0 w-full h-full z-20 pointer-events-none" viewBox="0 0 800 400">
              <motion.path 
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 2, ease: "easeInOut" }}
                className="flight-path" 
                d="M 150 250 Q 400 50 650 250" 
                fill="none" 
                stroke="#CCFF00" 
                strokeDasharray="8 4" 
                strokeWidth="2"
              />
              
              {/* Origin Pulse */}
              <g>
                <circle cx="150" cy="250" fill="#CCFF00" r="4" />
                <circle cx="150" cy="250" fill="none" stroke="#CCFF00" strokeWidth="1" r="4">
                  <animate attributeName="r" from="4" to="20" dur="1.5s" repeatCount="indefinite" />
                  <animate attributeName="opacity" from="1" to="0" dur="1.5s" repeatCount="indefinite" />
                </circle>
              </g>

              {/* Destination Pulse */}
              <g>
                <circle cx="650" cy="250" fill="#b9c7e4" r="4" />
                <circle cx="650" cy="250" fill="none" stroke="#b9c7e4" strokeWidth="1" r="4">
                  <animate attributeName="r" from="4" to="20" dur="2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" from="0.5" to="0" dur="2s" repeatCount="indefinite" />
                </circle>
              </g>

              {/* Plane Icon Moving */}
              <motion.g 
                initial={{ offsetDistance: "0%" }}
                animate={{ offsetDistance: "100%" }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                style={{ offsetPath: "path('M 150 250 Q 400 50 650 250')", offsetRotate: "auto" }}
              >
                <motion.rect 
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  fill="#CCFF00" height="24" rx="4" width="24" x="-12" y="-12" 
                  className="shadow-lg"
                />
                <text fill="#0b1326" fontFamily="Material Symbols Outlined" fontSize="18" x="-9" y="7">flight</text>
              </motion.g>
            </svg>

            {/* Location Overlays */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="absolute left-10 bottom-1/3 z-30"
            >
              <div className="font-mono text-[10px] text-[#CCFF00] bg-slate-900/90 border border-white/10 px-2 py-1 mb-1 backdrop-blur-sm">ORIGIN_NODE</div>
              <div className="font-headline font-bold text-xl tracking-tighter text-white drop-shadow-md">SZX <span className="text-slate-400 font-normal">SHENZHEN</span></div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
              className="absolute right-10 bottom-1/3 z-30 text-right"
            >
              <div className="font-mono text-[10px] text-primary bg-slate-900/90 border border-white/10 px-2 py-1 mb-1 backdrop-blur-sm">DESTINATION_PORT</div>
              <div className="font-headline font-bold text-xl tracking-tighter text-white drop-shadow-md">LOS <span className="text-slate-400 font-normal">LAGOS</span></div>
            </motion.div>

            {/* Glass Tracking Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="absolute bottom-6 left-6 right-6 lg:left-auto lg:right-6 lg:w-80 glass-panel p-6 rounded-lg border border-white/10 z-40 shadow-2xl"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="text-[10px] font-mono text-[#CCFF00] tracking-widest uppercase mb-1">Live Telemetry</div>
                  <h2 className="font-mono text-xl font-bold tracking-tight text-white">FLY-2026-CH-NG</h2>
                </div>
                <span className="bg-[#CCFF00] text-[#0b1326] text-[10px] font-bold px-2 py-1 rounded animate-pulse">IN FLIGHT</span>
              </div>
              <div className="space-y-4">
                <div className="flex items-end justify-between">
                  <span className="text-xs text-slate-400 font-label">EST. ARRIVAL</span>
                  <span className="font-mono text-lg text-white">14:45 <span className="text-xs font-normal">GMT+1</span></span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden border border-white/5">
                  <motion.div 
                    initial={{ width: "0%" }}
                    animate={{ width: "62%" }}
                    transition={{ duration: 2, ease: "easeOut" }}
                    className="bg-[#CCFF00] h-full shadow-[0_0_10px_#ccff00]"
                  ></motion.div>
                </div>
                <div className="flex justify-between text-[10px] font-mono text-slate-500">
                  <span>TRANSIT: 5,420KM</span>
                  <span>REMAINING: 1,840KM</span>
                </div>
              </div>
            </motion.div>
          </div>
          {/* Chain of Custody Sidebar */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-surface-container-low p-6 rounded-xl border border-white/5 flex-1">
              <h3 className="font-headline font-bold uppercase tracking-tight mb-8 flex items-center gap-2">
                <MaterialIcon name="verified_user" className="text-[#CCFF00] text-lg" />
                Chain of Custody
              </h3>
              <div className="relative space-y-10 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[1px] before:bg-slate-700">
                {/* Step 1 */}
                <div className="relative pl-10">
                  <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-secondary-container flex items-center justify-center z-10 shadow-[0_0_10px_rgba(195,244,0,0.4)]">
                    <MaterialIcon name="check" className="text-[#0b1326] text-xs font-bold" />
                  </div>
                  <div className="mb-2">
                    <span className="font-mono text-[10px] text-slate-500">04 OCT 2026 | 09:12</span>
                    <h4 className="font-headline font-bold text-sm uppercase">RECEIVED IN SHENZHEN</h4>
                  </div>
                  <div className="rounded-lg overflow-hidden h-20 w-32 border border-outline-variant">
                    <img alt="Package on scale" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcLn4XWflnTuQ5p63Jhs3ibfP-mk_jl8Z30GAvcA1eUyUlz8tBe1QHNbdFKq21fc3KODzNYQ3DO5iufDKeUXbLkJ3h7HXZaWhzm9LNNsMV7hSbGVzqo8mbCufcHMuTj8ixqwWSNls7z5p2FTpmrILlP_qS_1uJsKpZIKjy9D0R3nlgsDTOJwlm2ayX37gyP8Ot1pJhuOdEnmRa4AEZ97E0jefZfoZrRzQKGkMCxV7ZWEBlKAX5f8lkzQkHCsyI0FDOJRP-Z57necI" referrerPolicy="no-referrer" />
                  </div>
                </div>
                {/* Step 2 */}
                <div className="relative pl-10">
                  <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-secondary-container flex items-center justify-center z-10 shadow-[0_0_10px_rgba(195,244,0,0.4)]">
                    <MaterialIcon name="check" className="text-[#0b1326] text-xs font-bold" />
                  </div>
                  <div className="mb-3">
                    <span className="font-mono text-[10px] text-slate-500">04 OCT 2026 | 14:30</span>
                    <h4 className="font-headline font-bold text-sm uppercase">FLYER ASSIGNED</h4>
                  </div>
                  <div className="flex items-center gap-3 bg-surface-container-lowest p-2 rounded border border-white/5">
                    <img alt="Chinedu O." className="w-10 h-10 rounded object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCld6faeOj3yKZGV6cUaQ8gHFiSmjCKFPDLF9i3fCU3NxF2CDRkOCA8T1RUnF8dBpnlOT2M9aIsJ1ywRLbWYEtWKKIPCNz2M2PTPZAjx4KQvW3vg5BACcd8hxdGV90Uf_Eu3uRMudn4nZ3C-UwDufHjGRc9YcsAFNWHq9r1Z-xbfDjFXgLxGp2btvdoDUCgjJB4vkIgKJLmVgbFaEtiv9WnxSMVVCUVgMP1Mfq_XK9UWfBp1nLFoFbgPZwxMlYn4F-qJMIhjgSCYnY" referrerPolicy="no-referrer" />
                    <div>
                      <p className="text-xs font-bold">Chinedu O.</p>
                      <div className="flex items-center gap-1">
                        <span className="text-[8px] font-label px-1 py-0.5 bg-tertiary-container text-tertiary rounded flex items-center gap-1">
                          <MaterialIcon name="auto_awesome" className="text-[10px]" /> AI VERIFIED
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Step 3 (Active) */}
                <div className="relative pl-10">
                  <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-[#CCFF00] flex items-center justify-center z-10 border-4 border-slate-900">
                    <div className="w-2 h-2 rounded-full bg-[#0b1326] animate-pulse"></div>
                  </div>
                  <div>
                    <span className="font-mono text-[10px] text-[#CCFF00]">IN PROGRESS</span>
                    <h4 className="font-headline font-bold text-sm uppercase text-[#CCFF00]">IN FLIGHT</h4>
                    <p className="text-[10px] text-slate-400 mt-1 font-label">B777-200 Cargo Hub Connection</p>
                  </div>
                </div>
                {/* Step 4 (Pending) */}
                <div className="relative pl-10 opacity-40">
                  <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-slate-700 flex items-center justify-center z-10">
                    <div className="w-1 h-1 rounded-full bg-slate-400"></div>
                  </div>
                  <div>
                    <h4 className="font-headline font-bold text-sm uppercase">LAGOS CUSTOMS</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Verification and CTA Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Real-time Weight Verification */}
          <div className="bg-surface-container-low p-6 rounded-xl border border-white/5">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-headline font-bold text-xs uppercase tracking-widest text-slate-400">Weight Verification</h3>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#CCFF00] shadow-[0_0_5px_#CCFF00]"></div>
                <span className="font-mono text-[9px] text-[#CCFF00]">LIVE_STREAM</span>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex-1">
                <div className="font-mono text-4xl font-black text-white leading-none">2.45<span className="text-lg font-normal text-slate-500">kg</span></div>
                <p className="text-[10px] text-slate-400 font-label mt-2">NTEP CERTIFIED SYSTEM</p>
              </div>
              <div className="w-32 h-20 rounded bg-black relative overflow-hidden border border-white/10 group">
                <img alt="Package Scan" className="w-full h-full object-cover grayscale" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1teszQIr8dFbYZUQJa-7BUoonzYlRGYyAOJIyOdud5nwLLk5fNV4aT3ZzmcDf44-xkjX8V7YSRRvRpu59-GcFnzu0bYas2lg5497Xm3qFJ5RKrFnwZt1oZZmFeQjxSSGS40vb2h4c4Fbnp4pOaxYfVFAx82pM12KYUaDk2-wzstIoNntVTED35tD6BB2mLQXtxFNESIGkjnDiG9tIT-t_X6j97ILGBy3miMXm4VPPv1nGfW7YeCh68r7C-r0kF_ZHmAQvlroCmhs" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-[#CCFF00]/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <MaterialIcon name="zoom_in" className="text-white" />
                </div>
              </div>
            </div>
          </div>
          {/* WhatsApp CTA */}
          <div className="bg-surface-container-low p-6 rounded-xl border border-white/5 flex flex-col justify-between">
            <div>
              <h3 className="font-headline font-bold text-xs uppercase tracking-widest text-slate-400 mb-2">Instant Alerts</h3>
              <p className="text-sm text-slate-300">Receive automated milestone photos and status pings directly to your primary device.</p>
            </div>
            <button className="mt-4 w-full bg-[#CCFF00] text-[#0b1326] font-headline font-black uppercase text-sm py-4 tracking-tighter hover:bg-[#abd600] transition-colors flex items-center justify-center gap-3">
              <MaterialIcon name="chat_bubble" className="font-normal" />
              GET WHATSAPP UPDATES
            </button>
          </div>
          {/* Security Badge & Support */}
          <div className="bg-surface-container-high p-6 rounded-xl border border-[#CCFF00]/20 lg:col-span-1">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded bg-tertiary-container flex items-center justify-center">
                <MaterialIcon name="verified" className="text-[#CCFF00] text-3xl" />
              </div>
              <div>
                <h4 className="font-headline font-bold text-sm">SECURE TRANSIT</h4>
                <p className="text-[10px] text-slate-400 uppercase font-mono">ID: 9942-00-XK</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Insurance</span>
                <span className="text-[#CCFF00] font-bold">FULL_COVERAGE</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Custodian</span>
                <span className="text-white">SWISS_LOGISTICS</span>
              </div>
              <a className="block text-center text-[10px] font-mono text-slate-500 hover:text-white transition-colors pt-2 uppercase underline" href="#">Download manifest.pdf</a>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Nav for Mobile */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 glass-panel border-t border-white/5 flex justify-around items-center py-3 z-50">
        <div className="flex flex-col items-center gap-1 text-slate-500">
          <MaterialIcon name="dashboard" />
          <span className="text-[9px] font-label uppercase">Command</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-[#CCFF00]">
          <MaterialIcon name="local_shipping" />
          <span className="text-[9px] font-label uppercase">Fleet</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-slate-500">
          <MaterialIcon name="hub" />
          <span className="text-[9px] font-label uppercase">Logistics</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-slate-500">
          <MaterialIcon name="monitoring" />
          <span className="text-[9px] font-label uppercase">Data</span>
        </div>
      </nav>
    </div>
  );
}
