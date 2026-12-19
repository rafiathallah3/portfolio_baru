/*
  jawa.js
  Rafi Athallah Portfolio Application Logic
  Contains:
  - Portfolio databases (Projects, Certifications, Experience, Education)
  - Theme (Dark/Light) & Mode (CLI/Simple) Persistence and Transition Engine
  - Interactive Web Audio Synth (typing sound effects, alarms, enter sounds)
  - Virtual File System & Command Parser for CLI Terminal
  - Interactive Canvas Animations (Matrix digital rain, Simple mode particles)
  - Dynamic render engine for Simple Mode UI components & Filters
*/

// ==========================================================================
// 1. DATA REPOSITORY
// ==========================================================================

const PROJECTS = [
  {
    id: "moneypal",
    title: "MoneyPal",
    description: "Native Android expense tracker with charts, monthly budgets, built-in calculator, recurring transactions, 8 languages, and optional Google Drive backup.",
    tech: ["Kotlin", "Jetpack Compose", "Material 3", "Room SQLite"],
    category: "mobile",
    link: "https://play.google.com/store/apps/details?id=com.anonymous.MoneyPal",
    linkText: "Google Play",
    pageLink: "moneypal/",
    pageLinkText: "App Page",
    image: "public/project/moneypal.png",
    imageClass: "project-img-moneypal"
  },
  {
    id: "deeptrace",
    title: "DeepTrace",
    description: "Collaborative algorithm visualizer and study lab built for STACK 2026. Runs DAP pseudocode in a Go-to-WebAssembly worker, traces heap and call stack states with React Flow, and syncs rooms over Yjs CRDTs.",
    tech: ["Next.js", "Go WASM", "React Flow", "Yjs"],
    category: "web",
    link: "https://github.com/rafiathallah3/DeepTrace",
    linkText: "GitHub",
    image: "public/project/deeptrace.svg",
    imageClass: "project-img-svg"
  },
  {
    id: "lunarmission",
    title: "Lunar Mission",
    description: "2.5D cooperative lunar sample return simulation built for NASA Space Apps Challenge 2026, combining hangar assembly logistics, orbital maintenance, and Artemis mission trade-offs on HTML5 Canvas.",
    tech: ["JavaScript", "HTML5 Canvas", "Co-op Sim"],
    category: "game",
    link: "https://github.com/rafiathallah3/NASA-Hackathon-2026",
    linkText: "GitHub",
    image: "public/project/lunar-mission.svg",
    imageClass: "project-img-svg"
  },
  {
    id: "rpsshowdown",
    title: "Roshambo: Duels!",
    description: "Pixel-art rock-paper-scissors duel game built in Godot 4.7 for the Arkavidia 2026 Game Jam.",
    tech: ["Godot 4.7", "GDScript", "Pixel Art"],
    category: "game",
    link: "https://github.com/rafiathallah3/RPS-Showdown",
    linkText: "GitHub",
    image: "public/project/rps-showdown.png",
    imageClass: "project-img-rps"
  },
  {
    id: "reversepoppy",
    title: "Reverse Poppy",
    description: "Action-puzzle game created in Godot for GameJam 2026 under the 'Reverse' theme, featuring custom pixel-art scenes and boss encounters.",
    tech: ["Godot", "GDScript", "Pixel Art"],
    category: "game",
    link: "https://github.com/rafiathallah3/Reverse-Poppy",
    linkText: "GitHub",
    image: "public/project/reverse-poppy.png",
    imageClass: "project-img-pixel"
  },
  {
    id: "twibbonautomation",
    title: "Twibbon Automation",
    description: "Web toolset for compositing transparent PNG twibbon frames with live positioning and generating realistic Instagram post, story, and profile mockups.",
    tech: ["Next.js", "TypeScript", "Playwright", "html2canvas"],
    category: "web",
    liveLink: "https://twibbon-automation.vercel.app",
    liveLinkText: "Live Site",
    link: "https://github.com/rafiathallah3/Twibbon-Automation",
    linkText: "GitHub",
    image: "public/project/twibbon-automation.png"
  },
  {
    id: "fixyourgrammar",
    title: "Fix Your Grammar",
    description: "Desktop Electron utility that checks and rewrites highlighted text on the fly using Google Gemini inside a floating quick-fix popup.",
    tech: ["Electron", "TypeScript", "Gemini AI"],
    category: "desktop",
    link: "https://github.com/rafiathallah3/Fix-Your-Grammar",
    linkText: "GitHub",
    image: "public/project/fix-your-grammar.png"
  },
  {
    id: "infinityautoclicker",
    title: "Infinity Autoclicker",
    description: "System-wide desktop autoclicker built with Tauri v2 and Rust, supporting 1–100 CPS rates, left/right/middle buttons, and global toggle hotkeys.",
    tech: ["Tauri v2", "Rust", "TypeScript"],
    category: "desktop",
    link: "https://github.com/rafiathallah3/Infinity-Autoclicker",
    linkText: "GitHub",
    image: "public/project/infinity-autoclicker.svg",
    imageClass: "project-img-svg"
  },
  {
    id: "cptrack",
    title: "CPTrack",
    description: "Competitive programming web platform with a Monaco code editor, multi-language execution via Piston API, contest tracking, and progress dashboards.",
    tech: ["Next.js", "TypeScript", "Monaco", "Supabase"],
    category: "web",
    link: "https://github.com/rafiathallah3/CPTrack",
    linkText: "GitHub",
    image: "public/project/cptrack.svg",
    imageClass: "project-img-svg"
  },
  {
    id: "cpbase",
    title: "CP-Base",
    description: "Cross-browser Manifest V3 extension for Chrome and Firefox that automatically pushes accepted Codeforces and TLX Toki solutions to GitHub via PAT.",
    tech: ["TypeScript", "WXT", "Manifest V3"],
    category: "tools",
    link: "https://github.com/rafiathallah3/CP-Base",
    linkText: "GitHub",
    image: "public/project/cp-base.svg",
    imageClass: "project-img-svg"
  },
  {
    id: "kangsensor",
    title: "KangSensor",
    description: "Command-line Data Leakage Prevention tool in Python that scans project files for exposed credentials and sensitive data using Rich terminal reports.",
    tech: ["Python", "CLI", "Rich", "DLP"],
    category: "tools",
    link: "https://github.com/rafiathallah3/KangSensor",
    linkText: "GitHub",
    image: "public/project/kangsensor.svg",
    imageClass: "project-img-svg"
  },
  {
    id: "kursigenerator",
    title: "Kursi Generator",
    description: "Lab seating assignment generator and realtime praktikum journal leaderboard built with Next.js, table parsing, and Server-Sent Events.",
    tech: ["Next.js", "TypeScript", "SSE"],
    category: "web",
    liveLink: "https://generator-kursi.vercel.app",
    liveLinkText: "Live Site",
    link: "https://github.com/rafiathallah3/kursi-generator",
    linkText: "GitHub",
    image: "public/project/kursi-generator.png"
  },
  {
    id: "recordflow",
    title: "RecordFlow",
    description: "Native macro recorder written in Rust for capturing and replaying keyboard and mouse input sequences.",
    tech: ["Rust", "CLI", "Automation"],
    category: "tools",
    link: "https://github.com/rafiathallah3/RecordFlow",
    linkText: "GitHub",
    image: "public/project/recordflow.svg",
    imageClass: "project-img-svg"
  },
  {
    id: "dsvisualizer",
    title: "Data Structure Visualizer",
    description: "Interactive browser visualizer demonstrating Stack, Queue, Linked List, and Binary Search Tree operations step by step.",
    tech: ["HTML5", "JavaScript", "Algorithms"],
    category: "web",
    link: "https://github.com/rafiathallah3/DataStructureFinalProject",
    linkText: "GitHub",
    image: "public/project/ds-visualizer.png"
  },
  {
    id: "vscodedap",
    title: "DAP Pseudocode (VS Code)",
    description: "Visual Studio Code and Antigravity extension adding TextMate syntax highlighting, language rules, and snippets for .dap pseudocode files.",
    tech: ["VS Code", "TextMate Grammar", "DAP"],
    category: "tools",
    link: "https://github.com/rafiathallah3/vscode-dap",
    linkText: "GitHub",
    image: "public/project/vscode-dap.svg",
    imageClass: "project-img-svg"
  },
  {
    id: "soalkoding",
    title: "Soalkoding",
    description: "Practice coding skills by solving interactive programming challenges directly in the web platform.",
    tech: ["Next.js", "TypeScript", "MongoDB", "TailwindCSS"],
    category: "web",
    liveLink: "https://soalkoding.vercel.app",
    liveLinkText: "Live Site",
    link: "https://github.com/rafiathallah3/soalkoding",
    linkText: "GitHub",
    image: "public/project/soalkoding.png"
  },
  {
    id: "horizontalk",
    title: "Horizon Talk",
    description: "Real-time communication chat and messaging application using WebSocket & WebRTC protocols built on top of the Gon framework.",
    tech: ["Golang", "WebSocket", "WebRTC"],
    category: "web",
    link: "https://github.com/rafiathallah3/HorizonTalk",
    linkText: "GitHub",
    image: "public/project/HorizonTalk.png"
  },
  {
    id: "persona",
    title: "Persona",
    description: "Custom conversational chatbot assistant powered by Google's Gemini API.",
    tech: ["Golang", "Gin", "Gemini AI"],
    category: "web",
    link: "https://github.com/rafiathallah3/persona",
    linkText: "GitHub",
    image: "public/project/Persona.png"
  },
  {
    id: "mentalai",
    title: "Mental AI",
    description: "AI-driven chatbot assistant tailored to support personal well-being, mindfulness, and mental health.",
    tech: ["Golang", "Gin", "AI Chat"],
    category: "web",
    link: "https://github.com/rafiathallah3/mentalAI",
    linkText: "GitHub",
    image: "public/project/mentalchat.png"
  },
  {
    id: "tspmo",
    title: "TS PMO",
    description: "Lightweight desktop cryptocurrency trading simulator for tracking markets and practicing trading strategies.",
    tech: ["Golang", "Wails", "Svelte"],
    category: "desktop",
    link: "https://github.com/rafiathallah3/trading",
    linkText: "GitHub",
    image: "public/project/trading.png"
  },
  {
    id: "osr",
    title: "OSR (Open Source Recorder)",
    description: "Cross-platform desktop screen recorder featuring system output audio capture and custom encoding settings.",
    tech: ["Electron", "TypeScript", "Node.js"],
    category: "desktop",
    link: "https://github.com/rafiathallah3/Screen-Recorder",
    linkText: "GitHub",
    image: "public/project/gambarOSR.png"
  },
  {
    id: "gon",
    title: "Gon Web Framework",
    description: "Lightweight HTTP web server micro-framework built from scratch in Go.",
    tech: ["Golang", "HTTP Engine"],
    category: "web",
    link: "https://github.com/rafiathallah3/Gon",
    linkText: "GitHub",
    image: "public/project/gon.png"
  },
  {
    id: "dap",
    title: "Dap Programming Language",
    description: "Academic pseudocode language implemented in Go with a tree-walking interpreter, bytecode compiler, VM, and interactive REPL.",
    tech: ["Go", "Bytecode VM", "Interpreter"],
    category: "tools",
    liveLink: "https://rafiathallah3.github.io/dap/",
    liveLinkText: "Docs",
    link: "https://github.com/rafiathallah3/dap",
    linkText: "GitHub",
    image: "public/project/dap.png"
  },
  {
    id: "laserblits",
    title: "Laser Blits",
    description: "Fast-paced retro-inspired arcade shooter mobile game built with touch controls and custom assets.",
    tech: ["Unity", "C#", "Android"],
    category: "game",
    link: "public/project/LaserBlits.apk",
    linkText: "Download APK",
    image: "public/project/gambarLaserBlitz.PNG"
  },
  {
    id: "lemparbola",
    title: "Lempar Bola",
    description: "Physics-based mobile sports game challenge, recreating the mechanics of 'Balls?' by Dani.",
    tech: ["Unity", "C#", "Physics"],
    category: "game",
    link: "public/project/Bolav3.apk",
    linkText: "Download APK",
    image: "public/project/lemparbola.png"
  },
  {
    id: "gradereport",
    title: "Grade Report",
    description: "Interactive high school grade calculator and report tracking tool with visual status indicators.",
    tech: ["React", "CSS Grid"],
    category: "web",
    link: "https://nilai-raport.netlify.app/",
    linkText: "Visit Website",
    image: "public/project/raport.png"
  },
  {
    id: "petfeeder",
    title: "Pet Food Automation",
    description: "Arduino-based IoT smart pet feeder featuring automated scheduling, servo rotation, and status alerts.",
    tech: ["Arduino", "IoT", "C++"],
    category: "iot",
    link: "https://www.youtube.com/watch?v=zFCCdXAJvU0",
    linkText: "Watch Video",
    image: "public/project/otomatismakan.png"
  },
  {
    id: "autoclicker",
    title: "Auto Clicker",
    description: "Desktop script tool that automates cursor movements and clicks with customized delay settings.",
    tech: ["Python", "PyAutoGUI"],
    category: "tools",
    link: "https://github.com/rafiathallah3/Membuat-Auto-clicker",
    linkText: "GitHub",
    image: "public/project/autoclicker.png"
  },
  {
    id: "macrorecorder",
    title: "Macro Recorder",
    description: "Automates human-like inputs by recording mouse coordinates and keyboard keystrokes to replay them later.",
    tech: ["Python", "Pynput"],
    category: "tools",
    link: "https://github.com/rafiathallah3/Membuat-Macro-Recorder",
    linkText: "GitHub",
    image: "public/project/macro.png"
  },
  {
    id: "calculator",
    title: "Calculator",
    description: "Physical calculator prototype built with custom circuitry, LCD panel display, and mathematical code logic.",
    tech: ["Arduino", "Electronics"],
    category: "iot",
    link: "#",
    linkText: "Showcase Only",
    image: "public/project/calculator.jpg"
  },
  {
    id: "brochess",
    title: "Bro Chess",
    description: "Interactive browser chessboard app to play, trace move logs, and practice chess patterns.",
    tech: ["HTML5", "JavaScript", "CSS Grid"],
    category: "web",
    link: "#",
    linkText: "Showcase Only",
    image: "public/project/brochess.PNG"
  },
  {
    id: "smarthouse",
    title: "Smart Electricity House",
    description: "Smart-home model prototype designed to monitor electric loads, automate lighting, and improve home safety.",
    tech: ["Arduino", "IoT", "Sensors"],
    category: "iot",
    link: "#",
    linkText: "Showcase Only",
    image: "public/project/rumah_listrik.jpg"
  }
];

