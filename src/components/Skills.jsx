import { GraduationCap, Terminal } from 'lucide-react';
import Section from './ui/Section';
import { motion } from 'framer-motion';

const Skills = () => {
    return (
        <Section id="skills" className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
            <motion.div 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div>
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 flex items-center">
                            <GraduationCap className="mr-3 text-blue-600 dark:text-blue-400" /> Education
                        </h3>
                        <div className="space-y-6">
                            <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm p-6 rounded-lg shadow-sm border border-slate-100 dark:border-slate-800 transition-all duration-300 hover:shadow-md hover:border-blue-500/30 group">
                                <span className="text-sm text-blue-600 dark:text-blue-400 font-bold">Jan 2024 - Feb 2025</span>
                                <h4 className="text-lg font-bold text-slate-900 dark:text-white mt-1">ALX Software Engineering – Back-End Specialization</h4>
                                <p className="text-slate-600 dark:text-slate-400 mb-4">
                                    ALX Africa ·{' '}
                                    <a
                                        href="https://intranet.alxswe.com/certificates/e9x2zXB3rS"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-blue-600 dark:text-blue-400 hover:underline"
                                    >
                                        Verify ID: e9x2zXB3rS
                                    </a>
                                </p>
                                <div className="relative overflow-hidden rounded-md border border-slate-200 dark:border-slate-700 group-hover:border-blue-500/50 transition-colors">
                                    <img
                                        src={`${import.meta.env.BASE_URL}alx-cert.png`}
                                        alt="ALX Certificate"
                                        className="w-full h-auto transform group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                                        <a href={`${import.meta.env.BASE_URL}alx-cert.png`} target="_blank" className="bg-white/90 text-slate-900 text-xs font-bold px-3 py-1 rounded-full shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                                            View Full Size
                                        </a>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm p-6 rounded-lg shadow-sm border border-slate-100 dark:border-slate-800 transition-all duration-300 hover:shadow-md hover:border-blue-500/30 group">
                                <span className="text-sm text-blue-600 dark:text-blue-400 font-bold">2019 - 2020</span>
                                <h4 className="text-lg font-bold text-slate-900 dark:text-white mt-1">Specialized Diploma in Software Development</h4>
                                <p className="text-slate-600 dark:text-slate-400 mb-4">Computer Science | ISTA Roches Noires</p>
                                <div className="relative overflow-hidden rounded-md border border-slate-200 dark:border-slate-700 group-hover:border-blue-500/50 transition-colors">
                                    <img
                                        src={`${import.meta.env.BASE_URL}digital-diploma.png`}
                                        alt="Specialized Diploma"
                                        className="w-full h-auto transform group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                                        <a href={`${import.meta.env.BASE_URL}digital-diploma.png`} target="_blank" className="bg-white/90 text-slate-900 text-xs font-bold px-3 py-1 rounded-full shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                                            View Full Size
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 flex items-center">
                            <Terminal className="mr-3 text-blue-600 dark:text-blue-400" /> Areas of Expertise
                        </h3>
                        <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm p-8 rounded-lg shadow-sm border border-slate-100 dark:border-slate-800 transition-all duration-300 hover:shadow-md hover:border-blue-500/30">
                            <div className="space-y-6">
                                <div>
                                    <div className="flex justify-between mb-1">
                                        <span className="text-base font-medium text-slate-700 dark:text-slate-300">iTAC.MES.Suite &amp; Industrial IT/OT</span>
                                        <span className="text-sm font-medium text-blue-600 dark:text-blue-400">Advanced</span>
                                    </div>
                                    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5">
                                        <div className="bg-blue-600 dark:bg-blue-500 h-2.5 rounded-full" style={{ width: '92%' }}></div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between mb-1">
                                        <span className="text-base font-medium text-slate-700 dark:text-slate-300">PowerShell, C# &amp; SQL Automation</span>
                                        <span className="text-sm font-medium text-blue-600 dark:text-blue-400">Advanced</span>
                                    </div>
                                    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5">
                                        <div className="bg-blue-600 dark:bg-blue-500 h-2.5 rounded-full" style={{ width: '88%' }}></div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between mb-1">
                                        <span className="text-base font-medium text-slate-700 dark:text-slate-300">ServiceNow, Active Directory &amp; WDS/WSUS</span>
                                        <span className="text-sm font-medium text-blue-600 dark:text-blue-400">Expert</span>
                                    </div>
                                    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5">
                                        <div className="bg-blue-600 dark:bg-blue-500 h-2.5 rounded-full" style={{ width: '95%' }}></div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between mb-1">
                                        <span className="text-base font-medium text-slate-700 dark:text-slate-300">Technical Support (L1/L2) &amp; Poka-Yoke</span>
                                        <span className="text-sm font-medium text-blue-600 dark:text-blue-400">Expert</span>
                                    </div>
                                    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5">
                                        <div className="bg-blue-600 dark:bg-blue-500 h-2.5 rounded-full" style={{ width: '95%' }}></div>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
                                <h4 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-3">Core Stack</h4>
                                <div className="flex gap-2 flex-wrap">
                                    {[
                                        'iTAC.MES.Suite',
                                        'PowerShell',
                                        'C#',
                                        'SQL',
                                        'ServiceNow',
                                        'Active Directory',
                                        'WDS / WSUS',
                                        'Poka-Yoke',
                                        'OEE (TRP)',
                                        'IDoc / ERP-MES',
                                        'Firebase',
                                        'Tailwind CSS',
                                        'React',
                                    ].map((tech) => (
                                        <span key={tech} className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 border border-blue-100 dark:border-blue-800/50 rounded-full text-xs font-medium">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
                                <h4 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-3">Languages</h4>
                                <div className="flex gap-4 flex-wrap">
                                    <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full text-sm">Arabic (Native)</span>
                                    <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full text-sm">English (Professional · Duolingo 129)</span>
                                    <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full text-sm">French (Professional)</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </Section>
    );
};

export default Skills;
