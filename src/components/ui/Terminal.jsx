import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Terminal as TerminalIcon, X, Maximize2, Minimize2, Bot } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';
import SnakeGame from './SnakeGame';
import { getLocalBotReply } from '../../utils/anasBot';

const welcomeMessages = [
    { type: 'info', content: 'Initializing AnasOS v2.0 (Glass Kernel + Local Assistant)...' },
    { type: 'info', content: 'Loading modules... [####################] 100%' },
    { type: 'success', content: 'Anas AI Assistant Online (Offline Mode) 🤖' },
    { type: 'info', content: 'Type "help" or ask any question (e.g. "Valeo", "skills", "projects")!' }
];

const Terminal = () => {
    const [input, setInput] = useState('');
    const [output, setOutput] = useState([]);
    const [history, setHistory] = useState([]);
    const [historyIndex, setHistoryIndex] = useState(-1);
    const [isMaximized, setIsMaximized] = useState(false);
    const [showSnake, setShowSnake] = useState(false);
    const [isTyping, setIsTyping] = useState(true);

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

    const commands = {
        help: {
            description: 'List all available commands',
            action: () => {
                return [
                    { type: 'info', content: 'Available commands:' },
                    { type: 'item', content: '  about      - Learn more about me' },
                    { type: 'item', content: '  experience - View career history' },
                    { type: 'item', content: '  skills     - View technical expertise' },
                    { type: 'item', content: '  projects   - Browse my portfolio' },
                    { type: 'item', content: '  contact    - Get in touch' },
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
        experience: {
            description: 'Navigate to Experience section',
            action: () => {
                document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
                return [{ type: 'success', content: 'Navigating to Experience section...' }];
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

    const handleCommand = (cmd) => {
        const trimmedCmd = cmd.trim();
        if (!trimmedCmd) return;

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

        // Answer natural-language queries locally with no external API dependency
        const promptToAi = lowerCmd.startsWith('ask ') ? trimmedCmd.slice(4).trim() : trimmedCmd;
        const reply = getLocalBotReply(promptToAi);

        setOutput(prev => [
            ...prev,
            { type: 'command', content: `> ${cmd}` },
            { type: 'ai', content: reply }
        ]);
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
                            <Bot size={10} /> Local AI Assistant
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
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={handleKeyDown}
                            className="bg-transparent border-none outline-none text-green-100 w-full font-mono placeholder-green-700 focus:ring-0 p-0"
                            placeholder="Ask Anas AI anything or type a command..."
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

