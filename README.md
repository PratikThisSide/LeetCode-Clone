<svg width="900" height="560" viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
<defs>
  <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#0d1117"/>
    <stop offset="50%" stop-color="#10141c"/>
    <stop offset="100%" stop-color="#0d1117"/>
  </linearGradient>
  <linearGradient id="border" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#58a6ff"/>
    <stop offset="50%" stop-color="#a371f7"/>
    <stop offset="100%" stop-color="#39d0d8"/>
    <animateTransform attributeName="gradientTransform" type="rotate" from="0 0.5 0.5" to="360 0.5 0.5" dur="8s" repeatCount="indefinite"/>
  </linearGradient>
  <filter id="glow"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <style>
    .mono{font-family:'Cascadia Code','Fira Code',Consolas,monospace;}
    .sub{fill:#8b949e;}
    .term{fill:#39d0d8;}
    .ok{fill:#3fb950;}
    .todo{fill:#6e7681;}
    @keyframes blink{0%,49%{opacity:1}50%,100%{opacity:0}}
    @keyframes pulse{0%{r:5;opacity:1}70%{r:11;opacity:0}100%{r:11;opacity:0}}
    @keyframes drift{0%{transform:translateY(0)}50%{transform:translateY(-14px)}100%{transform:translateY(0)}}
    @keyframes fadeIn{from{opacity:0}to{opacity:1}}
    .cursor{animation:blink 1s step-end infinite;}
    .pulse-ring{animation:pulse 1.6s ease-out infinite;}
    .particle{animation:drift 6s ease-in-out infinite;}
    .t1{animation:fadeIn .4s ease .2s both}
    .t2{animation:fadeIn .4s ease .6s both}
    .t3{animation:fadeIn .4s ease 1.0s both}
    .t4{animation:fadeIn .4s ease 1.4s both}
    .t5{animation:fadeIn .4s ease 1.8s both}
    .t6{animation:fadeIn .4s ease 2.2s both}
    .t7{animation:fadeIn .4s ease 2.6s both}
    .t8{animation:fadeIn .4s ease 3.0s both}
    .t9{animation:fadeIn .4s ease 3.4s both}
  </style>
</defs>

<rect width="900" height="560" rx="16" fill="url(#bg)"/>
<rect x="3" y="3" width="894" height="554" rx="14" fill="none" stroke="url(#border)" stroke-width="3" filter="url(#glow)"/>

<circle class="particle" cx="70" cy="60" r="2" fill="#58a6ff" opacity="0.7" style="animation-delay:0s"/>
<circle class="particle" cx="820" cy="90" r="2" fill="#a371f7" opacity="0.7" style="animation-delay:1.5s"/>
<circle class="particle" cx="780" cy="40" r="1.5" fill="#39d0d8" opacity="0.6" style="animation-delay:3s"/>
<circle class="particle" cx="40" cy="120" r="1.5" fill="#39d0d8" opacity="0.6" style="animation-delay:2s"/>

<text x="450" y="70" text-anchor="middle" class="mono" font-size="30" font-weight="700" fill="#e6edf3">🚧 Project Under Development<tspan class="cursor" fill="#58a6ff">_</tspan></text>
<text x="450" y="100" text-anchor="middle" class="mono sub" font-size="15">Building something awesome... new features are added every day.</text>

<!-- progress -->
<text x="80" y="145" class="mono sub" font-size="13">PROGRESS</text>
<rect x="80" y="155" width="740" height="14" rx="7" fill="#21262d"/>
<rect x="80" y="155" width="592" height="14" rx="7" fill="url(#border)"/>
<text x="830" y="166" class="mono" font-size="13" fill="#e6edf3">80%</text>

<!-- status card -->
<rect x="80" y="190" width="300" height="40" rx="8" fill="#161b22" stroke="#21262d"/>
<circle cx="105" cy="210" r="5" fill="#3fb950"/>
<circle class="pulse-ring" cx="105" cy="210" r="5" fill="none" stroke="#3fb950" stroke-width="2"/>
<text x="120" y="215" class="mono" font-size="13" fill="#e6edf3">Status: Active Development</text>

<!-- checklist -->
<g class="mono" font-size="13">
  <text x="80" y="255" class="ok t1">✔ Authentication</text>
  <text x="80" y="278" class="ok t2">✔ UI Design</text>
  <text x="80" y="301" class="ok t3">✔ Backend APIs</text>
  <text x="80" y="324" class="ok t4">✔ Database Integration</text>
  <text x="80" y="347" class="ok t5">✔ Theory and Roadmap Pages</text>
  <text x="320" y="255" class="todo t6">⬜ Online Java Compiler</text>
  <text x="320" y="278" class="todo t7">⬜ DSA Learning Engine</text>
  <text x="320" y="301" class="todo t8">⬜ Progress Tracking</text>
  <text x="320" y="324" class="todo t9">⬜ AI Hint System</text>
  <text x="320" y="347" class="todo">⬜ Deployment</text>
</g>

<!-- terminal -->
<rect x="80" y="375" width="740" height="155" rx="8" fill="#010409" stroke="#21262d"/>
<circle cx="100" cy="392" r="5" fill="#ff5f56"/>
<circle cx="118" cy="392" r="5" fill="#ffbd2e"/>
<circle cx="136" cy="392" r="5" fill="#27c93f"/>
<g class="mono term" font-size="12.5">
  <text x="95" y="415" class="t1">&gt; Initializing project...</text>
  <text x="95" y="433" class="t2">&gt; Installing dependencies...</text>
  <text x="95" y="451" class="t3">&gt; Compiling Java...</text>
  <text x="95" y="469" class="t4">&gt; Building frontend...</text>
  <text x="95" y="487" class="t5">&gt; Starting backend...</text>
  <text x="95" y="505" class="t6">&gt; Connecting database...</text>
  <text x="95" y="505" class="t7" dx="190">&gt; Loading DSA roadmap...</text>
  <text x="350" y="487" class="t8">&gt; Launching dev server...</text>
  <text x="95" y="520" class="t9" fill="#3fb950">&gt; Ready for development.<tspan class="cursor">_</tspan></text>
</g>

<text x="450" y="550" text-anchor="middle" class="mono sub" font-size="12">⚙️ 💻 🚀 📚 ☕ 🛠️ 🔥</text>
</svg>