const CERTIFICATIONS = [
  { title: "CS50 — Introduction to Computer Science", issuer: "Harvard / edX", image: "public/sertifikat/Harvard_ComputerScience.png" },
  { title: "CS50W — Web Programming", issuer: "Harvard / edX", image: "public/sertifikat/Harvard_WebProgramming.png" },
  { title: "C# Certificate", issuer: "SoloLearn", image: "public/sertifikat/csharp.png" },
  { title: "JavaScript Certificate", issuer: "SoloLearn", image: "public/sertifikat/javascript.png" },
  { title: "JavaScript Intermediate", issuer: "SoloLearn", image: "public/sertifikat/JS_Intermediate.png" },
  { title: "Python Certificate", issuer: "SoloLearn", image: "public/sertifikat/python.png" },
  { title: "Python Intermediate", issuer: "SoloLearn", image: "public/sertifikat/SL_PythonIntermediate.png" },
  { title: "JavaScript Algorithms & Data Structures", issuer: "freeCodeCamp", image: "public/sertifikat/JSAlgoritmaFCC.png" },
  { title: "Problem Solving Certificate", issuer: "HackerRank", image: "public/sertifikat/problemsolving.png" },
  { title: "REST API Certificate", issuer: "HackerRank", image: "public/sertifikat/restapi.png" },
  { title: "Belajar Dasar Pemrograman Web", issuer: "Dicoding", image: "public/sertifikat/dicoding_basic.png" },
  { title: "Belajar Membuat Aplikasi Back-End", issuer: "Dicoding", image: "public/sertifikat/dicoding_backend.png" },
  { title: "Cloud Practitioner Essentials (AWS)", issuer: "Dicoding", image: "public/sertifikat/dicoding_aws.png" },
  { title: "IASC 2023 — Gold Medal", issuer: "Competition", image: "public/sertifikat/iasc2023_emas.png" },
  { title: "OSTN 2023 — Gold Medal", issuer: "OSTN Competition", image: "public/sertifikat/ostn2023_emas.jpg" },
  { title: "LPSI 2023 — Informatika", issuer: "LPSI Competition", image: "public/sertifikat/LPSI2023_informatika.jpg" },
  { title: "Bug Bounty — Telkom", issuer: "Telkom Indonesia", image: "public/sertifikat/BugBountyTelkom_page-0001.jpg" }
];

