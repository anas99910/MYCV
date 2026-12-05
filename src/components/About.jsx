import { Shield, Server, Cpu } from 'lucide-react';
import Section from './ui/Section';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <Section id="about" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
            <motion.div 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
            >
                <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center mb-16">
                    <div className="lg:text-left text-center">
                        <h2 className="text-base text-blue-600 dark:text-blue-400 font-semibold tracking-wide uppercase">About Me</h2>
                        <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                            Industrial IT/OT & MES Engineer
                        </p>
                        <p className="mt-4 max-w-2xl text-xl text-slate-500 dark:text-slate-400 lg:mx-0 mx-auto">
                            Based in the Tangier Metropolitan Area with 7+ years of experience supporting mission-critical 24/7 operations and automotive manufacturing execution systems.
                        </p>
                    </div>
                    <div className="mt-10 lg:mt-0 flex justify-center lg:justify-end">
                        <div className="relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
                            <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full ring-4 ring-slate-900/10 dark:ring-white/10 overflow-hidden shadow-2xl">
                                <img
                                    src={`${import.meta.env.BASE_URL}profile-photo.png`}
                                    alt="Anas Ben Chikhe"
                                    className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-10">
                    <dl className="space-y-10 md:space-y-0 md:grid md:grid-cols-3 md:gap-x-8 md:gap-y-10">
                        <div className="relative bg-slate-50/90 dark:bg-slate-800/90 backdrop-blur-sm p-6 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-lg hover:shadow-blue-500/20 hover:border-blue-500/40 transition-all duration-300 group">
                            <dt>
                                <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-blue-500 text-white">
                                    <Server className="h-6 w-6" />
                                </div>
                                <p className="ml-16 text-lg leading-6 font-medium text-slate-900 dark:text-white">MES &amp; IT/OT Systems</p>
                            </dt>
                            <dd className="mt-2 ml-16 text-base text-slate-500 dark:text-slate-400">
                                Tier 2/3 administration of iTAC.MES.Suite across SMD, Back-End, and Assembly lines—resolving traceability, interlocking, and ERP/MES (IDoc) issues.
                            </dd>
                        </div>

                        <div className="relative bg-slate-50/90 dark:bg-slate-800/90 backdrop-blur-sm p-6 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-lg hover:shadow-blue-500/20 hover:border-blue-500/40 transition-all duration-300 group">
                            <dt>
                                <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-blue-500 text-white">
                                    <Cpu className="h-6 w-6" />
                                </div>
                                <p className="ml-16 text-lg leading-6 font-medium text-slate-900 dark:text-white">Automation &amp; Tooling</p>
                            </dt>
                            <dd className="mt-2 ml-16 text-base text-slate-500 dark:text-slate-400">
                                Building PowerShell automation scripts and C# desktop applications for OEE (TRP) improvement, Poka-Yoke error-proofing, and SQL/MES diagnostics.
                            </dd>
                        </div>

                        <div className="relative bg-slate-50/90 dark:bg-slate-800/90 backdrop-blur-sm p-6 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-lg hover:shadow-blue-500/20 hover:border-blue-500/40 transition-all duration-300 group">
                            <dt>
                                <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-blue-500 text-white">
                                    <Shield className="h-6 w-6" />
                                </div>
                                <p className="ml-16 text-lg leading-6 font-medium text-slate-900 dark:text-white">Enterprise IT &amp; Incidents</p>
                            </dt>
                            <dd className="mt-2 ml-16 text-base text-slate-500 dark:text-slate-400">
                                7+ years at SITA managing ServiceNow incident lifecycles, Active Directory, WDS/WSUS, and 24/7 aviation operations at Mohammed V Airport.
                            </dd>
                        </div>
                    </dl>
                </div>
            </motion.div>
        </Section>
    );
};

export default About;
