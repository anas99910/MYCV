/**
 * Offline conversational assistant for Anas Ben Chikhe's portfolio terminal.
 * Uses scored pattern matching against verified portfolio & LinkedIn facts
 * so the chat works reliably with zero external API keys or network calls.
 */

const KNOWLEDGE_TOPICS = [
    {
        id: 'greeting',
        patterns: [
            /^(hi|hey|hello|yo|bonjour|salut|salam|hola|marhaba)\b/i,
            /\b(how are you|what'?s up|good morning|good evening|good afternoon)\b/i,
        ],
        priority: 1,
        reply: () =>
            "Hey! I'm Anas's offline portfolio assistant. Anas is an iTAC MES Key User at Valeo in Tangier with 7+ years of enterprise IT/OT experience at SITA.\n\nAsk me anything about:\n• His current role at Valeo (iTAC.MES.Suite, PowerShell, C#)\n• His 7+ years at SITA (ServiceNow, WDS/WSUS, airport ops)\n• Projects, education/certifications, tech stack, or contact info",
    },
    {
        id: 'thanks',
        patterns: [
            /\b(thanks|thank you|thx|merci|shukran|appreciate it|awesome|great|cool|nice)\b/i,
        ],
        priority: 1,
        reply: () =>
            "You're welcome! Let me know if you'd like details on Anas's MES/IT-OT work, projects, or how to reach him.",
    },
    {
        id: 'bye',
        patterns: [/\b(bye|goodbye|see you|ciao|later)\b/i],
        priority: 1,
        reply: () =>
            "See you! Feel free to reach Anas anytime at anas99910@gmail.com or linkedin.com/in/anas-ben-chikhe.",
    },
    {
        id: 'valeo',
        patterns: [
            /\b(valeo|itac|mes|poka[- ]?yoke|oee|trp|idoc|smd|automotive|key user|current (job|role|work|position|company))\b/i,
        ],
        priority: 4,
        reply: () =>
            "Current Role — MES Key User (iTAC.MES.Suite) at Valeo (Aug 2026 – Present · Tangier Metropolitan Area, Hybrid):\n• Tier 2/3 iTAC.MES.Suite administration & support across SMD, Back-End, and Assembly lines.\n• Real-time line-stoppage diagnostics (traceability, SN states, interlocking, Java logs, EWSTATUS, ERP/MES IDoc).\n• Built PowerShell automation scripts and C# desktop tools for diagnostics & OEE (TRP) gains.\n• Implemented Poka-Yoke error-proofing, UAT validation, and 5Why/QRQC audit genealogy.",
    },
    {
        id: 'sita',
        patterns: [
            /\b(sita|airport|cmn|mohammed v|airline|aviation|amadeus|sabre|opat|egate|kiosk|wsus|wds|dameware|dreamware|help ?desk|previous|past)\b/i,
        ],
        priority: 4,
        reply: () =>
            "Previous Experience — SITA at Mohammed V International Airport, Casablanca (Mar 2019 – Jul 2026):\n• On-Site / Technical Field Support Engineer (2020 – Jul 2026): L1/L2 support, ServiceNow lifecycle, WDS/WSUS Windows deployments, Active Directory, Amadeus/HP OPAT/Sabre, thermal printers, BLS kiosks & eGates for Royal Air Maroc, Emirates, Qatar Airways, Air France, ONDA, and more.\n• IT Help Desk (2019 – 2020): Cut resolution time by 30%, reduced recurring issues by 20%, and raised user satisfaction by 15%.",
    },
    {
        id: 'experience_overview',
        patterns: [
            /\b(experience|career|work history|background|years|resume|cv|who is anas|tell me about (anas|him|yourself))\b/i,
        ],
        priority: 3,
        reply: () =>
            "Anas Ben Chikhe is an Industrial IT/OT & MES Engineer based in the Tangier Metropolitan Area with 7+ years of experience:\n• Aug 2026 – Present: MES Key User (iTAC.MES.Suite) at Valeo — automotive MES administration, PowerShell/C# automation, Poka-Yoke, and audit traceability.\n• Mar 2019 – Jul 2026: On-Site Technical Support Engineer & IT Help Desk at SITA (CMN Airport) — 24/7 aviation IT operations, ServiceNow, Active Directory, and WDS/WSUS.",
    },
    {
        id: 'projects',
        patterns: [
            /\b(project|projects|portfolio|doctor ?biker|speedyex|filtre|cmn-tech|planning|expenso|built|apps?|websites?)\b/i,
        ],
        priority: 4,
        reply: () =>
            "Featured Projects by Anas:\n1. Doctor Biker Garage (doctorbike.vercel.app) — Moto repair & parts e-commerce platform with interactive diagnostic tool & WhatsApp ordering.\n2. Speedyex Filtre — Water filter retail & maintenance SaaS with dispatch calendar, revenue analytics (479k+ MAD, 442+ clients), and stock alerts.\n3. CMN-TECH-PLANNING — Airport technician scheduling app (Tailwind CSS + Firebase Firestore) with 5-group shift rotation & printable rosters.\n4. Expenso — Personal expense & budget tracker with interactive charts and CSV/JSON export.",
    },
    {
        id: 'skills',
        patterns: [
            /\b(skill|skills|stack|tech|technology|technologies|tools?|servicenow|powershell|sql|active directory|firebase|react|tailwind|linux|python|coding|programming|developer)\b/i,
            /(?:^|\s)c#(?=$|\s|[,.?!])/i,
        ],
        priority: 3,
        reply: () =>
            "Core Technical Stack:\n• MES & IT/OT: iTAC.MES.Suite, Manufacturing Execution Systems, IT/OT Integration, Poka-Yoke, OEE (TRP), ERP/MES (IDoc)\n• Automation & Dev: PowerShell, C#, SQL, JavaScript, React, Tailwind CSS, Firebase\n• Enterprise IT: ServiceNow (Expert), Active Directory, WDS / WSUS, Network Administration, Endpoint Security (Symantec), L1/L2 Troubleshooting",
    },
    {
        id: 'education',
        patterns: [
            /\b(education|study|studies|school|diploma|cert|certif\w*|alx|ista|ofppt|nexthink|degree|qualification)\b/i,
        ],
        priority: 4,
        reply: () =>
            "Education & Certifications:\n• ALX Software Engineering – Back-End Specialization (Jan 2024 – Feb 2025, ALX Africa · Verify ID: e9x2zXB3rS)\n• Specialized Diploma in Software Development (2019 – 2020 · Computer Science, ISTA Roches Noires)\n• SITA Training: How to Support Nexthink (Issued Feb 2026)\n\nTip: Scroll to the Education section and click any certificate image to preview it in a popup!",
    },
    {
        id: 'languages',
        patterns: [
            /\b(language|languages|speak|speaks|arabic|english|french|duolingo)\b/i,
        ],
        priority: 4,
        reply: () =>
            "Languages:\n• Arabic — Native / Bilingual\n• English — Professional working proficiency (Duolingo Score 129)\n• French — Professional working proficiency",
    },
    {
        id: 'contact',
        patterns: [
            /\b(contact|email|mail|phone|call|number|reach|hire|connect|linkedin|github|location|where|city|tangier|casablanca|morocco)\b/i,
        ],
        priority: 4,
        reply: () =>
            "How to reach Anas Ben Chikhe:\n• Location: Tangier Metropolitan Area, Morocco\n• Email: anas99910@gmail.com\n• Phone: +212 636 464 682\n• LinkedIn: https://www.linkedin.com/in/anas-ben-chikhe/\n• GitHub: https://github.com/anas99910",
    },
    {
        id: 'hobbies',
        patterns: [
            /\b(hobby|hobbies|interest|interests|free time|gaming|video editing|pc building|fun|game)\b/i,
        ],
        priority: 3,
        reply: () =>
            "Outside of work, Anas enjoys Workstation & PC Building (hardware & thermal optimization), Strategy Gaming, Video Editing, and building personal coding projects.\n\nWant a quick break? Type \"snake\" to launch the built-in Snake mini-game!",
    },
];

/**
 * Generates an intelligent offline response for natural-language terminal queries.
 * @param {string} rawQuery - User input text from the terminal prompt.
 * @returns {string} Formatted assistant reply.
 */
export const getLocalBotReply = (rawQuery) => {
    const query = (rawQuery || '').trim();
    if (!query) {
        return 'Ask me anything about Anas (e.g., "Valeo experience", "skills", "projects", "certifications", or "contact"), or type "help".';
    }

    const matches = KNOWLEDGE_TOPICS.filter((topic) =>
        topic.patterns.some((pattern) => pattern.test(query))
    ).sort((a, b) => b.priority - a.priority);

    if (matches.length === 0) {
        return `I run completely offline as Anas's portfolio assistant, so I focus on his background rather than general web topics.\n\nTry asking:\n• "What does Anas do at Valeo?"\n• "Tell me about his SITA experience"\n• "What skills and projects does he have?"\n• "How can I contact him?"\nOr type "help" for terminal navigation commands.`;
    }

    // Avoid pairing small-talk greetings with factual answers; otherwise combine up to 2 matched topics.
    const substantive = matches.filter(
        (topic) => !['greeting', 'thanks', 'bye'].includes(topic.id)
    );
    const chosen = substantive.length > 0 ? substantive.slice(0, 2) : [matches[0]];

    return chosen.map((topic) => topic.reply()).join('\n\n');
};