const EXPERIENCES = [
  {
    date: "2023",
    title: "Vulnerability Disclosure",
    company: "Telkom Indonesia (Bug Bounty)",
    description: "Identified critical vulnerabilities in corporate telecommunication assets, reporting them responsibly under the official Bug Bounty channel."
  },
  {
    date: "2023",
    title: "Gold Medal - Informatics",
    company: "OSTN (Olimpiade Sains Terapan Nasional)",
    description: "Won the national gold medal champion trophy representing vocational software development concepts."
  },
  {
    date: "2023",
    title: "Gold Medal - Software Engineering",
    company: "IASC (Industrial Automation)",
    description: "Co-authored and integrated lightweight command layers for IoT robotic logic, securing first place gold medal."
  },
  {
    date: "2022 - Present",
    title: "Independent Open Source Contributor",
    company: "GitHub Portfolio Development",
    description: "Engineered multiple self-contained platforms including screen recorders, compiler tools, Go web frameworks, and automated scripts."
  }
];

const EDUCATION = [
  {
    date: "2021 - 2024",
    title: "Vocational High School Degree (SMK)",
    institution: "Computer Science & Software Engineering Major",
    description: "Built fundamental architectures in databases, algorithms, hardware automation, and full-stack engineering."
  },
  {
    date: "2023 - 2024",
    title: "Specialized Web & Cloud Certifications",
    institution: "Harvard CS50, freeCodeCamp, AWS Dicoding, SoloLearn",
    description: "Conducted over 1,000 hours of independent structured engineering studies covering scripting, server designs, cloud scaling, and data structures."
  }
];

const SKILLS = {
  frontend: ["HTML5 / CSS3", "TailwindCSS", "TypeScript", "React.js", "Next.js", "Jetpack Compose"],
  backend: ["Golang", "Node.js", "Gin", "FastAPI", "WebSockets", "WebRTC", "Supabase", "MongoDB", "SQLite"],
  devops: ["AWS Cloud", "Linux System Admin", "Docker", "GitHub Actions", "WebAssembly"],
  languages: ["Go", "TypeScript / JavaScript", "Kotlin", "Rust", "Python", "GDScript", "C#", "C++ (Arduino)", "SQL"],
  tools: ["Git & GitHub", "Godot 4", "Unity", "Tauri v2", "Electron", "Wails", "WXT", "Arduino IDE"]
};

// ==========================================================================
// 2. AUDIO SYNTHESIZER ENGINE (Web Audio API)
// ==========================================================================

let audioCtx = null;
let soundEnabled = true;

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function playClickSound() {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(120, ctx.currentTime + 0.04);

    gain.gain.setValueAtTime(0.015, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);

    osc.start();
    osc.stop(ctx.currentTime + 0.04);
  } catch (e) {
    console.error("Audio error:", e);
  }
}

function playBeep(type = 'normal') {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'normal') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      gain.gain.setValueAtTime(0.03, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
      osc.start();
      osc.stop(ctx.currentTime + 0.12);
    }
    else if (type === 'success') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.07); // E5
      osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.14); // G5
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    }
    else if (type === 'error') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(140, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(85, ctx.currentTime + 0.18);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
      osc.start();
      osc.stop(ctx.currentTime + 0.18);
    }
    else if (type === 'hack') {
      let t = ctx.currentTime;
      for (let i = 0; i < 7; i++) {
        const sweepOsc = ctx.createOscillator();
        const sweepGain = ctx.createGain();
        sweepOsc.connect(sweepGain);
        sweepGain.connect(ctx.destination);

        sweepOsc.type = 'sawtooth';
        sweepOsc.frequency.setValueAtTime(250 + (i % 2) * 500, t);
        sweepOsc.frequency.linearRampToValueAtTime(150 + (i % 2) * 900, t + 0.12);

        sweepGain.gain.setValueAtTime(0.03, t);
        sweepGain.gain.exponentialRampToValueAtTime(0.001, t + 0.12);

        sweepOsc.start(t);
        sweepOsc.stop(t + 0.12);
        t += 0.14;
      }
    }
  } catch (e) {
    console.error("Beep audio error:", e);
  }
}

// ==========================================================================
// 3. CANVAS ANIMATIONS (Matrix digital rain & particles physics)
// ==========================================================================

// --- Matrix Code Rain (CLI Background) ---
let matrixCanvas = null;
let matrixCtx = null;
let matrixAnimFrame = null;
let matrixActive = false;
let matrixTimeout = null;

function initMatrixRain() {
  matrixCanvas = document.getElementById('matrix-canvas');
  if (!matrixCanvas) return;
  matrixCtx = matrixCanvas.getContext('2d');
  resizeMatrixCanvas();
  window.addEventListener('resize', resizeMatrixCanvas);
}

function resizeMatrixCanvas() {
  if (matrixCanvas) {
    matrixCanvas.width = window.innerWidth;
    matrixCanvas.height = window.innerHeight;
  }
}

function startMatrixEffect(durationMs = 12000) {
  if (matrixActive) return;
  matrixActive = true;
  matrixCanvas.style.opacity = '0.35';

  const columns = Math.floor(matrixCanvas.width / 18);
  const drops = Array(columns).fill(1);
  const chars = "ｦｧｨｩｪｫｬｭｮｯｰｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ1234567890BCDFGHIJKLMNPQRSTVWXYZ";

  function drawMatrix() {
    if (!matrixActive) return;

    // Low opacity background fill to leave trail
    const isDark = document.body.getAttribute('data-theme') === 'dark';
    matrixCtx.fillStyle = isDark ? 'rgba(5, 7, 5, 0.05)' : 'rgba(243, 243, 235, 0.05)';
    matrixCtx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);

    matrixCtx.font = "14px monospace";

    for (let i = 0; i < drops.length; i++) {
      const text = chars[Math.floor(Math.random() * chars.length)];

      // Determine green shade based on dark/light theme
      matrixCtx.fillStyle = isDark ? '#39ff14' : '#1d331d';

      const x = i * 18;
      const y = drops[i] * 18;

      matrixCtx.fillText(text, x, y);

      if (y > matrixCanvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }

    matrixAnimFrame = requestAnimationFrame(drawMatrix);
  }

  drawMatrix();
  playBeep('hack');

  if (matrixTimeout) clearTimeout(matrixTimeout);
  matrixTimeout = setTimeout(() => {
    stopMatrixEffect();
  }, durationMs);
}

