import { Terminal, Database, Briefcase, Lock, Calendar, Printer, PieChart, Wallet, TrendingUp, ExternalLink, Droplet, Layers, Activity, Wrench, ShoppingCart, Globe, Cpu } from 'lucide-react';
import Section from './ui/Section';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const TiltCard = ({ children, className }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ rotateY, rotateX, transformStyle: "preserve-3d" }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

const Projects = () => {
    return (
        <Section id="projects" className="py-20 bg-white dark:bg-slate-900 overflow-hidden transition-colors duration-300">
            <motion.div 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
            >
                <div className="text-center mb-16">
                    <h2 className="text-base text-blue-600 dark:text-blue-400 font-semibold tracking-wide uppercase">Innovation</h2>
                    <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                        Featured Projects
                    </p>
                </div>

                <div className="space-y-24">
                    {/* PROJECT 1: DOCTOR BIKER GARAGE */}
                    <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
                        <div className="lg:col-span-6">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-900/30 border border-red-700 text-red-400 text-xs font-bold mb-4">
                                <span className="flex h-2 w-2 rounded-full bg-red-500 animate-pulse"></span>
                                LIVE PLATFORM & E-COMMERCE
                            </div>
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">Doctor Biker Garage</h3>
                                <a
                                    href="https://doctorbike.vercel.app/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-sm font-bold text-red-500 hover:text-red-400 bg-red-500/10 hover:bg-red-500/20 px-3 py-1.5 rounded-lg border border-red-500/30 transition-all"
                                >
                                    Visit App <ExternalLink size={14} />
                                </a>
                            </div>
                            <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                                A comprehensive web platform and e-commerce boutique for Casablanca's leading motorcycle repair and customization workshop. Features an interactive diagnostic wizard, spare parts store with WhatsApp order integration, bilingual support, and PWA capabilities.
                            </p>
                            <div className="flex flex-wrap gap-2 mb-8">
                                <span className="px-3 py-1 bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800 rounded-md text-sm font-medium flex items-center gap-1"><Wrench size={14} /> Motorcycle Workshop</span>
                                <span className="px-3 py-1 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-md text-sm font-medium flex items-center gap-1"><Cpu size={14} /> Diagnostic Wizard</span>
                                <span className="px-3 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 rounded-md text-sm font-medium flex items-center gap-1"><ShoppingCart size={14} /> E-Commerce Shop</span>
                                <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-md text-sm font-medium flex items-center gap-1"><Globe size={14} /> Bilingual FR / EN</span>
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-start">
                                    <div className="flex-shrink-0">
                                        <div className="flex items-center justify-center h-8 w-8 rounded-md bg-red-100 dark:bg-red-900/50 text-red-600 dark:text-red-300">
                                            <Cpu size={18} />
                                        </div>
                                    </div>
                                    <div className="ml-4">
                                        <h5 className="text-lg font-medium text-slate-900 dark:text-white">Interactive Diagnostic Assistant</h5>
                                        <p className="mt-1 text-slate-500 dark:text-slate-400 text-sm">Step-by-step troubleshooting wizard guiding riders to identify sound anomalies (clicking, grinding) and performance symptoms (vibration, power loss).</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <div className="flex-shrink-0">
                                        <div className="flex items-center justify-center h-8 w-8 rounded-md bg-amber-100 dark:bg-amber-900/50 text-amber-600 dark:text-amber-300">
                                            <ShoppingCart size={18} />
                                        </div>
                                    </div>
                                    <div className="ml-4">
                                        <h5 className="text-lg font-medium text-slate-900 dark:text-white">Online Boutique & Parts Catalog</h5>
                                        <p className="mt-1 text-slate-500 dark:text-slate-400 text-sm">Category-filtered online store for motor oils, tires, air/oil filters, and additives with direct WhatsApp instant ordering.</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <div className="flex-shrink-0">
                                        <div className="flex items-center justify-center h-8 w-8 rounded-md bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300">
                                            <Globe size={18} />
                                        </div>
                                    </div>
                                    <div className="ml-4">
                                        <h5 className="text-lg font-medium text-slate-900 dark:text-white">Multilingual & Social Engagement</h5>
                                        <p className="mt-1 text-slate-500 dark:text-slate-400 text-sm">Dynamic French/English language switching, embedded YouTube vlogs, Instagram gallery (11K+ community), and 4.8-star Google review integration.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="mt-10 lg:mt-0 lg:col-span-6">
                            <TiltCard className="rounded-xl shadow-2xl p-1.5 bg-gradient-to-br from-red-950 via-slate-900 to-black border border-red-800/60">
                                <div className="bg-slate-900 h-9 rounded-t-lg flex items-center justify-between px-4 border-b border-slate-800">
                                    <div className="flex items-center space-x-2">
                                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                    </div>
                                    <a href="https://doctorbike.vercel.app/" target="_blank" rel="noopener noreferrer" className="bg-slate-800 hover:bg-slate-700 text-red-400 text-[11px] px-3 py-1 rounded-full font-mono flex items-center gap-1 transition-colors">
                                        doctorbike.vercel.app <ExternalLink size={10} />
                                    </a>
                                </div>
                                <div className="bg-[#0f0808] rounded-b-lg p-5 text-slate-200 font-sans space-y-4">
                                    {/* App Header Bar Mock */}
                                    <div className="flex items-center justify-between border-b border-red-900/40 pb-3">
                                        <div className="flex items-center gap-2">
                                            <div className="w-6 h-6 rounded-full bg-red-600 flex items-center justify-center font-bold text-white text-xs">DB</div>
                                            <span className="font-bold text-white text-base tracking-wide">Doctor Biker Garage</span>
                                        </div>
                                        <div className="flex gap-2 text-xs">
                                            <span className="bg-red-600 text-white px-2.5 py-0.5 rounded text-[11px] font-bold">FR</span>
                                            <span className="bg-slate-800 text-slate-400 px-2.5 py-0.5 rounded text-[11px]">EN</span>
                                        </div>
                                    </div>

                                    {/* Diagnostic Wizard Box Preview */}
                                    <div className="bg-slate-900/90 border border-red-900/50 p-4 rounded-xl space-y-3">
                                        <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                                            <span className="text-xs font-bold text-red-400 flex items-center gap-1.5"><Cpu size={14} /> Assistant Diagnostic</span>
                                            <span className="text-[10px] bg-red-950 text-red-300 px-2 py-0.5 rounded border border-red-800">Étape 1 sur 3</span>
                                        </div>
                                        <div className="text-xs text-slate-300 font-medium">1. Qu'entendez-vous comme bruit ?</div>
                                        <div className="grid grid-cols-2 gap-2 text-[11px]">
                                            <div className="bg-red-950/40 border border-red-800/60 p-2 rounded text-red-200 font-semibold flex items-center gap-1">
                                                🔊 Claquement
                                            </div>
                                            <div className="bg-slate-800/60 border border-slate-700 p-2 rounded text-slate-300 flex items-center gap-1">
                                                ⚙️ Grincement
                                            </div>
                                        </div>
                                    </div>

                                    {/* Brands & Rating Strip */}
                                    <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 flex justify-between items-center text-xs">
                                        <div className="flex items-center gap-2">
                                            <span className="text-amber-400 font-bold text-sm">★ 4.8</span>
                                            <span className="text-slate-400 text-[11px]">Sur Google (11K+ Community)</span>
                                        </div>
                                        <span className="bg-emerald-950 text-emerald-400 text-[10px] px-2 py-1 rounded font-mono border border-emerald-800">
                                            WhatsApp Direct
                                        </span>
                                    </div>
                                </div>
                            </TiltCard>
                        </div>
                    </div>
                    {/* PROJECT: SPEEDYEX FILTRE */}
                    <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
                        <div className="lg:col-span-6">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-800 text-cyan-400 text-xs font-bold mb-4">
                                <Lock size={12} />
                                PRIVATE CLIENT SaaS
                            </div>
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">Speedyex Filtre</h3>
                                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 bg-slate-200 dark:bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700">
                                    <Lock size={12} /> Private App
                                </span>
                            </div>
                            <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                                An all-in-one business management and client scheduling SaaS built for water filter retail & maintenance shops. Streamlines technician dispatching, recurring client maintenance, inventory control, and real-time financial reporting.
                            </p>
                            <div className="flex flex-wrap gap-2 mb-8">
                                <span className="px-3 py-1 bg-cyan-100 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-800 rounded-md text-sm font-medium flex items-center gap-1"><Droplet size={14} /> Water Filter Ops</span>
                                <span className="px-3 py-1 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-md text-sm font-medium flex items-center gap-1"><Terminal size={14} /> React / JS</span>
                                <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-md text-sm font-medium flex items-center gap-1"><Briefcase size={14} /> Tailwind CSS</span>
                                <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded-md text-sm font-medium flex items-center gap-1"><TrendingUp size={14} /> Financial Analytics</span>
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-start">
                                    <div className="flex-shrink-0">
                                        <div className="flex items-center justify-center h-8 w-8 rounded-md bg-cyan-100 dark:bg-cyan-900/50 text-cyan-600 dark:text-cyan-300">
                                            <Calendar size={18} />
                                        </div>
                                    </div>
                                    <div className="ml-4">
                                        <h5 className="text-lg font-medium text-slate-900 dark:text-white">Smart Interactive Calendar</h5>
                                        <p className="mt-1 text-slate-500 dark:text-slate-400 text-sm">Categorized job dispatching for Installations, Maintenance visits, and Filter Replacements with status tags (Planned, Completed, Paid).</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <div className="flex-shrink-0">
                                        <div className="flex items-center justify-center h-8 w-8 rounded-md bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300">
                                            <PieChart size={18} />
                                        </div>
                                    </div>
                                    <div className="ml-4">
                                        <h5 className="text-lg font-medium text-slate-900 dark:text-white">Real-Time Financial Dashboard</h5>
                                        <p className="mt-1 text-slate-500 dark:text-slate-400 text-sm">Monitors Total Revenue (479,000+ MAD), 30-day projected income, 319+ completed jobs, and manages 442+ active client profiles.</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <div className="flex-shrink-0">
                                        <div className="flex items-center justify-center h-8 w-8 rounded-md bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-300">
                                            <Layers size={18} />
                                        </div>
                                    </div>
                                    <div className="ml-4">
                                        <h5 className="text-lg font-medium text-slate-900 dark:text-white">Inventory & Maintenance Alerts</h5>
                                        <p className="mt-1 text-slate-500 dark:text-slate-400 text-sm">Automated stock monitoring for replacement filters (`os-pro7`, `OS-OCN23`) combined with 7-day upcoming client maintenance notifications.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="mt-10 lg:mt-0 lg:col-span-6">
                            <TiltCard className="rounded-xl shadow-2xl p-1.5 bg-gradient-to-br from-cyan-900 via-slate-900 to-black border border-cyan-800/60">
                                <div className="bg-slate-900 h-9 rounded-t-lg flex items-center justify-between px-4 border-b border-slate-800">
                                    <div className="flex items-center space-x-2">
                                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                    </div>
                                    <span className="bg-slate-800 text-slate-400 text-[11px] px-3 py-1 rounded-full font-mono flex items-center gap-1">
                                        <Lock size={10} /> speedyex-filtre.internal
                                    </span>
                                </div>
                                <div className="bg-[#0e1117] rounded-b-lg p-5 text-slate-200 font-sans space-y-4">
                                    {/* App Header Bar Mock */}
                                    <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                                        <div className="flex items-center gap-2">
                                            <Droplet className="text-cyan-400 fill-cyan-400/20" size={20} />
                                            <span className="font-bold text-white text-base">Speedyex Filtre</span>
                                        </div>
                                        <div className="flex gap-2 text-xs">
                                            <span className="bg-blue-600 text-white px-3 py-1 rounded-full font-semibold">Calendar</span>
                                            <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full">Dashboard</span>
                                        </div>
                                    </div>

                                    {/* Metrics Grid */}
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl">
                                            <div className="text-[10px] text-slate-400 uppercase font-semibold">Total Revenue</div>
                                            <div className="text-lg font-extrabold text-cyan-400">479,539.93 MAD</div>
                                        </div>
                                        <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl">
                                            <div className="text-[10px] text-slate-400 uppercase font-semibold">Active Clients</div>
                                            <div className="text-lg font-extrabold text-purple-400">442 Clients</div>
                                        </div>
                                    </div>

                                    {/* Upcoming Maintenance List Preview */}
                                    <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3">
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5"><Activity size={12} className="text-emerald-400" /> Upcoming Maintenance</span>
                                            <span className="text-[10px] bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded border border-emerald-800">Next 7 Days</span>
                                        </div>
                                        <div className="space-y-1.5 text-xs">
                                            <div className="bg-slate-800/60 p-2 rounded flex justify-between items-center border border-slate-700/50">
                                                <span className="font-medium text-white">STERIFIL</span>
                                                <span className="text-[10px] bg-blue-900/40 text-blue-300 px-2 py-0.5 rounded">Maintenance</span>
                                            </div>
                                            <div className="bg-slate-800/60 p-2 rounded flex justify-between items-center border border-slate-700/50">
                                                <span className="font-medium text-white">LHAJ MOHAMED CHENOUAD</span>
                                                <span className="text-[10px] bg-yellow-900/40 text-yellow-300 px-2 py-0.5 rounded">Filter Change</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </TiltCard>
                        </div>
                    </div>

                    <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
                        <div>
                            <div className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-900/30 border border-emerald-700 text-emerald-400 text-xs font-bold mb-4">
                                DEPLOYED & IN USE
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">CMN-TECH-PLANNING</h3>
                            <p className="text-slate-600 dark:text-slate-400 mb-6">
                                A robust, dark-mode optimized web application currently automating technician scheduling. Features complex shift rotation logic, temporary assignment tracking, and print-ready monthly exports.
                            </p>
                            <div className="flex flex-wrap gap-2 mb-8">
                                <span className="px-3 py-1 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-md text-sm font-medium flex items-center gap-1"><Terminal size={14} /> Vanilla JS</span>
                                <span className="px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 rounded-md text-sm font-medium flex items-center gap-1"><Database size={14} /> Firebase NoSQL</span>
                                <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-md text-sm font-medium flex items-center gap-1"><Briefcase size={14} /> Tailwind CSS</span>
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-start">
                                    <div className="flex-shrink-0">
                                        <div className="flex items-center justify-center h-8 w-8 rounded-md bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300">
                                            <Lock size={18} />
                                        </div>
                                    </div>
                                    <div className="ml-4">
                                        <h5 className="text-lg font-medium text-slate-900 dark:text-white">Secure Admin Panel</h5>
                                        <p className="mt-1 text-slate-500 dark:text-slate-400 text-sm">Password-protected administration for managing technician rosters, leave balances, and backup/restore functionality.</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <div className="flex-shrink-0">
                                        <div className="flex items-center justify-center h-8 w-8 rounded-md bg-teal-100 dark:bg-teal-900 text-teal-600 dark:text-teal-300">
                                            <Calendar size={18} />
                                        </div>
                                    </div>
                                    <div className="ml-4">
                                        <h5 className="text-lg font-medium text-slate-900 dark:text-white">Smart Rotation Logic</h5>
                                        <p className="mt-1 text-slate-500 dark:text-slate-400 text-sm">Automated 5-group rotation algorithm with handling for temporary transfers and holiday indicators.</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <div className="flex-shrink-0">
                                        <div className="flex items-center justify-center h-8 w-8 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
                                            <Printer size={18} />
                                        </div>
                                    </div>
                                    <div className="ml-4">
                                        <h5 className="text-lg font-medium text-slate-900 dark:text-white">Printable Exports</h5>
                                        <p className="mt-1 text-slate-500 dark:text-slate-400 text-sm">Generates clean, high-contrast printable schedules specifically formatted for physical bulletin boards.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="mt-10 lg:mt-0">
                            <TiltCard className="rounded-lg shadow-2xl p-1 bg-gradient-to-br from-zinc-700 via-zinc-900 to-black border border-zinc-800 shadow-blue-500/20">
                                <div className="bg-zinc-900 h-8 rounded-t-md flex items-center px-4 space-x-2 border-b border-zinc-800">
                                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                    <div className="ml-4 bg-zinc-800 w-1/2 h-4 rounded text-[10px] flex items-center px-2 text-zinc-500 font-mono">cmn-tech-planning.app</div>
                                </div>
                                <div className="bg-gradient-to-b from-[#3A3A3A] via-[#202020] to-[#111111] h-80 rounded-b-md overflow-hidden relative p-6 flex flex-col items-center font-sans">
                                    <div className="w-full max-w-xs">
                                        <div className="text-center mb-4">
                                            <div className="text-xs text-zinc-400 tracking-widest mb-1">CMN-TECH-PLANNING</div>
                                            <div className="text-lg font-bold text-white tracking-wide" style={{ fontFamily: 'monospace' }}>ON DUTY TODAY</div>
                                        </div>
                                        <div className="bg-[#2D2D35] border border-white/10 rounded-xl p-4 shadow-lg mb-4">
                                            <div className="flex justify-between items-center mb-3 border-b border-white/10 pb-2">
                                                <span className="text-zinc-300 font-bold text-sm">📅 TODAY</span>
                                                <span className="bg-[#4A4458] text-[#C7C0E0] text-[10px] px-2 py-0.5 rounded-full border border-[#635C7C]">MIKE GRP</span>
                                            </div>
                                            <div className="space-y-2">
                                                <div className="bg-[#373741] p-2 rounded flex justify-between items-center border border-white/5">
                                                    <span className="text-xs text-zinc-200">Jhon C.</span>
                                                    <span className="text-[10px] font-bold text-emerald-300">Zone A</span>
                                                </div>
                                                <div className="bg-[#373741] p-2 rounded flex justify-between items-center border border-white/5">
                                                    <span className="text-xs text-zinc-200">Alex</span>
                                                    <span className="text-[10px] font-bold text-blue-300">Zone B</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex justify-center gap-2">
                                            <div className="h-8 w-24 bg-zinc-700/50 rounded backdrop-blur-sm border border-white/10"></div>
                                            <div className="h-8 w-24 bg-teal-600/40 rounded backdrop-blur-sm border border-teal-800/50"></div>
                                        </div>
                                    </div>
                                </div>
                            </TiltCard>
                        </div>
                    </div>
                    <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
                        <div className="mt-10 lg:mt-0 order-2 lg:order-1">
                            <TiltCard className="bg-slate-900 rounded-lg shadow-2xl p-2 border border-slate-800 shadow-blue-500/20">
                                <div className="bg-slate-800 h-8 rounded-t-md flex items-center px-4 space-x-2 mb-0">
                                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                    <div className="ml-4 bg-slate-900 w-2/3 h-4 rounded-full"></div>
                                </div>
                                <div className="bg-[#121212] h-64 md:h-80 rounded-b-md overflow-hidden relative p-4 flex flex-col">
                                    <div className="flex justify-between items-center mb-6">
                                        <div className="w-32 h-6 bg-slate-800 rounded"></div>
                                        <div className="w-8 h-8 bg-green-500 rounded-full"></div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4 mb-6">
                                        <div className="bg-[#1e1e1e] p-4 rounded-xl border border-slate-800 h-24">
                                            <div className="w-16 h-3 bg-slate-600 rounded mb-2"></div>
                                            <div className="w-24 h-6 bg-white rounded"></div>
                                        </div>
                                        <div className="bg-[#1e1e1e] p-4 rounded-xl border border-slate-800 h-24">
                                            <div className="w-16 h-3 bg-slate-600 rounded mb-2"></div>
                                            <div className="w-full h-2 bg-slate-700 rounded-full mt-2">
                                                <div className="w-3/4 h-full bg-green-500 rounded-full"></div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex-1 bg-[#1e1e1e] rounded-xl border border-slate-800 p-4 flex items-end justify-around gap-2">
                                        <div className="w-8 h-[40%] bg-green-500 rounded-t"></div>
                                        <div className="w-8 h-[70%] bg-yellow-500 rounded-t"></div>
                                        <div className="w-8 h-[50%] bg-purple-500 rounded-t"></div>
                                        <div className="w-8 h-[85%] bg-blue-500 rounded-t"></div>
                                        <div className="w-8 h-[30%] bg-red-500 rounded-t"></div>
                                    </div>
                                </div>
                            </TiltCard>
                        </div>
                        <div className="order-1 lg:order-2">
                            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Expenso - Sleek Expense Tracker</h3>
                            <p className="text-slate-600 dark:text-slate-400 mb-6">
                                A comprehensive personal finance application providing real-time income and expense tracking with advanced data visualization and budget management capabilities.
                            </p>
                            <div className="flex flex-wrap gap-2 mb-8">
                                <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-md text-sm font-medium flex items-center gap-1"><Terminal size={14} /> JavaScript</span>
                                <span className="px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 rounded-md text-sm font-medium flex items-center gap-1"><Database size={14} /> Firebase</span>
                                <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-md text-sm font-medium flex items-center gap-1"><Briefcase size={14} /> Tailwind CSS</span>
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-start">
                                    <div className="flex-shrink-0">
                                        <div className="flex items-center justify-center h-8 w-8 rounded-md bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-300">
                                            <PieChart size={18} />
                                        </div>
                                    </div>
                                    <div className="ml-4">
                                        <h5 className="text-lg font-medium text-slate-900 dark:text-white">Financial Insights</h5>
                                        <p className="mt-1 text-slate-500 dark:text-slate-400 text-sm">Interactive bar and pie charts allow users to visualize spending habits and track monthly savings.</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <div className="flex-shrink-0">
                                        <div className="flex items-center justify-center h-8 w-8 rounded-md bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-300">
                                            <Wallet size={18} />
                                        </div>
                                    </div>
                                    <div className="ml-4">
                                        <h5 className="text-lg font-medium text-slate-900 dark:text-white">Smart Budgeting</h5>
                                        <p className="mt-1 text-slate-500 dark:text-slate-400 text-sm">Set monthly budgets with visual progress indicators and recurring expense automation.</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <div className="flex-shrink-0">
                                        <div className="flex items-center justify-center h-8 w-8 rounded-md bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-300">
                                            <TrendingUp size={18} />
                                        </div>
                                    </div>
                                    <div className="ml-4">
                                        <h5 className="text-lg font-medium text-slate-900 dark:text-white">Data Management</h5>
                                        <p className="mt-1 text-slate-500 dark:text-slate-400 text-sm">Includes robust export options (CSV/JSON) and secure, password-gated user authentication.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </Section>
    );
};

export default Projects;
