import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Terminal as TerminalIcon, X, Maximize2, Minimize2, Bot } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';
import SnakeGame from './SnakeGame';

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;

const ANAS_CV_SYSTEM_PROMPT = `
You are "Anas AI", an intelligent AI Assistant embedded in the terminal portfolio website of Anas Ben Chikhe.
Answer visitor questions intelligently, accurately, professionally, and concisely in terminal style.

Here is full context about Anas Ben Chikhe:
- Name: Anas Ben Chikhe
- Role: Technical Field Support Engineer / On-Site Technical Support Engineer
- Location: Casablanca, Morocco
- Current Employer: SITA at Mohammed V International Airport, Casablanca (2020 - Present)
  - Key Responsibilities: L1/L2 technical support, incident lifecycle management via ServiceNow, system deployment/custom Windows setups for airport ops, managing airline software (Amadeus, HP OPAT, Sabre), airport equipment maintenance (thermal printers, BLS self-service kiosks, automated eGates), remote resets via Dreamware Mini.
  - Clients Supported: Royal Air Maroc, Emirates, Qatar Airways, Etihad, Saudia, Jet Air Fly, Air France, ONDA.
  - Previous Role at SITA: IT Help Desk (2019 - 2020), reduced incident resolution time by 30%, reduced recurring issues by 20%, improved user satisfaction by 15%.
- Education & Certifications:
  - ALX Software Engineering (2023) - ALX Africa
  - Specialized Diploma in Software Development (2019 - 2020) - Computer Science | ISTA Roches Noires
- Featured Projects:
  - Doctor Biker Garage (https://doctorbike.vercel.app/): Web platform & e-commerce shop for Casablanca's premier motorcycle repair & custom workshop. Features interactive sound & symptom diagnostic assistant, spare parts boutique (motor oils, tires, filters) with direct WhatsApp ordering, bilingual support (FR/EN), YouTube vlogs, 11K+ community integration, and PWA offline support.
  - Speedyex Filtre (https://calc-virid-three.vercel.app): Full-stack SaaS for water filter retail & service management. Features interactive dispatch calendar (Installations, Maintenance, Filter Changes), real-time revenue analytics (479k+ MAD total revenue, 442+ active clients), filter inventory tracking, and 7-day upcoming maintenance notifications.
  - CMN-TECH-PLANNING: Active scheduling web app for airport technicians (Vanilla JS, Firebase NoSQL, Tailwind CSS). Smart 5-group shift rotation, leave tracking, printable schedules.
  - Expenso: Financial tracker web app with interactive charts, budgeting, CSV/JSON export (JavaScript, Firebase, Tailwind CSS).
- Core Skills & Expertise:
  - Incident Tracking (ServiceNow - Expert)
  - Technical Support L1/L2 (Expert)
  - Systems Integration & Hardware Deployment (Advanced)
  - IT Security, GPO, Symantec Antivirus (Advanced)
  - Full-stack web development (React, JavaScript, Firebase, Tailwind CSS, Python/C basics from ALX)
- Languages: Arabic (Native), French (Professional), English (Professional)
- Availability: Open to IT Support, Systems Engineering, Field Operations, and Software Development roles.

Formatting guidelines:
- Keep answers concise, clear, and engaging.
- Format properly for terminal display. Use short paragraphs or bullet points.
- If asked about non-Anas topics, answer politely as a helpful AI assistant.
`;

const welcomeMessages = [
    { type: 'info', content: 'Initializing AnasOS v2.0 (Glass Kernel + Groq AI)...' },
    { type: 'info', content: 'Loading modules... [####################] 100%' },
    { type: 'success', content: 'Groq Llama-3.3 70B AI Engine Online 🤖' },
    { type: 'info', content: 'Type "help" or ask any question to chat with Anas AI!' }
];