function stopMatrixEffect() {
  matrixActive = false;
  if (matrixAnimFrame) cancelAnimationFrame(matrixAnimFrame);
  if (matrixCanvas) {
    matrixCanvas.style.opacity = '0.15';
    // Clear canvas
    matrixCtx.clearRect(0, 0, matrixCanvas.width, matrixCanvas.height);
  }
}

// --- Dynamic Physics Particles (Simple Mode Background) ---
let particlesCanvas = null;
let particlesCtx = null;
let particlesAnimFrame = null;
let particlesList = [];
let particlesActive = false;
const mouse = { x: null, y: null, radius: 120 };

function initParticlesBackground() {
  particlesCanvas = document.getElementById('particles-canvas');
  if (!particlesCanvas) return;
  particlesCtx = particlesCanvas.getContext('2d');
  resizeParticlesCanvas();
  window.addEventListener('resize', resizeParticlesCanvas);

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });
}

function resizeParticlesCanvas() {
  if (particlesCanvas) {
    particlesCanvas.width = window.innerWidth;
    particlesCanvas.height = window.innerHeight;
    if (particlesActive) createParticles();
  }
}

class Particle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = Math.random() * 2 + 1.2;
    this.baseX = this.x;
    this.baseY = this.y;
    this.density = (Math.random() * 15) + 8;
    this.vx = (Math.random() * 0.7) - 0.35;
    this.vy = (Math.random() * 0.7) - 0.35;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;

    if (this.x < 0 || this.x > particlesCanvas.width) this.vx = -this.vx;
    if (this.y < 0 || this.y > particlesCanvas.height) this.vy = -this.vy;

    if (mouse.x !== null && mouse.y !== null) {
      let dx = mouse.x - this.x;
      let dy = mouse.y - this.y;
      let distance = Math.hypot(dx, dy);

      if (distance < mouse.radius) {
        let force = (mouse.radius - distance) / mouse.radius;
        let directionX = dx / distance;
        let directionY = dy / distance;
        this.x -= directionX * force * 5;
        this.y -= directionY * force * 5;
      }
    }
  }

  draw() {
    const isDark = document.body.getAttribute('data-theme') === 'dark';
    particlesCtx.fillStyle = isDark ? 'rgba(59, 130, 246, 0.38)' : 'rgba(37, 99, 235, 0.25)';
    particlesCtx.beginPath();
    particlesCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    particlesCtx.closePath();
    particlesCtx.fill();
  }
}

function createParticles() {
  particlesList = [];
  const numParticles = Math.floor((particlesCanvas.width * particlesCanvas.height) / 11000);
  for (let i = 0; i < numParticles; i++) {
    const x = Math.random() * particlesCanvas.width;
    const y = Math.random() * particlesCanvas.height;
    particlesList.push(new Particle(x, y));
  }
}

function startParticlesBackground() {
  if (particlesActive || !particlesCanvas || !particlesCtx) return;
  particlesActive = true;
  createParticles();

  function animateParticles() {
    if (!particlesActive) return;
    particlesCtx.clearRect(0, 0, particlesCanvas.width, particlesCanvas.height);

    const isDark = document.body.getAttribute('data-theme') === 'dark';
    const connectionColor = isDark ? 'rgba(148, 163, 184, 0.12)' : 'rgba(100, 116, 139, 0.12)';

    for (let i = 0; i < particlesList.length; i++) {
      particlesList[i].update();
      particlesList[i].draw();

      for (let j = i + 1; j < particlesList.length; j++) {
        let dx = particlesList[i].x - particlesList[j].x;
        let dy = particlesList[i].y - particlesList[j].y;
        let dist = Math.hypot(dx, dy);

        if (dist < 110) {
          particlesCtx.strokeStyle = connectionColor;
          particlesCtx.lineWidth = 1;
          particlesCtx.beginPath();
          particlesCtx.moveTo(particlesList[i].x, particlesList[i].y);
          particlesCtx.lineTo(particlesList[j].x, particlesList[j].y);
          particlesCtx.stroke();
        }
      }
    }

    particlesAnimFrame = requestAnimationFrame(animateParticles);
  }

  animateParticles();
}

function stopParticlesBackground() {
  particlesActive = false;
  if (particlesAnimFrame) cancelAnimationFrame(particlesAnimFrame);
  if (particlesCtx) {
    particlesCtx.clearRect(0, 0, particlesCanvas.width, particlesCanvas.height);
  }
}

// ==========================================================================
// 4. VIRTUAL FILESYSTEM & CLI TERMINAL CONTROLLER
// ==========================================================================

let shellHistory = [];
let historyIndex = -1;
let shellCurrentDir = "~"; // start in home
let virtualFS = {
  "~": {
    type: "dir",
    children: ["projects", "about.txt", "resume.pdf"]
  },
  "~/projects": {
    type: "dir",
    children: PROJECTS.map(p => p.id)
  }
};

// Seed individual file paths and project paths
PROJECTS.forEach(p => {
  virtualFS[`~/projects/${p.id}`] = {
    type: "dir",
    projectData: p,
    children: ["source.url"]
  };
  virtualFS[`~/projects/${p.id}/source.url`] = {
    type: "file",
    content: `${p.pageLink ? `App Page: https://rafi3.netlify.app/${p.pageLink}\n` : ''}${p.liveLink ? `${p.liveLinkText || 'Live Site'}: ${p.liveLink}\n` : ''}Link (${p.linkText}): ${p.link}\nAccess URL directly in Simple Mode or type 'cd ..' to go back.`
  };
});

virtualFS["~/about.txt"] = {
  type: "file",
  content: `Biography — Rafi Athallah
===========================
I am a passionate software engineer and competitive systems developer based in Indonesia.
I specialize in constructing performant server layers, developer utilities, smart automation, and retro arcade titles.
Fueled by building clean abstractions, I enjoy optimizing backend pipelines and developing cross-platform applications.

Acquisitions & Medals:
- Gold Medal Champion in Informatics (OSTN 2023)
- Gold Medal Champion in Software Engineering (IASC 2023)
- Active Security Discloser (Telkom Indonesia Bug Bounty)`
};

virtualFS["~/resume.pdf"] = {
  type: "file",
  content: `Resume PDF Mock file. 
Type the command 'resume' to trigger direct browser download/printing of the professional portfolio layout.`
};

// Help descriptions table
const COMMANDS_HELP = {
  "help": "Display list of commands",
  "whoami": "Display portfolio owner intro card & links",
  "ls": "List files and directories in current working space",
  "cd [dir]": "Change path directories (e.g. 'cd projects', 'cd ..')",
  "cat [file]": "Read text file files (e.g. 'cat about.txt')",
  "social": "List interactive links to social networks",
  "skills": "Show technical engineering expertise stats",
  "education": "Show qualifications and educational history",
  "experience": "Show professional background timeline",
  "contact": "Show channels to establish contact",
  "clear": "Flush terminal outputs",
  "theme": "Toggle visual theme styling",
  "date": "Check local hardware system clock",
  "echo [text]": "Output specified string input to terminal",
  "neofetch": "Render system statistics cards",
  "repo": "List primary GitHub repositories",
  "resume": "Download or print PDF profile structure",
  "matrix": "Initialize digital matrix stream overlay",
  "hack": "Trigger temporary mock connection security bypass",
  "exit": "Reset host terminal connections"
};

// Handle Tab Autocomplete
function handleTabAutocomplete(inputText) {
  inputText = inputText.trim();
  const args = inputText.split(/\s+/);
  const cmd = args[0];
  const target = args[1] || "";

  if (args.length === 1) {
    // Autocompleting commands
    const matched = Object.keys(COMMANDS_HELP).map(c => c.split(" ")[0]).filter(c => c.startsWith(cmd));
    if (matched.length === 1) {
      return matched[0] + " ";
    } else if (matched.length > 1) {
      appendTerminalOutput(`\n${matched.join("   ")}`);
      return cmd;
    }
  } else if (args.length === 2 && (cmd === 'cd' || cmd === 'cat')) {
    // Autocompleting targets in the current folder
    let currentPath = shellCurrentDir;
    let list = virtualFS[currentPath] ? virtualFS[currentPath].children : [];
    const matched = list.filter(item => item.startsWith(target));
    if (matched.length === 1) {
      return `${cmd} ${matched[0]}`;
    } else if (matched.length > 1) {
      appendTerminalOutput(`\n${matched.join("   ")}`);
      return `${cmd} ${target}`;
    }
  }
  return inputText;
}

// Process single CLI Command
function processCommand(rawInput) {
  const line = rawInput.trim();
  if (line) {
    shellHistory.push(line);
    localStorage.setItem('portfolio_cli_history', JSON.stringify(shellHistory.slice(-50)));
  }
  historyIndex = -1;

  // Show input prompt printed in output list
  const outBody = document.getElementById('terminal-body-content');
  const inputPromptHtml = `<div class="term-line"><span class="term-prompt">visitor@portfolio:${shellCurrentDir.replace('~', '')}$</span> <span class="term-cmd">${escapeHtml(rawInput)}</span></div>`;
  outBody.insertAdjacentHTML('beforeend', inputPromptHtml);

  if (!line) {
    scrollToBottom();
    return;
  }

  const tokens = line.split(/\s+/);
  const cmd = tokens[0].toLowerCase();
  const arg = tokens.slice(1).join(" ");

  playBeep('normal');

  // Commands Switchboard
  switch (cmd) {
    case 'help':
      let helpLines = "Available Commands:\n===================\n";
      for (const [k, v] of Object.entries(COMMANDS_HELP)) {
        helpLines += `${k.padEnd(16)} - ${v}\n`;
      }
      appendTerminalOutput(helpLines);
      break;

    case 'whoami':
      appendTerminalOutput(`Owner: Rafi Athallah
Role: Software Engineer / Game Developer
Intro: Custom full-stack backend components, IoT circuitry developer, and competitive systems designer.
Status: Active and open for collaborative work or contract inquiries.`);
      break;

    case 'ls':
      executeLs();
      break;

    case 'cd':
      executeCd(arg);
      break;

    case 'cat':
      executeCat(arg);
      break;

    case 'social':
      const socialHtml = `Social channels:
- <a href="https://github.com/rafiathallah3" target="_blank" class="text-success">GitHub</a>
- <a href="https://www.linkedin.com/in/rafi-athallah-14b16a229/" target="_blank" class="text-success">LinkedIn</a>
- <a href="https://www.instagram.com/rafi._athallah/" target="_blank" class="text-success">Instagram</a>
- <a href="https://www.youtube.com/@rafiathallah6364/" target="_blank" class="text-success">YouTube</a>`;
      appendTerminalOutput(socialHtml, true);
      break;

    case 'skills':
      let skillText = "Categorized Skills:\n===================\n";
      for (const [cat, items] of Object.entries(SKILLS)) {
        const title = cat.toUpperCase().padEnd(10);
        skillText += `${title}: ${items.join(", ")}\n`;
      }
      appendTerminalOutput(skillText);
      break;

    case 'education':
      let eduText = "Educational history:\n====================\n";
      EDUCATION.forEach(e => {
        eduText += `[${e.date}] ${e.title}\n  Institution: ${e.institution}\n  Detail: ${e.description}\n\n`;
      });
      appendTerminalOutput(eduText);
      break;

    case 'experience':
      let expText = "Project & Work Experience Timeline:\n===================================\n";
      EXPERIENCES.forEach(e => {
        expText += `[${e.date}] ${e.title} — ${e.company}\n  Details: ${e.description}\n\n`;
      });
      appendTerminalOutput(expText);
      break;

    case 'contact':
      appendTerminalOutput(`Contact points:
- Email: rafiathallah.business@gmail.com (mock) / rafiathallah3@gmail.com
- Discord: rafiathallah (or rafi._athallah)
- GitHub: github.com/rafiathallah3
- LinkedIn: linkedin.com/in/rafi-athallah-14b16a229`);
      break;

    case 'clear':
      outBody.innerHTML = "";
      break;

    case 'theme':
      toggleThemePreference();
      appendTerminalOutput(`System theme switched to: ${document.body.getAttribute('data-theme').toUpperCase()} MODE.`);
      break;

    case 'date':
      appendTerminalOutput(new Date().toString());
      break;

    case 'echo':
      appendTerminalOutput(arg);
      break;

    case 'neofetch':
      executeNeofetch();
      break;

    case 'repo':
      let repoText = "Primary Repositories (GitHub):\n==============================\n";
      PROJECTS.slice(0, 8).forEach(p => {
        repoText += `- <a href="${p.link}" target="_blank" class="text-success">${p.title}</a> [${p.tech.join(", ")}]\n`;
      });
      appendTerminalOutput(repoText, true);
      break;

    case 'resume':
      appendTerminalOutput("Opening CV PDF (public/project/cv.pdf)...");
      window.open('public/project/cv.pdf', '_blank', 'noopener,noreferrer');
      break;

    case 'matrix':
      appendTerminalOutput("[MATRIX DECRYPTION STREAM INITIALIZED] - Running canvas rain for 12s...");
      startMatrixEffect();
      break;

    case 'hack':
      executeHackAnimation();
      break;

    case 'exit':
      executeExitAnimation();
      break;

    // Easter Eggs
    case 'sudo':
      appendTerminalOutput("Error: visitor is not in the sudoers file. This incident will be reported.");
      playBeep('error');
      break;
    case 'coffee':
      appendTerminalOutput("☕ Brewing a fresh virtual cup of Java. Sit back, developer!");
      break;
    case 'secret':
      appendTerminalOutput("🐰 You found the Easter egg! Fun fact: Rafi has a gold medal in competitive cyber security bug bounty!");
      playBeep('success');
      break;
    case 'git':
      appendTerminalOutput("Command 'git' not found, did you mean: 'repo'?");
      break;

    default:
      appendTerminalOutput(`Command not found: '${escapeHtml(cmd)}'. Type 'help' to review available routines.`);
      playBeep('error');
  }

  scrollToBottom();
}

function executeLs() {
  const node = virtualFS[shellCurrentDir];
  if (!node) {
    appendTerminalOutput("ls: internal file pointer error");
    return;
  }
  let out = "";
  node.children.forEach(cName => {
    const fullPath = shellCurrentDir === "~" ? `~/${cName}` : `${shellCurrentDir}/${cName}`;
    const childNode = virtualFS[fullPath];
    if (childNode && childNode.type === 'dir') {
      out += `d--x--x--x   <span class="text-success">${cName}/</span>\n`;
    } else {
      out += `-r--r--r--   ${cName}\n`;
    }
  });
  appendTerminalOutput(out, true);
}