const Terminal = () => {
    const [input, setInput] = useState('');
    const [output, setOutput] = useState([]);
    const [history, setHistory] = useState([]);
    const [historyIndex, setHistoryIndex] = useState(-1);
    const [isMaximized, setIsMaximized] = useState(false);
    const [showSnake, setShowSnake] = useState(false);
    const [isTyping, setIsTyping] = useState(true);
    const [isAiLoading, setIsAiLoading] = useState(false);
    const [aiConversation, setAiConversation] = useState([]);

    const inputRef = useRef(null);
    const scrollRef = useRef(null);

    useEffect(() => {
        let timer;
        let index = 0;

        const typeNextMessage = () => {
            if (index < welcomeMessages.length) {
                const msg = welcomeMessages[index];
                setOutput(prev => [...prev, msg]);
                index++;
                timer = setTimeout(typeNextMessage, 500);
            } else {
                setIsTyping(false);
            }
        };

        timer = setTimeout(typeNextMessage, 400);

        return () => clearTimeout(timer);
    }, []);

    const callGroqApi = async (userPrompt, chatHistory = []) => {
        try {
            const messages = [
                { role: 'system', content: ANAS_CV_SYSTEM_PROMPT },
                ...chatHistory.slice(-6),
                { role: 'user', content: userPrompt }
            ];

            const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${GROQ_API_KEY}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    model: 'llama-3.3-70b-versatile',
                    messages: messages,
                    temperature: 0.7,
                    max_tokens: 500
                })
            });

            if (!response.ok) {
                const errData = await response.json().catch(() => ({}));
                throw new Error(errData.error?.message || `HTTP error ${response.status}`);
            }

            const data = await response.json();
            return data.choices?.[0]?.message?.content || "No response received from Anas AI.";
        } catch (err) {
            console.error("Groq API error:", err);
            return `Anas AI Error: ${err.message || "Failed to connect to AI server. Please try again."}`;
        }
    };

    const commands = {
        help: {
            description: 'List all available commands',
            action: () => {
                return [
                    { type: 'info', content: 'Available commands:' },
                    { type: 'item', content: '  about     - Learn more about me' },
                    { type: 'item', content: '  skills    - View technical expertise' },
                    { type: 'item', content: '  projects  - Browse my portfolio' },
                    { type: 'item', content: '  contact   - Get in touch' },
                    { type: 'item', content: '  snake     - Launch mini-game 🐍' },
                    { type: 'item', content: '  clear     - Clear terminal' },
                    { type: 'item', content: '  date      - Show current date' },
                    { type: 'item', content: '  whoami    - Current user info' },
                    { type: 'info', content: '🤖 AI Tip: Simply ask any question to chat with Anas AI!' }
                ];
            }
        },
        about: {
            description: 'Navigate to About section',
            action: () => {
                document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                return [{ type: 'success', content: 'Navigating to About section...' }];
            }
        },
        skills: {
            description: 'Navigate to Skills section',
            action: () => {
                document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
                return [{ type: 'success', content: 'Navigating to Skills section...' }];
            }
        },
        projects: {
            description: 'Navigate to Projects section',
            action: () => {
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                return [{ type: 'success', content: 'Navigating to Projects section...' }];
            }
        },
        contact: {
            description: 'Navigate to Contact section',
            action: () => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                return [{ type: 'success', content: 'Navigating to Contact section...' }];
            }
        },
        snake: {
            description: 'Launch Snake Game',
            action: () => {
                setShowSnake(true);
                return [{ type: 'success', content: 'Launching Snake Protocol... Good luck, Pilot! 🕹️' }];
            }
        },
        clear: {
            description: 'Clear terminal output',
            action: () => {
                setOutput([]);
                return [];
            }
        },
        date: {
            description: 'Show current date and time',
            action: () => {
                return [{ type: 'info', content: new Date().toString() }];
            }
        },
        whoami: {
            description: 'Display user info',
            action: () => {
                return [{ type: 'info', content: 'Guest User (You look awesome today!)' }];
            }
        }
    };

    const handleCommand = async (cmd) => {
        const trimmedCmd = cmd.trim();
        if (!trimmedCmd || isAiLoading) return;

        setHistory(prev => [...prev, trimmedCmd]);
        setHistoryIndex(-1);

        const lowerCmd = trimmedCmd.toLowerCase();

        // Run local command if it exists
        if (commands[lowerCmd]) {
            const newOutput = [...output, { type: 'command', content: `> ${cmd}` }];
            const result = commands[lowerCmd].action();
            if (result) {
                newOutput.push(...result);
            }
            setOutput(newOutput);
            return;
        }

        // Query Groq AI for natural language queries
        const promptToAi = lowerCmd.startsWith('ask ') ? trimmedCmd.slice(4).trim() : trimmedCmd;

        setOutput(prev => [
            ...prev,
            { type: 'command', content: `> ${cmd}` },
            { type: 'ai-loading', content: '🤖 Anas AI is thinking...' }
        ]);
        setIsAiLoading(true);

        const reply = await callGroqApi(promptToAi, aiConversation);

        setAiConversation(prev => [
            ...prev,
            { role: 'user', content: promptToAi },
            { role: 'assistant', content: reply }
        ]);

        setOutput(prev => {
            const filtered = prev.filter(item => item.type !== 'ai-loading');
            return [...filtered, { type: 'ai', content: reply }];
        });

        setIsAiLoading(false);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleCommand(input);
            setInput('');
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (historyIndex < history.length - 1) {
                const newIndex = historyIndex + 1;
                setHistoryIndex(newIndex);
                setInput(history[history.length - 1 - newIndex]);
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (historyIndex > 0) {
                const newIndex = historyIndex - 1;
                setHistoryIndex(newIndex);
                setInput(history[history.length - 1 - newIndex]);
            } else {
                setHistoryIndex(-1);
                setInput('');
            }
        }
    };

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [output]);

    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape' && isMaximized) {
                setIsMaximized(false);
            }
        };

        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [isMaximized]);

    const terminalNodes = (
        <div className={`backdrop-blur-xl bg-slate-900/80 border border-slate-700/50 shadow-2xl rounded-lg overflow-hidden font-mono text-sm transition-all duration-300 ${isMaximized ? 'fixed inset-4 z-[100]' : 'w-full h-[350px]'}`}>
            {/* Header */}
            <div className="bg-slate-800/50 px-4 py-2 flex items-center justify-between border-b border-slate-700/50">
                <div className="flex items-center space-x-2">
                    <div className="flex space-x-1.5">
                        <button
                            onClick={() => setIsMaximized(false)}
                            className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 transition-colors cursor-pointer shadow-sm"
                            title="Close / Minimize"
                        ></button>
                        <div className="w-3 h-3 rounded-full bg-yellow-500 shadow-sm"></div>
                        <button
                            onClick={() => setIsMaximized(!isMaximized)}
                            className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-600 transition-colors cursor-pointer shadow-sm"
                            title="Maximize"
                        ></button>
                    </div>
                    <div className="ml-3 flex items-center text-slate-400 select-none">
                        <TerminalIcon size={14} className="mr-2" />
                        <span className="font-semibold">guest@anas-portfolio:~</span>
                        <span className="ml-2 flex items-center gap-1 text-[10px] bg-purple-900/40 text-purple-300 px-2 py-0.5 rounded border border-purple-700/50">
                            <Bot size={10} /> Groq Llama-3.3 AI
                        </span>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    {isMaximized && (
                        <span className="text-xs text-slate-500 hidden sm:inline-block mr-2">
                            Press ESC to minimize
                        </span>
                    )}
                    <button
                        onClick={() => setIsMaximized(!isMaximized)}
                        className="text-slate-400 hover:text-white transition-colors flex items-center gap-2"
                        title={isMaximized ? "Minimize" : "Maximize"}
                    >
                        {isMaximized ? (
                            <>
                                <span className="text-xs font-bold uppercase">Minimize</span>
                                <Minimize2 size={16} />
                            </>
                        ) : (
                            <Maximize2 size={16} />
                        )}
                    </button>
                </div>
            </div>

            {/* Body */}
            <div
                ref={scrollRef}
                className="p-4 h-[calc(100%-40px)] overflow-y-auto custom-scrollbar"
                onClick={() => !isTyping && inputRef.current?.focus()}
            >
                {output.map((line, i) => (
                    <div key={i} className={`mb-2 font-mono ${line.type === 'command' ? 'text-green-300' :
                        line.type === 'error' ? 'text-red-400' :
                            line.type === 'success' ? 'text-green-400' :
                                line.type === 'item' ? 'text-green-200 pl-4' :
                                    line.type === 'ai' ? 'text-cyan-200 bg-slate-800/40 p-2 rounded border border-cyan-900/40 whitespace-pre-wrap' :
                                        line.type === 'ai-loading' ? 'text-yellow-400 animate-pulse' :
                                            'text-green-300'
                        }`}>
                        {line.type === 'command' && <span className="text-green-500 mr-2">$</span>}
                        {line.type === 'ai' && <div className="text-cyan-400 font-bold mb-1 flex items-center gap-1.5"><Bot size={14} /> Anas AI:</div>}
                        {line.content}
                    </div>
                ))}

                {!isTyping && (
                    <div className="flex items-center mt-2 group">
                        <span className="text-green-500 mr-2">➜</span>
                        <span className="text-green-400 mr-2">~</span>
                        <input
                            ref={inputRef}
                            type="text"
                            value={input}
                            disabled={isAiLoading}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={handleKeyDown}
                            className="bg-transparent border-none outline-none text-green-100 w-full font-mono placeholder-green-700 focus:ring-0 p-0 disabled:opacity-50"
                            placeholder={isAiLoading ? "Anas AI is generating response..." : "Ask Anas AI anything or type a command..."}
                        />
                    </div>
                )}

                {isTyping && (
                    <div className="mt-2 animate-pulse text-green-400">▍</div>
                )}
            </div>
        </div>
    );

    return (
        <>
            {isMaximized ? (
                <>
                    <div className="w-full h-[350px]" />
                    {createPortal(terminalNodes, document.body)}
                </>
            ) : (
                terminalNodes
            )}

            {showSnake && createPortal(<SnakeGame onClose={() => setShowSnake(false)} />, document.body)}
        </>
    );
};

export default Terminal;