function executeCd(target) {
  if (!target || target === "~") {
    shellCurrentDir = "~";
    updatePromptPrefix();
    return;
  }

  if (target === "..") {
    if (shellCurrentDir === "~") {
      appendTerminalOutput("cd: already at system root directory");
    } else if (shellCurrentDir.startsWith("~/projects/")) {
      shellCurrentDir = "~/projects";
    } else if (shellCurrentDir === "~/projects") {
      shellCurrentDir = "~";
    }
    updatePromptPrefix();
    return;
  }

  // Handle relative cd
  let checkPath = "";
  if (shellCurrentDir === "~") {
    checkPath = `~/${target}`;
  } else {
    checkPath = `${shellCurrentDir}/${target}`;
  }

  if (virtualFS[checkPath]) {
    if (virtualFS[checkPath].type === 'dir') {
      shellCurrentDir = checkPath;
      updatePromptPrefix();
      // If it's a project folder, show project details automatically!
      if (checkPath.startsWith("~/projects/") && virtualFS[checkPath].projectData) {
        const p = virtualFS[checkPath].projectData;
        const pageLine = p.pageLink ? `\nApp Page    : <a href="${p.pageLink}" class="text-success">${p.pageLinkText || 'Open App Page'}</a>` : '';
        const liveLine = p.liveLink ? `\nLive Link   : <a href="${p.liveLink}" target="_blank" rel="noopener noreferrer" class="text-success">${p.liveLinkText || 'Live Site'}</a>` : '';
        appendTerminalOutput(`\nPROJECT PROFILE: ${p.title}
=======================================
Description : ${p.description}
Technologies: ${p.tech.join(", ")}${pageLine}${liveLine}
Source Link : <a href="${p.link}" target="_blank" rel="noopener noreferrer" class="text-success">${p.linkText}</a>`, true);
      }
    } else {
      appendTerminalOutput(`cd: not a directory: ${target}`);
      playBeep('error');
    }
  } else {
    appendTerminalOutput(`cd: directory not found: ${target}`);
    playBeep('error');
  }
}

function executeCat(target) {
  if (!target) {
    appendTerminalOutput("cat: missing filename. E.g. 'cat about.txt'");
    playBeep('error');
    return;
  }

  let checkPath = "";
  if (shellCurrentDir === "~") {
    checkPath = `~/${target}`;
  } else {
    checkPath = `${shellCurrentDir}/${target}`;
  }

  if (virtualFS[checkPath]) {
    if (virtualFS[checkPath].type === 'file') {
      appendTerminalOutput(virtualFS[checkPath].content);
    } else {
      appendTerminalOutput(`cat: read failure: ${target} is a directory`);
      playBeep('error');
    }
  } else {
    appendTerminalOutput(`cat: file not found: ${target}`);
    playBeep('error');
  }
}

function executeNeofetch() {
  const isDark = document.body.getAttribute('data-theme') === 'dark';
  const logo = `
    /\\_/\\
   ( o.o )
    > ^ <
   /     \\
  `;
  const info = `
Owner      : Rafi Athallah
OS         : rafi-os
Host       : Portfolio Terminal
Kernel     : Native JS v2.6
Uptime     : 100% stable
Shell      : WebTerminal v1.5
Resolution : ${window.innerWidth}x${window.innerHeight}
Theme      : ${isDark ? 'Dark (Cyberpunk)' : 'Light (CRT Paper)'}
Stack      : Go, Node.js, Python, C++, C#
Medals     : Gold Medal OSTN & IASC 2023
  `;

  // Arrange logo and info side-by-side on desktop
  if (window.innerWidth > 600) {
    const logoLines = logo.trim().split("\n");
    const infoLines = info.trim().split("\n");
    let merged = "";
    const maxLength = Math.max(logoLines.length, infoLines.length);
    for (let i = 0; i < maxLength; i++) {
      const left = (logoLines[i] || "").padEnd(16);
      const right = infoLines[i] || "";
      merged += `${left}${right}\n`;
    }
    appendTerminalOutput(merged);
  } else {
    appendTerminalOutput(`${logo}\n${info}`);
  }
}

function executeHackAnimation() {
  const inputField = document.getElementById('cli-input-field');
  if (inputField) inputField.disabled = true; // lock inputs

  let steps = [
    { text: "\n[!] SCANNING NETWORK GATEWAYS...", delay: 200, type: 'info' },
    { text: "[!] TARGET IDENTIFIED: 192.168.100.45:8080", delay: 600, type: 'info' },
    { text: "[*] ATTEMPTING EXPLOIT: SQL Injection & Buffer Overflow...", delay: 1100, type: 'info' },
    { text: "    bypass_firewall(v5.3) -> CONNECTED.", delay: 1500, type: 'success' },
    { text: "[!] EXTRACTING DATA SHARES...", delay: 1900, type: 'info' },
    { text: "    DOWNLOAD: [=============>              ] 48% (about.txt)", delay: 2200, type: 'info' },
    { text: "    DOWNLOAD: [===========================>] 100% (credentials.db)", delay: 2600, type: 'success' },
    { text: "[!] DECRYPTING CREDENTIALS STORE...", delay: 3000, type: 'info' },
    { text: "    Key mismatch. Falling back to dictionary attack...", delay: 3400, type: 'warn' },
    { text: "    Success! Decrypted in 234ms. Admin password found: 'r4f1_k33l'", delay: 3800, type: 'success' },
    { text: "[+] ELEVATING PRIVILEGES TO ROOT...", delay: 4200, type: 'info' },
    { text: "===============================================", delay: 4500, type: 'success' },
    { text: "   ACCESS GRANTED. YOU ARE NOW ADMIN OF LOCALHOST", delay: 4600, type: 'success' },
    { text: "===============================================\n", delay: 4700, type: 'success' }
  ];

  playBeep('hack');

  steps.forEach(s => {
    setTimeout(() => {
      let colorClass = "term-output";
      if (s.type === 'success') colorClass = "text-success";
      if (s.type === 'warn') colorClass = "text-warning";

      const outBody = document.getElementById('terminal-body-content');
      outBody.insertAdjacentHTML('beforeend', `<div class="term-line ${colorClass}">${s.text}</div>`);
      scrollToBottom();

      // Unlock input on final step
      if (s === steps[steps.length - 1]) {
        if (inputField) {
          inputField.disabled = false;
          inputField.focus();
        }
        playBeep('success');
      }
    }, s.delay);
  });
}

function executeExitAnimation() {
  const inputField = document.getElementById('cli-input-field');
  if (inputField) inputField.disabled = true;

  appendTerminalOutput("\n[!] WARNING: SESSION EXIT INITIALIZED.\nTerminating SSH connection on host...");
  playBeep('error');

  setTimeout(() => {
    appendTerminalOutput("Closing sockets... Done.\nFreespace cleared.\nConnection closed.");
    // Clear terminal screen and show bootup sequence again
    setTimeout(() => {
      const outBody = document.getElementById('terminal-body-content');
      outBody.innerHTML = "";
      if (inputField) inputField.disabled = false;
      showTerminalBootup();
    }, 1200);
  }, 1000);
}

function updatePromptPrefix() {
  const prefix = document.getElementById('cli-prompt-prefix');
  if (prefix) {
    prefix.textContent = `visitor@portfolio:${shellCurrentDir.replace('~', '')}$`;
  }
}

function appendTerminalOutput(text, isHtml = false) {
  const outBody = document.getElementById('terminal-body-content');
  if (!outBody) return;

  const content = isHtml ? text : escapeHtml(text);
  const outHtml = `<div class="term-line term-output">${content}</div>`;
  outBody.insertAdjacentHTML('beforeend', outHtml);
}

function scrollToBottom() {
  const body = document.getElementById('terminal-body');
  if (body) {
    body.scrollTop = body.scrollHeight;
  }
}

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Simulated booting sequence
function showTerminalBootup() {
  const inputField = document.getElementById('cli-input-field');
  if (inputField) inputField.disabled = true;

  const bootLines = [
    { text: "RAFI OS Bootloader v2.6.4", delay: 100 },
    { text: "INITIALIZING CPU REGISTERS... OK", delay: 250 },
    { text: "ALLOCATING STATIC MEMORIES... 1024MB OK", delay: 400 },
    { text: "LOADING VIRTUAL FILESYSTEM... OK", delay: 550 },
    { text: "ESTABLISHING SSH SECURE CHANNELS... OK", delay: 700 },
    { text: "-------------------------------------------------", delay: 850 },
    {
      text: `Welcome to Rafi Athallah Portfolio terminal shell.
Type 'help' to inspect available routines,
or click the 'Simple Mode' nav bar switch to run visual elements.`, delay: 1050
    }
  ];

  bootLines.forEach(b => {
    setTimeout(() => {
      appendTerminalOutput(b.text);
      scrollToBottom();

      if (b === bootLines[bootLines.length - 1]) {
        if (inputField) {
          inputField.disabled = false;
          inputField.focus();
        }
        playBeep('success');
      }
    }, b.delay);
  });
}

// ==========================================================================
// 5. SIMPLE PORTFOLIO VIEW GENERATOR
// ==========================================================================

const PROJECTS_INITIAL_VISIBLE = 12;
let activeProjectFilter = 'all';
let showAllProjects = false;

function renderSimplePortfolio() {
  // Render Projects Grid
  const projectsGrid = document.getElementById('simple-projects-grid');
  if (projectsGrid) {
    projectsGrid.innerHTML = PROJECTS.map((p, idx) => {
      const hasPrimaryLink = Boolean(p.pageLink || p.liveLink);
      return `
      <div class="col-md-6 col-lg-4 project-card-item" data-category="${p.category}" data-index="${idx}">
        <div class="project-card-simple">
          <div class="project-img-wrapper-simple${p.imageClass ? ' ' + p.imageClass : ''}">
            <img src="${p.image}" alt="${p.title}" loading="lazy">
          </div>
          <div class="project-content-simple">
            <h3 class="project-title-simple">${p.title}</h3>
            <p class="project-desc-simple">${p.description}</p>
            <div class="mb-3 d-flex flex-wrap gap-1">
              ${p.tech.map(t => `<span class="tag-badge-simple">${t}</span>`).join('')}
            </div>
            <div class="project-links-simple mt-auto">
              ${p.pageLink ? `<a href="${p.pageLink}" class="project-link-simple">${p.pageLinkText || 'Details'} <i class="bi bi-arrow-right"></i></a>` : ''}
              ${p.liveLink ? `<a href="${p.liveLink}" target="_blank" rel="noopener noreferrer" class="project-link-simple">${p.liveLinkText || 'Live Site'} <i class="bi bi-arrow-up-right"></i></a>` : ''}
              ${p.link !== '#' ? `<a href="${p.link}" target="_blank" rel="noopener noreferrer" class="project-link-simple${hasPrimaryLink ? ' project-link-secondary' : ''}">${p.linkText} <i class="bi bi-arrow-up-right"></i></a>` : `<span class="text-secondary" style="font-size:0.84rem;">${p.linkText}</span>`}
            </div>
          </div>
        </div>
      </div>
    `;
    }).join('');
    applyProjectVisibility();
  }

  // Render Compact Certifications List
  const certsList = document.getElementById('simple-certs-list');
  if (certsList) {
    certsList.innerHTML = CERTIFICATIONS.map(c => `
      <div class="cert-row">
        <div>
          <h3 class="cert-title">${c.title}</h3>
          <div class="cert-issuer">${c.issuer}</div>
        </div>
        <button type="button" class="btn-cert-view btn-view-cert"
                data-cert-img="${c.image}"
                data-cert-title="${c.title}">
          View
        </button>
      </div>
    `).join('');

    // Wire cert modal events
    document.querySelectorAll('.btn-view-cert').forEach(btn => {
      btn.addEventListener('click', () => {
        const imgUrl = btn.getAttribute('data-cert-img');
        const title = btn.getAttribute('data-cert-title');

        const lightbox = document.getElementById('cert-lightbox');
        const lightboxImg = document.getElementById('lightbox-img');
        const lightboxCaption = document.getElementById('lightbox-caption');

        if (lightbox && lightboxImg && lightboxCaption) {
          lightboxImg.src = imgUrl;
          lightboxCaption.textContent = title;
          lightbox.classList.add('active');
          document.body.style.overflow = 'hidden';
        }
      });
    });
  }

  // Render Experience Timeline
  const expTimeline = document.getElementById('simple-experience-timeline');
  if (expTimeline) {
    expTimeline.innerHTML = EXPERIENCES.map(e => `
      <div class="timeline-item">
        <div class="timeline-dot"></div>
        <div class="timeline-date">${e.date}</div>
        <h4 class="timeline-title">${e.title}</h4>
        <div class="timeline-subtitle">${e.company}</div>
        <p class="text-muted" style="font-size:0.95rem;">${e.description}</p>
      </div>
    `).join('');
  }

  // Render Education Timeline
  const eduTimeline = document.getElementById('simple-education-timeline');
  if (eduTimeline) {
    eduTimeline.innerHTML = EDUCATION.map(e => `
      <div class="timeline-item">
        <div class="timeline-dot"></div>
        <div class="timeline-date">${e.date}</div>
        <h4 class="timeline-title">${e.title}</h4>
        <div class="timeline-subtitle">${e.institution}</div>
        <p class="text-muted" style="font-size:0.95rem;">${e.description}</p>
      </div>
    `).join('');
  }
}

function applyProjectVisibility() {
  const cards = document.querySelectorAll('.project-card-item');
  cards.forEach((card, idx) => {
    const cat = card.getAttribute('data-category');
    const matchesCategory = activeProjectFilter === 'all' || cat === activeProjectFilter;
    const withinLimit = activeProjectFilter !== 'all' || showAllProjects || idx < PROJECTS_INITIAL_VISIBLE;

    if (matchesCategory && withinLimit) {
      card.classList.remove('d-none-important');
    } else {
      card.classList.add('d-none-important');
    }
  });

  const moreWrap = document.getElementById('projects-more-wrap');
  const toggleBtn = document.getElementById('projects-toggle-btn');
  if (moreWrap && toggleBtn) {
    if (activeProjectFilter === 'all' && PROJECTS.length > PROJECTS_INITIAL_VISIBLE) {
      moreWrap.classList.remove('d-none-important');
      toggleBtn.textContent = showAllProjects
        ? 'Show fewer'
        : `Show all ${PROJECTS.length} projects`;
      toggleBtn.setAttribute('aria-expanded', showAllProjects ? 'true' : 'false');
    } else {
      moreWrap.classList.add('d-none-important');
    }
  }
}

// Handle Project Filter Bindings
function bindProjectFilters() {
  const tabs = document.querySelectorAll('.filter-tab-btn');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      activeProjectFilter = tab.getAttribute('data-filter') || 'all';
      applyProjectVisibility();
    });
  });

  const toggleBtn = document.getElementById('projects-toggle-btn');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      showAllProjects = !showAllProjects;
      applyProjectVisibility();
    });
  }
}

// ==========================================================================
// 6. GLOBAL INITIALIZATIONS, ROUTING & LAYOUT SWAPPERS
// ==========================================================================

// Global Theme Switcher
function setTheme(theme) {
  document.body.setAttribute('data-theme', theme);
  localStorage.setItem('portfolio_theme_pref', theme);

  // Update Theme Icon
  const themeIcon = document.getElementById('theme-toggle-icon');
  if (themeIcon) {
    if (theme === 'dark') {
      themeIcon.className = "bi bi-sun-fill";
    } else {
      themeIcon.className = "bi bi-moon-fill";
    }
  }
}

function toggleThemePreference() {
  const current = document.body.getAttribute('data-theme') || 'light';
  setTheme(current === 'dark' ? 'light' : 'dark');

  // Re-draw animations to align with theme changes
  if (matrixActive) {
    stopMatrixEffect();
    startMatrixEffect();
  }
}

// Mode Switcher Engine (CLI vs Simple Mode)
let currentMode = 'simple';

function switchMode(mode) {
  if (mode === currentMode) return;
  currentMode = mode;

  const cliView = document.getElementById('cli-view');
  const simpleView = document.getElementById('simple-view');

  const cliBtn = document.getElementById('nav-btn-cli');
  const simpleBtn = document.getElementById('nav-btn-simple');

  localStorage.setItem('portfolio_mode_pref', mode);

  const fromView = mode === 'simple' ? cliView : simpleView;
  const toView = mode === 'simple' ? simpleView : cliView;

  const activeBtn = mode === 'simple' ? simpleBtn : cliBtn;
  const inactiveBtn = mode === 'simple' ? cliBtn : simpleBtn;

  // Keep Simple Mode quiet; only beep when entering CLI Mode
  if (mode === 'cli') {
    playBeep('success');
  }

  fromView.classList.add('fade-out');

  setTimeout(() => {
    fromView.classList.add('d-none-important');
    toView.classList.remove('d-none-important');
    toView.offsetHeight; // force reflow
    toView.classList.remove('fade-out');

    inactiveBtn.classList.remove('active-mode');
    activeBtn.classList.add('active-mode');

    if (mode === 'simple') {
      stopMatrixEffect();
      startParticlesBackground();
      renderSimplePortfolio();
      document.body.classList.add('simple-mode-active');
    } else {
      stopParticlesBackground();
      const outBody = document.getElementById('terminal-body-content');
      if (outBody) outBody.innerHTML = "";
      showTerminalBootup();
      document.body.classList.remove('simple-mode-active');
      const inputField = document.getElementById('cli-input-field');
      if (inputField) inputField.focus();
    }
  }, 220);
}

// Init Setup on Window Load (instant load, no fake boot overlay)
window.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('portfolio_theme_pref') || 'dark';
  setTheme(savedTheme);

  const savedMode = localStorage.getItem('portfolio_mode_pref') || 'simple';

  const savedHist = localStorage.getItem('portfolio_cli_history');
  if (savedHist) {
    shellHistory = JSON.parse(savedHist);
  }

  initMainViews(savedMode);

  // Lightbox close binds
  const lightbox = document.getElementById('cert-lightbox');
  if (lightbox) {
    const closeBtn = lightbox.querySelector('.lightbox-close');
    const closeLightbox = () => {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
      setTimeout(() => {
        const lightboxImg = document.getElementById('lightbox-img');
        if (lightboxImg) lightboxImg.src = '';
      }, 220);
    };

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
    });
  }
});

function initMainViews(initialMode) {
  initMatrixRain();
  initParticlesBackground();
  currentMode = initialMode;

  const cliView = document.getElementById('cli-view');
  const simpleView = document.getElementById('simple-view');

  const cliBtn = document.getElementById('nav-btn-cli');
  const simpleBtn = document.getElementById('nav-btn-simple');

  if (initialMode === 'simple') {
    cliView.classList.add('d-none-important', 'fade-out');
    simpleView.classList.remove('d-none-important', 'fade-out');
    simpleBtn.classList.add('active-mode');
    cliBtn.classList.remove('active-mode');

    startParticlesBackground();
    renderSimplePortfolio();
    document.body.classList.add('simple-mode-active');
  } else {
    simpleView.classList.add('d-none-important', 'fade-out');
    cliView.classList.remove('d-none-important', 'fade-out');
    cliBtn.classList.add('active-mode');
    simpleBtn.classList.remove('active-mode');

    const outBody = document.getElementById('terminal-body-content');
    if (outBody) outBody.innerHTML = "";
    showTerminalBootup();
    document.body.classList.remove('simple-mode-active');
  }

  bindProjectFilters();
  setupTerminalInputHandlers();
  setupGlobalControls();
}

function setupGlobalControls() {
  // Navbar toggle clicks
  const cliBtn = document.getElementById('nav-btn-cli');
  const simpleBtn = document.getElementById('nav-btn-simple');
  const themeBtn = document.getElementById('theme-toggle-btn');
  const soundBtn = document.getElementById('sound-toggle-btn');
  const soundIcon = document.getElementById('sound-toggle-icon');

  if (cliBtn) cliBtn.addEventListener('click', () => switchMode('cli'));
  if (simpleBtn) simpleBtn.addEventListener('click', () => switchMode('simple'));
  if (themeBtn) themeBtn.addEventListener('click', toggleThemePreference);

  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      if (soundIcon) {
        soundIcon.className = soundEnabled ? "bi bi-volume-up-fill" : "bi bi-volume-mute-fill";
      }
      playBeep('success');
    });
  }

  // Simple Mode form submission handler
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Basic validations
      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const message = document.getElementById('contact-message').value.trim();

      if (!name || !email || !message) {
        alert("Please complete all parameters.");
        playBeep('error');
        return;
      }

      playBeep('success');
      alert(`Thank you, ${name}! Your transmission has been received.`);
      contactForm.reset();
    });
  }
}

// Setup input interactions inside CLI Terminal
function setupTerminalInputHandlers() {
  const wrapper = document.getElementById('terminal-body');
  const inputField = document.getElementById('cli-input-field');
  const visibleTextSpan = document.getElementById('cli-visible-text');

  if (!wrapper || !inputField || !visibleTextSpan) return;

  // Auto-focus input when clicking anywhere on terminal
  wrapper.addEventListener('click', () => {
    inputField.focus();
  });

  // Keep visible mirror span updated with typing text
  inputField.addEventListener('input', (e) => {
    visibleTextSpan.textContent = e.target.value;
    playClickSound();
  });

  inputField.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const command = inputField.value;
      inputField.value = "";
      visibleTextSpan.textContent = "";
      processCommand(command);
    }

    // Command history cycling
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (shellHistory.length === 0) return;

      if (historyIndex === -1) {
        historyIndex = shellHistory.length - 1;
      } else if (historyIndex > 0) {
        historyIndex--;
      }

      inputField.value = shellHistory[historyIndex];
      visibleTextSpan.textContent = inputField.value;
      playClickSound();
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (shellHistory.length === 0 || historyIndex === -1) return;

      if (historyIndex < shellHistory.length - 1) {
        historyIndex++;
        inputField.value = shellHistory[historyIndex];
      } else {
        historyIndex = -1;
        inputField.value = "";
      }
      visibleTextSpan.textContent = inputField.value;
      playClickSound();
    }

    // Tab completion
    if (e.key === 'Tab') {
      e.preventDefault();
      const updatedText = handleTabAutocomplete(inputField.value);
      inputField.value = updatedText;
      visibleTextSpan.textContent = updatedText;
      playClickSound();
    }
  });
}