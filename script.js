// --- MOBILE NAVIGATION & SMOOTH SCROLL ---
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.innerHTML = navLinks.classList.contains('active') ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
        });
    }

    document.querySelectorAll('.nav-links li a, .hero-buttons a').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                if (navLinks) navLinks.classList.remove('active');
                if (hamburger) hamburger.innerHTML = '<i class="fas fa-bars"></i>';

                const targetElement = document.querySelector(href);
                if (targetElement) {
                    if (typeof locoScroll !== 'undefined' && locoScroll) {
                        locoScroll.scrollTo(targetElement);
                    } else {
                        targetElement.scrollIntoView({ behavior: 'smooth' });
                    }
                }
            }
        });
    });

    // --- TYPED.JS (FIXED STUTTER: Uses contentType text & 'and' to prevent HTML entity buffer delays) ---
    if (document.getElementById('typed-text') && typeof Typed !== 'undefined') {
        new Typed('#typed-text', {
            strings: [
                'Builder.',
                'Thinker.',
                '19 and Already Shipping.',
                'Computer Vision Builder.',
                'AI Developer.',
                'Cybersecurity Learner.'
            ],
            typeSpeed: 45,
            backSpeed: 25,
            backDelay: 1800,
            loop: true,
            contentType: 'text',
            cursorChar: '_'
        });
    }

    // --- ANIMATED COUNTERS IN ABOUT SECTION ---
    const counters = document.querySelectorAll('.counter[data-target]');
    if (counters.length > 0 && 'IntersectionObserver' in window) {
        const counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-target'), 10);
                if (isNaN(target)) return;
                let current = 0;
                const stepTime = Math.max(40, Math.floor(600 / target));
                const timer = setInterval(() => {
                    current += 1;
                    el.textContent = current;
                    if (current >= target) {
                        el.textContent = target;
                        clearInterval(timer);
                    }
                }, stepTime);
                observer.unobserve(el);
            });
        }, { threshold: 0.4 });
        counters.forEach(c => counterObserver.observe(c));
    }
});

// --- THREE.JS BACKGROUND (OPTIMIZED 60FPS) ---
const canvas = document.getElementById('bg-canvas');
if (canvas && typeof THREE !== 'undefined') {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: false, powerPreference: "high-performance" });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.2));

    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 350;
    const posArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 20;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

    const material = new THREE.PointsMaterial({
        size: 0.02,
        color: 0x00f5ff,
        transparent: true,
        opacity: 0.75,
        blending: THREE.AdditiveBlending
    });

    const particlesMesh = new THREE.Points(particlesGeometry, material);
    scene.add(particlesMesh);

    const linesMaterial = new THREE.LineBasicMaterial({ color: 0x00f5ff, transparent: true, opacity: 0.12 });
    const linesGeometry = new THREE.BufferGeometry();
    let linesMesh;
    let hologramMesh;

    if (window.innerWidth > 768) {
        linesMesh = new THREE.LineSegments(linesGeometry, linesMaterial);
        scene.add(linesMesh);

        const geo = new THREE.IcosahedronGeometry(1.6, 1);
        const mat = new THREE.MeshBasicMaterial({ color: 0xff00ff, wireframe: true, transparent: true, opacity: 0.35 });
        hologramMesh = new THREE.Mesh(geo, mat);
        hologramMesh.position.set(2.4, 0, 0);
        scene.add(hologramMesh);
    }

    camera.position.z = 5;

    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    let lastMouseMove = 0;
    document.addEventListener('mousemove', (event) => {
        const now = performance.now();
        if (now - lastMouseMove > 20) {
            mouseX = (event.clientX / window.innerWidth) * 2 - 1;
            mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
            lastMouseMove = now;
        }
    }, { passive: true });

    const clock = new THREE.Clock();
    let isCanvasVisible = true;

    const heroSection = document.getElementById('home');
    if (heroSection) {
        const observer = new IntersectionObserver((entries) => {
            isCanvasVisible = entries[0].isIntersecting;
        }, { threshold: 0 });
        observer.observe(heroSection);
    }

    document.addEventListener("visibilitychange", () => {
        isCanvasVisible = !document.hidden;
    });

    function animate() {
        requestAnimationFrame(animate);
        if (!isCanvasVisible) return;

        const elapsedTime = clock.getElapsedTime();

        particlesMesh.rotation.y = elapsedTime * 0.04;
        particlesMesh.rotation.x = elapsedTime * 0.015;

        targetX = mouseX * 0.4;
        targetY = mouseY * 0.4;

        particlesMesh.rotation.y += 0.03 * (targetX - particlesMesh.rotation.y);
        particlesMesh.rotation.x += 0.03 * (targetY - particlesMesh.rotation.x);

        if (window.innerWidth > 768 && linesMesh) {
            const positions = particlesGeometry.attributes.position.array;
            const linePositions = [];
            for (let i = 0; i < 40; i++) {
                for (let j = i + 1; j < 40; j++) {
                    const dx = positions[i * 3] - positions[j * 3];
                    const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
                    const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
                    if (dx * dx + dy * dy + dz * dz < 3.0) {
                        linePositions.push(
                            positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2],
                            positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]
                        );
                    }
                }
            }
            linesMesh.geometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
            linesMesh.rotation.copy(particlesMesh.rotation);
        }

        if (hologramMesh) {
            hologramMesh.rotation.y = elapsedTime * 0.15;
            hologramMesh.rotation.x = elapsedTime * 0.08;
            hologramMesh.rotation.x += 0.3 * targetY;
            hologramMesh.rotation.y += 0.3 * targetX;
            hologramMesh.position.y = Math.sin(elapsedTime * 0.8) * 0.15;
        }

        renderer.render(scene, camera);
    }
    animate();

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    }, { passive: true });
}

// --- LOCOMOTIVE SCROLL & GSAP ---
let locoScroll = null;
if (typeof LocomotiveScroll !== 'undefined') {
    locoScroll = new LocomotiveScroll({
        el: document.querySelector('[data-scroll-container]'),
        smooth: true,
        multiplier: 1.0,
        smartphone: { smooth: false },
        tablet: { smooth: false }
    });
}

const scrollProgressBar = document.getElementById('scroll-progress');

if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    if (locoScroll) {
        locoScroll.on("scroll", (args) => {
            ScrollTrigger.update();
            if (scrollProgressBar && args.limit.y > 0) {
                const progress = (args.scroll.y / args.limit.y) * 100;
                scrollProgressBar.style.width = `${progress}%`;
            }
        });

        ScrollTrigger.scrollerProxy("[data-scroll-container]", {
            scrollTop(value) {
                return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
            },
            getBoundingClientRect() {
                return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
            },
            pinType: document.querySelector("[data-scroll-container]").style.transform ? "transform" : "fixed"
        });

        ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
        ScrollTrigger.refresh();
    }
}

// --- PROJECT MODALS DATA ---
const projectData = {
    jeelytics: {
        title: 'JEElytics',
        description: `<h3>About JEElytics</h3>
<p>JEElytics is a complete AI-powered EdTech platform designed specifically for students preparing for competitive examinations such as JEE Main, JEE Advanced, BITSAT, CUET, MHT-CET, and NDA.</p>
<p>The platform is already live, indexed on Google, and has been optimized with strong SEO practices, making it easily discoverable through search engines. Every aspect of the website has been designed with a clean, modern, and futuristic user interface to provide students with the best possible learning experience.</p>
<h4>Secure Authentication</h4>
<p>Students can create an account using either their email and password or by signing in directly with their Google account. The authentication system is fully secure and provides a smooth onboarding experience.</p>
<p>Every new user is greeted with a short interactive guide that introduces the platform's features and helps them understand how to use JEElytics effectively.</p>
<h4>Dashboard</h4>
<p>After logging in, students are taken to a personalized dashboard that serves as the central hub of the platform. At the top-right corner, six primary navigation options are available.</p>
<h4>Premium Membership</h4>
<p>Students can instantly see whether they have an active Premium subscription. If they are using the free version, they can upgrade directly from this section. Premium plans are available at:</p>
<ul>
<li><strong>₹199 per month</strong></li>
<li><strong>₹1999 per year</strong></li>
</ul>
<h4>Profile</h4>
<p>The profile section displays the student's personal information, including their email address and profile avatar. Students can choose from multiple avatars to personalize their account.</p>
<p>The profile also includes:</p>
<ul>
<li>Achievement badges</li>
<li>Level and XP progression</li>
<li>Detailed performance statistics</li>
<li>Average score from the last 20 tests</li>
<li>Subject-wise performance analysis</li>
<li>Accuracy metrics</li>
<li>Test history</li>
<li>Daily learning streak</li>
</ul>
<p>This section motivates students by allowing them to track their progress over time.</p>
<h4>Study Groups</h4>
<p>JEElytics includes a fully integrated community feature where students can create or join study groups. Each group functions similarly to modern messaging platforms and includes features such as:</p>
<ul>
<li>Creating new groups</li>
<li>Joining existing groups</li>
<li>Admin controls</li>
<li>Group profile picture & description</li>
<li>Invite links & codes</li>
<li>Message editing & deletion</li>
<li>Replying to messages & Emoji reactions</li>
<li>Pinning & Copying messages</li>
<li>Read receipts (single tick and double tick)</li>
<li>Member management</li>
</ul>
<p>This allows students to collaborate, discuss doubts, and prepare together within the platform itself.</p>
<h4>Inbox</h4>
<p>The Inbox keeps students engaged by sending timely notifications and reminders. Examples include:</p>
<ul>
<li>Study reminders</li>
<li>Inactivity notifications</li>
<li>Platform announcements</li>
<li>Important updates & New feature releases</li>
<li>Learning tips</li>
</ul>
<p>This helps students maintain consistency throughout their preparation journey.</p>
<h4>Theme Customization</h4>
<p>Students can switch between <strong>Light Mode</strong> and <strong>Dark Mode</strong> according to their personal preference, providing a comfortable viewing experience during both day and night study sessions.</p>
<h4>Dashboard Statistics</h4>
<p>The dashboard provides quick insights into a student's learning progress by displaying:</p>
<ul>
<li>Total Tests Attempted</li>
<li>Average Score</li>
<li>Current Learning Streak</li>
</ul>
<p>These statistics are updated automatically after every completed assessment.</p>
<h4>AI-Powered Assessment System</h4>
<p>One of the core features of JEElytics is its intelligent test generation system. Students can fully customize their assessments by selecting:</p>
<ul>
<li><strong>Subject:</strong> Physics, Chemistry, Mathematics</li>
<li><strong>Chapter or Topic</strong></li>
<li><strong>Number of Questions:</strong> 3 Questions, 5 Questions, 25 Questions (20 MCQ + 5 Integer Type)</li>
<li><strong>Difficulty Level:</strong> CBSE Level, JEE Main Level, JEE Advanced Level</li>
</ul>
<p>Once these options are selected, the AI instantly generates a customized assessment tailored to the student's requirements.</p>
<h4>Smart Examination Interface</h4>
<p>During the assessment, students are provided with a clean examination environment that includes a live countdown timer, smooth navigation, responsive design, and a distraction-free interface. The experience closely resembles real competitive examinations.</p>
<h4>Detailed Performance Analysis</h4>
<p>Immediately after completing the assessment, students receive a comprehensive performance report. This includes:</p>
<ul>
<li>Overall Score & Percentage</li>
<li>Correct & Incorrect Answers</li>
<li>Accuracy & Time Taken</li>
<li>Concept Strength Analysis</li>
<li>Chapter-wise Performance</li>
<li>Detailed explanation for every question</li>
<li>Complete step-by-step solutions for both correct and incorrect answers</li>
</ul>
<p>This enables students to understand not only whether an answer was correct but also the reasoning behind it.</p>
<h4>Educational Articles & Video Lecture Section</h4>
<p>The platform also contains informative articles that help students understand topics related to JEE Preparation, Study Strategies, Exam Guidance, Career Advice, and Learning Techniques.</p>
<p>JEElytics includes a dedicated learning section where students can watch high-quality chapter-wise video lectures. The platform currently integrates some of the best freely available educational lectures from YouTube. After completing a lecture, they can immediately start the chapter test, view chapter notes, or continue practicing related questions.</p>
<h4>Previous Year Questions (PYQs)</h4>
<p>The PYQ section provides organized collections of previous year examination papers. Students can access papers from examinations including <strong>JEE Main, JEE Advanced, BITSAT, CUET, NDA, and MHT-CET</strong>. The papers are arranged year-wise for easy navigation.</p>
<h4>Student Utility Tools</h4>
<p>To assist students during their preparation, JEElytics also provides several built-in academic tools. These include a <strong>Scientific Calculator, Unit Converter, and Interactive Graphing Calculator</strong>.</p>
<h4>AI Learning Assistant</h4>
<p>JEElytics features a practical AI-powered assistant capable of helping students throughout their preparation. The AI can:</p>
<ul>
<li>Answer doubts related to Physics, Chemistry, and Mathematics</li>
<li>Explain concepts in detail</li>
<li>Open specific subjects or chapters on command</li>
<li>Start customized assessments automatically</li>
<li>Navigate through the platform & Respond to voice commands</li>
</ul>
<h4>Premium Membership</h4>
<p>JEElytics offers both Free and Premium plans.</p>
<ul>
<li><strong>Free Users:</strong> Up to 10 AI-generated tests per month, Limited platform access, No PYQ access, No chapter notes</li>
<li><strong>Premium Users:</strong> Unlimited AI-generated assessments, Unlimited practice, Complete PYQ Library, Chapter Notes, Premium learning resources, Full platform access</li>
</ul>
<h4>Payments & Security</h4>
<p>Premium subscriptions are securely processed through Razorpay, ensuring safe and reliable online transactions. The platform also includes all essential legal and compliance pages, ensuring transparency and trust for every user.</p>
<p><strong>Overall</strong>, JEElytics is designed as a complete AI-powered ecosystem that brings together personalized assessments, video learning, previous year papers, intelligent doubt solving, collaborative study groups, performance analytics, and premium learning resources into a single unified platform.</p>`,
        link: 'https://jeelytics-concept-check-01.lovable.app/',
        images: [
            'nilay-raj-jeelytics-ai-edtech-platform-1.webp', 'nilay-raj-jeelytics-ai-edtech-platform-2.webp', 'nilay-raj-jeelytics-ai-edtech-platform-4.webp', 'nilay-raj-jeelytics-ai-edtech-platform-5.webp', 'nilay-raj-jeelytics-ai-edtech-platform-6.webp',
            'nilay-raj-jeelytics-ai-edtech-platform-7.webp', 'nilay-raj-jeelytics-ai-edtech-platform-8.webp', 'nilay-raj-jeelytics-ai-edtech-platform-9.webp', 'nilay-raj-jeelytics-ai-edtech-platform-10.webp', 'nilay-raj-jeelytics-ai-edtech-platform-3.webp'
        ],
        tags: ['AI-Powered', 'EdTech', 'Full-Stack', 'Payment Gateway']
    },
    signtovoice: {
        title: 'Sign-to-Voice AI (SignPulse AI)',
        description: `<h3>Sign Language Interpreter · Real-Time ASL to Text &amp; Voice Engine</h3>
<p><strong>Sign-to-Voice AI</strong> (<em>SignPulse AI</em>) is an accessibility-first computer vision web application that translates American Sign Language (ASL) hand gestures into live captions and natural spoken voice using an ordinary webcam at <strong>30–60 FPS</strong> with sub-20ms (<strong>~12ms</strong>) latency — zero API keys, zero cloud transmission, 100% private and on-device.</p>

<h4>Highlights &amp; Key Innovations</h4>
<ul>
<li><strong>Zero Cloud Latency (~12ms inference):</strong> The entire computer vision pipeline runs locally in the browser over WebAssembly (Wasm) and WebGL — no GPU servers or streaming video round-trips.</li>
<li><strong>100% Privacy Guaranteed:</strong> Webcam video frames never leave the user's local device.</li>
<li><strong>17 Curated Conversational Signs &amp; Controls:</strong> Calibrated for zero-noise conversational recognition across 15 essential phrases and 2 smart navigation actions, eliminating accidental stray letter or digit triggers.</li>
<li><strong>Multi-Accent Voice Synthesis:</strong> Native accent picker supporting US English, British English, Indian English (Rishi, Veena, Google English/Hindi), Australian, Canadian, Irish, and international voices with live audio preview and <code>localStorage</code> persistence.</li>
<li><strong>Interactive ASL Reference Guide:</strong> Searchable, category-filtered in-app modal with visual icons and step-by-step instructions for every supported sign and control.</li>
<li><strong>Monochromatic Minimalist HUD:</strong> Clean 21-landmark hand skeleton overlay on HTML5 Canvas 2D, live FPS and inference latency counter, fullscreen toggle, and spoken transcript history.</li>
</ul>

<h4>Architecture &amp; Processing Pipeline</h4>
<ul>
<li><strong>01. Webcam Feed &rarr; MediaPipe Hands (Wasm/WebGL):</strong> Extracts 21 3D hand landmarks locally in real time.</li>
<li><strong>02. Spatial &amp; Geometric Normalizer:</strong> Normalizes coordinates using 3D Euclidean vector math relative to wrist anchor and palm scale.</li>
<li><strong>03. Dual Gesture Classifier:</strong> Pairs a <em>Static Gesture Engine</em> (I Love You, OK, Please, Water, Thumbs Up/Down, Namaste, Help, Stop) with a <em>Dynamic Motion Tracker</em> powered by kinematic velocity filters (Wave Hello, Thank You, Yes Nod, Sorry, No Cross).</li>
<li><strong>04. Hold Stabilizer, Debounce &amp; Trie Engine:</strong> Filters motion jitter and feeds a custom in-memory Trie vocabulary matcher (<code>word_predictor.js</code>) for predictive word autocomplete and natural punctuation formatting.</li>
<li><strong>05. Live Captions &amp; Speech Synthesis:</strong> Renders live subtitles and speaks completed phrases aloud via the Web Speech API &amp; Web Audio API.</li>
</ul>

<h4>Curated Conversational Dictionary (15 Signs + 2 Controls)</h4>
<ul>
<li><strong>Conversational Gestures &amp; Phrases:</strong> Hello / Wave 👋, Thank You 🤲, I Love You 🤟, Namaste 🙏, OK 👌, Good / Thumbs Up 👍, Bad / Thumbs Down 👎, Excellent 👍👍, Yes ✊, No ❌, Please 🤙, Sorry ☝️, Help 🤝, Stop 🛑, and Water 💧.</li>
<li><strong>Smart Navigation Controls:</strong> <strong>Space</strong> (turn open flat hand horizontally to insert word separation) and <strong>Backspace</strong> (swift left swipe in the air to delete the previous word).</li>
</ul>

<h4>Tech Stack Overview</h4>
<ul>
<li><strong>Computer Vision (ML):</strong> Google MediaPipe Hands (v0.4 WebAssembly / WebGL)</li>
<li><strong>Gesture &amp; Prediction Engine:</strong> Custom 3D Euclidean Vector Math, Kinematic Velocity Filters, In-Memory Trie (<code>word_predictor.js</code>)</li>
<li><strong>Voice &amp; Frontend HUD:</strong> Native Web Speech API, Web Audio API, HTML5 Canvas 2D, Vanilla ES6 Modules, CSS3 (Inter &amp; JetBrains Mono)</li>
<li><strong>Deployment:</strong> Vercel Edge Network (zero build-step architecture)</li>
</ul>`,
        link: 'https://signtovoice.vercel.app/',
        repo: 'https://github.com/somyamoonat/Sign-to-Voice-',
        images: ['nilay-raj-sign-to-voice-ai-1.webp', 'nilay-raj-sign-to-voice-ai-2.webp'],
        tags: ['Computer Vision', 'MediaPipe Hands', 'WebAssembly', 'Web Speech API', 'Accessibility AI']
    },
    safelens: {
        title: 'SafeLens AI',
        description: `<h3>SafeLens AI – AI-Powered Cybersecurity & Scam Detection Platform</h3>
<h4>Project Overview</h4>
<p>SafeLens AI is an AI-powered cybersecurity platform designed to protect users from the rapidly increasing threats of online scams, phishing attacks, fake websites, fraudulent messages, and AI-generated manipulated images.</p>
<p>With cybercriminals continuously developing more sophisticated scams, many users struggle to identify whether a website, email, WhatsApp message, or image is genuine or malicious. SafeLens AI acts as an intelligent security assistant that analyzes digital content in real time and provides users with an easy-to-understand security assessment before they become victims of fraud.</p>
<h4>Core Objective</h4>
<p>The primary objective of SafeLens AI is to make cybersecurity accessible to everyone by allowing users to verify suspicious digital content with a single click. Rather than requiring technical knowledge, the platform explains why something is dangerous in simple language and provides actionable recommendations to keep users safe online.</p>
<h4>Key Features</h4>
<p><strong>1. Link & Message Security Analyzer</strong></p>
<p>Users can paste virtually any digital content into the analysis box, including Website URLs, WhatsApp messages, SMS messages, Emails, Social media messages, and any suspicious text. The AI engine performs multiple security checks to determine whether the content is legitimate or potentially malicious. The analyzer examines factors such as Phishing indicators, Suspicious keywords, Scam patterns, Social engineering attempts, Typosquatting domains, Fake login pages, URL manipulation, and Brand impersonation.</p>
<p><strong>Example:</strong> A user enters <code>rnicrosoft.com</code> instead of <code>microsoft.com</code>. SafeLens AI immediately detects the typosquatting technique and explains why the domain is suspicious, how the attack works, possible risks, and safety precautions users should take.</p>
<p><strong>2. AI Screenshot & Image Analyzer</strong></p>
<p>One of SafeLens AI's most unique features is its Screenshot Analyzer. Users simply upload Screenshots, Payment screenshots, Fake offer posters, AI-generated images, or Scam advertisements. The AI analyzes the uploaded image for possible manipulation and fraudulent indicators.</p>
<p><strong>3. Safety Score</strong></p>
<p>Every analysis generates an easy-to-understand Safety Score (0–100).</p>
<ul>
<li><strong>90–100</strong> → Safe</li>
<li><strong>70–89</strong> → Mostly Safe</li>
<li><strong>40–69</strong> → Suspicious</li>
<li><strong>0–39</strong> → Dangerous</li>
</ul>
<p><strong>4. Detailed Security Report</strong></p>
<p>Instead of giving only a "Safe" or "Unsafe" result, SafeLens AI generates a comprehensive explanation. The report includes Overall Safety Score, Confidence Level, Threat Classification, AI-generated Explanation, Security Findings, Extracted URLs, Risk Indicators, and Recommended Safety Measures.</p>
<p><strong>5. Deep Check Mode</strong></p>
<p>For users who require more advanced verification, SafeLens AI includes an optional Deep Check mode. When enabled, the system performs a more comprehensive and detailed security analysis by examining additional indicators and applying enhanced AI-driven detection techniques.</p>
<p><strong>6. Email Report Generation</strong></p>
<p>After completing an analysis, users can enter their email address and receive a complete copy of the security report directly in their inbox. This allows users to save reports, share findings, maintain records, and report scams more efficiently.</p>
<h4>Why SafeLens AI Stands Out</h4>
<p>Unlike traditional phishing checkers that only label content as "Safe" or "Unsafe," SafeLens AI focuses on <strong>explainable AI</strong>. The platform not only identifies threats but also educates users by clearly explaining why content is suspicious, how the attack works, and what preventive actions should be taken.</p>`,
        link: 'https://safelens-ai.lovable.app/',
        images: ['nilay-raj-safelens-ai-cybersecurity-1.webp', 'nilay-raj-safelens-ai-cybersecurity-2.webp', 'nilay-raj-safelens-ai-cybersecurity-3.webp'],
        tags: ['Cybersecurity', 'AI Analysis', 'Scam Detection', 'Image Forensics']
    },
    samsung: {
        title: 'Samsung S25 Edge 3D Demo',
        description: `<h3>Samsung S25 Edge 3D Demo – Project Overview</h3>
<p>A cinematic, high-end 3D scrolling experience showcasing a fictional Samsung S25 Edge device. As you scroll down the page, the phone disassembles and reassembles, synchronized with narrative copywriting.</p>
<p>Built to demonstrate advanced scroll-based animations, sequence rendering, and premium dark-mode aesthetics. A great mix of tech and graphics.</p>
<h4>Project Objective</h4>
<p>The goal of this project was to create an <strong>Apple-level, award-winning scrollytelling landing page</strong> that focuses on product reveal experiences, micro-interactions, and premium typography.</p>
<h4>Key Features</h4>
<ul>
<li><strong>Sequence Rendering:</strong> Uses a sequence of highly detailed 3D rendered images to create the illusion of a smooth video playing seamlessly as the user scrolls up and down the page.</li>
<li><strong>Scroll-Triggered Animations:</strong> GSAP and Locomotive Scroll are used to trigger text animations, fades, and scale effects perfectly timed with the visual state of the device.</li>
<li><strong>Responsive Design:</strong> The entire experience is fluid and responsive, ensuring that the visual impact remains consistent across ultra-wide monitors, laptops, tablets, and smartphones.</li>
<li><strong>Minimalist Navigation:</strong> Features a clean, glassmorphic navigation bar that blends into the background, providing quick links without distracting from the main cinematic experience.</li>
</ul>`,
        link: 'https://samsung25.netlify.app',
        images: ['nilay-raj-samsung-s25-clone-project.webp'],
        tags: ['3D Scrolling', 'GSAP', 'Cinematic', 'Frontend']
    },
    calculator: {
        title: 'Percentage Calculator Pro',
        description: `<h3>Percentage Calculator Pro – Project Description</h3>
<p>Percentage Calculator Pro is a comprehensive web-based calculation platform designed to provide users with a wide range of fast, accurate, and easy-to-use mathematical, financial, and commercial calculators in a single interface. The project focuses on simplifying everyday calculations for students, professionals, business owners, shopkeepers, accountants, and general users.</p>
<p>Developed as a lightweight static website and hosted on GitHub Pages, the platform offers instant calculations without requiring any user registration, software installation, or backend processing.</p>
<h4>Key Features</h4>
<p><strong>1. Percentage Calculator Module</strong></p>
<p>The Percentage section includes multiple calculators covering different percentage-based use cases frequently required in schools, colleges, businesses, and daily life, such as finding the percentage of a number, percentage increase/decrease, reverse percentage calculations, and percentage difference calculations.</p>
<p><strong>2. GST Calculator</strong></p>
<p>The website includes a dedicated GST (Goods and Services Tax) Calculator specifically designed for Indian users. It allows users to calculate GST amount, add GST to a price, remove GST from a price, and view net and gross values instantly.</p>
<p><strong>3. Profit & Loss Calculator</strong></p>
<p>A dedicated business calculator helps users quickly determine commercial outcomes, supporting calculations such as Profit Amount, Loss Amount, Profit Percentage, and Loss Percentage. Additional optional fields like Marked Price, Discount, Selling Price, and Cost Price allow users to perform more practical business calculations.</p>
<h4>Commercial Calculators</h4>
<p>One of the major highlights of the project is its dedicated <strong>Commercial Calculators</strong> section. Unlike ordinary calculator websites, Percentage Calculator Pro includes a specialized module designed specifically for Commerce students and business users. This section is divided into two separate categories, each containing three advanced calculators, providing a total of six specialized commercial calculators.</p>
<h4>User Experience Features</h4>
<ul>
<li><strong>Copy Result:</strong> Users can instantly copy calculated results with a single click.</li>
<li><strong>Instant Live Calculation:</strong> Calculations are processed immediately inside the browser, providing real-time results without page reloads or server communication.</li>
<li><strong>Dark Mode / Night Theme:</strong> To improve accessibility and reduce eye strain, the platform includes both Light Theme and Dark Theme (Night Mode).</li>
<li><strong>Static Website Architecture:</strong> Built as a fully static website, making it extremely fast, lightweight, secure, and cost-effective. Since all calculations are performed client-side using JavaScript, no user data is transmitted to any server, ensuring complete privacy.</li>
</ul>
<h4>Future Development</h4>
<p>The project is actively being expanded with additional calculators and advanced functionality. Planned future additions include an Advanced Scientific Calculator, Engineering Calculators, Unit Conversion Tools, Financial Planning Calculators, EMI & Loan Calculators, Currency Converter, Age Calculator, Time & Date Calculators, and more Commerce & Accounting utilities.</p>`,
        link: 'https://nilayoverp94.github.io/PercentagePro/index.html',
        images: ['nilay-raj-percentage-calculator-pro-1.webp', 'nilay-raj-percentage-calculator-pro-2.webp', 'nilay-raj-percentage-calculator-pro-3.webp'],
        tags: ['Static Web App', 'Utility Tools', 'Financial Math', 'Responsive']
    },
    blog: {
        title: 'Techcool11 Blog',
        description: `<h3>Techcool11 Blog – Project Overview</h3>
<p>Techcool11 is my very first project, created back when I was just beginning to explore the vast world of the internet. It is a technology blog where I shared crazy YouTube shortcuts, Chrome tricks, desktop customization tips, smartwatch reviews, and general tech news.</p>
<h4>Project Objective</h4>
<p>This blog was created purely out of curiosity and a passion for discovering how things work. It served as my first stepping stone into content creation, understanding how websites are structured, and sharing knowledge with a digital audience.</p>
<h4>Key Features</h4>
<ul>
<li><strong>Diverse Tech Content:</strong> Features articles covering a wide range of topics, from hidden Windows features and browser hacks to the latest hardware reviews.</li>
<li><strong>Custom Theming:</strong> Built using a custom Blogger template, marking my earliest experiments with HTML and CSS to personalize the look and feel of a website.</li>
<li><strong>SEO & Discoverability:</strong> My first hands-on experience with search engine optimization, learning how keywords, meta descriptions, and tags help content reach a wider audience.</li>
<li><strong>Passion-Driven Writing:</strong> Every post was written with genuine enthusiasm, reflecting the excitement of a young tech enthusiast discovering new possibilities online.</li>
</ul>
<p>This early project remains a proud milestone in my journey, as it sparked the passion for web development and technology that continues to drive me today.</p>`,
        link: 'https://techcool11.blogspot.com/',
        images: ['nilay-raj-techcool11-portfolio-1.webp', 'nilay-raj-techcool11-portfolio-2.webp', 'nilay-raj-techcool11-portfolio-3.webp'],
        tags: ['Blogging', 'Tech News', 'First Project']
    }
};

const eventData = {
    event1: {
        title: 'Innova 2024',
        tags: ['GDG Delhi NCR', 'IIIT Delhi'],
        description: `<p>After completing my Foundations of Cybersecurity course and diving into the world of Cloud through Google Cloud Arcade, 2024 brought me something new — my first-ever developer event!</p>
<p>I had the opportunity to attend Innova 2024 Delhi NCR, organized by Google Developer Group (GDG) at IIIT Delhi 🎯</p>
<p>It was my first step into the real developer community — meeting like-minded people, attending insightful sessions, and getting a true sense of how fast the tech world moves.</p>
<p>From learning online to now sitting among developers, startups, and professionals — it honestly felt amazing.</p>
<p>Events like this remind me why I started my journey in the first place — to keep learning, exploring, and building something that matters</p>`,
        images: ['nilay-raj-innova-tech-event-1.webp', 'nilay-raj-innova-tech-event-2.webp']
    },
    event2: {
        title: 'Udaan 2K25 – Build With AI',
        tags: ['Kotlin Gurugram', 'GL Bajaj'],
        description: `<p>💡 <strong>Learning, Networking, and Building with AI – My Experience at Udaan 2K25</strong> 🔥</p>
<p>After exploring Cloud, AI, and Cybersecurity throughout 2024, this year started on an incredible note — I got invited by Kotlin Gurugram to attend Udaan 2K25 – Build With AI, hosted at GL Bajaj Institute of Technology and Management, Greater Noida 🚀</p>
<p>It was an amazing experience — filled with hands-on learning, insightful sessions, and great interactions with professionals and developers who are truly passionate about AI, Flutter, and Cloud.</p>
<p>From being someone who just attended my first GDG event not long ago… to now getting official invites from developer communities — it genuinely feels like my tech journey is taking shape.</p>
<h4>💫 Key Highlights from the Event</h4>
<p>We had the privilege of learning from an outstanding lineup of speakers, each sharing their expertise on cutting-edge topics:</p>
<ul>
<li>🇮🇳 <strong>Amitesh Mani Tiwari Sir</strong> – Smart Apps, Smarter Code: AI for iOS with Core ML & Swift</li>
<li>💡 <strong>Kumar Parth Sir</strong> – Journey from Idea to Start-up with IPR Techniques</li>
<li>🚀 <strong>Arpan Garg Sir</strong> – Journey of a Community Start-up</li>
<li> <strong>Deepansh Singh Sir</strong> – Google Build with AI Workshop</li>
<li>📱 <strong>Akansha Jain Ma'am</strong> – Mastering Asset Management in Flutter: Optimize, Organize, Automate</li>
<li>💻 <strong>Loveleen Kaur Ma'am</strong> – Kotlin Multiplatform – Build Cross-Platform Apps</li>
<li>🤖 <strong>Deepak Sood Sir</strong> – Automating the Future: Building Powerful AI Agents</li>
</ul>
<p>A heartfelt thanks to the Kotlin Gurugram team and all the amazing speakers for such a power-packed event 🙏</p>
<p>Truly grateful to be part of a growing developer community that's shaping the future of tech 🌐</p>`,
        images: ['nilay-raj-udaan-event-1.webp', 'nilay-raj-udaan-event-2.webp', 'nilay-raj-udaan-event-3.webp']
    },
    event3: {
        title: 'Redefine Possible: Women In Tech 2025',
        tags: ['GDG', 'DTU'],
        description: `<p>💫 <strong>Redefine Possible: Women In Tech 2025 – A Truly Inspiring Experience at DTU</strong> 💪</p>
<p>It was an absolute privilege to attend Redefine Possible: Women In Tech 2025, organized at Delhi Technological University (DTU) in collaboration with Google Developer Groups.</p>
<p>The event brought together some of the most inspiring women in tech — leaders who are breaking barriers, redefining roles, and shaping the future of innovation. The energy, insights, and community spirit were nothing short of incredible.</p>
<h4>🎙️ Incredible Speakers and Sessions:</h4>
<ul>
<li>💼 <strong>Rishika Gupta</strong> – Senior Software Engineer, LinkedIn<br>➡️ Being the Only Woman in the Room: How to Turn It Into Your Superpower</li>
<li>✈️ <strong>Snigdha Kashyap</strong> – SDE-2, Expedia Group<br>➡️ Women Building the Future, One Commit at a Time — #TheWomenCode</li>
<li>📱 <strong>Mahi Monga</strong> – Associate Product Manager, Cashify<br>➡️ Transitioning from SWE to Product Management</li>
<li>🎨 <strong>Rakshita Gupta</strong> – Co-Founder, Mastry | UX Design Career Coach<br>➡️ How We Created a Culture Where Women Thrive at Mastry</li>
<li>🌐ˆ🧠  <strong>Shubhangi Gupta</strong> – Organizer @ GDG Noida | Product @ DhiWise | Mental Health Advocate<br>➡️ #IAmRemarkable</li>
<li>🖌️ <strong>Krashagi Saini</strong> – UX Designer, Microsoft<br>➡️ Designing for Human Touch in the World of AI</li>
<li> <strong>Sukriti Chatterjee</strong> – Senior Software Engineer, CG<br>➡️ She Builds, She Leads: The Tech Leader's Roadmap</li>
</ul>
<h4> A Heartfelt Thanks</h4>
<p>Huge appreciation to Shubhangi Gupta and the entire GDG organizing team for hosting such a powerful event — packed with meaningful discussions, fun activities, and an inclusive environment that truly celebrated diversity in tech.</p>
<p>After a day full of inspiration and learning, the networking session brought even more meaningful conversations and takeaways. </p>
<h4>🎯 Key Focus:</h4>
<p>Empowering women in technology, fostering inclusive workplaces, and inspiring the next generation of tech leaders.</p>
<p>This event reminded me that innovation grows fastest in diverse communities — and women are truly building the future, one commit at a time. 💻</p>`,
        images: ['nilay-raj-redefine-possible-1.webp', 'nilay-raj-redefine-possible-2.webp']
    },
    event4: {
        title: 'Design Fusion 2025',
        tags: ['GDG New Delhi', 'Jamia Hamdard'],
        description: `<p>🎨 <strong>Design Fusion 2025: Redefining How We See, Think, and Create</strong></p>
<p>Design Fusion 2025, organized by GDG New Delhi and hosted at Jamia Hamdard, felt refreshingly different from the usual tech events.</p>
<p>It wasn't just about tools, pixels, or frameworks — it was about perspective.</p>
<p>The event beautifully showcased how logic and empathy can work hand in hand, and how storytelling can move beyond slides into real action.</p>
<p>Coming from a structured, analytical background myself, this event helped me understand how design isn't only about creating, but also about questioning — asking why, for whom, and what impact will it make?</p>
<h4> Key Takeaways from the Speakers:</h4>
<ul>
<li>🎙️ <strong>Punit Chawla</strong> reminded us that you don't need a milestone to share your story. Progress grows when it's visible — even in small steps. His insights on content and distribution weren't just for designers, but for anyone building something meaningful.</li>
<li>🎨 <strong>Ajeet Singh</strong> completely changed how I look at Figma. His logic-first approach brought clarity that often gets lost in fast-paced design environments — one screen, multiple states, clean variables, and structured thinking.</li>
<li>📖 <strong>Rajan Arora</strong> connected intention with outcome through powerful storytelling. He left us with a line that stuck: "Design becomes visible the moment it breaks."</li>
<li>🤖 <strong>Aryendra Prakash Singh</strong> talked about the evolution from designing for AI to designing with AI. That shift, and his perspective on prompt writing as a core design skill, was a real eye-opener.</li>
<li>📐 <strong>Daksh P. Jain</strong> walked us through the laws of spacing, hierarchy, and why layout decisions demand intention over instinct. His live Figma session was the perfect end — practical, insightful, and engaging.</li>
</ul>
<p>Huge thanks to GDG New Delhi, all the keynote speakers, and the organizing team for creating a space that felt truly inclusive — where both coders and creatives could find common ground.</p>
<p>I'm walking away with a deeper understanding of how design is not just what we see — it's how we think, feel, and connect ideas to impact.</p>
<p>Looking forward to carrying this perspective into everything I design, build, and imagine from here on. 🚀</p>`,
        images: ['nilay-raj-design-fusion-1.webp', 'nilay-raj-design-fusion-2.webp']
    },
    event5: {
        title: 'ACE: AI Community Era',
        tags: ['ThoughtWorks', 'Gurugram'],
        description: `<p> Sometimes, the best part of an event isn't the talk — it's the people you meet again.</p>
<p>On 24th May 2025, I attended ACE: AI Community Era at ThoughtWorks, Gurugram, and what made it special wasn't just the sessions — it was the perspective each one added.</p>
<p>The event explored how AI connects with design, marketing, and cloud — not as isolated domains, but as parts of one evolving story of innovation.</p>
<ul>
<li>🎨 The day began with <strong>Ayush Verma</strong> talking about Designing with AI — where empathy takes the front seat. He showed how something as simple as an ATM interface can be a lesson in accessibility, clarity, and user focus. It reminded me that good design doesn't shout; it simply works.</li>
<li>📐 Then came <strong>Simran Kaur Juneja</strong> with AI in Marketing Automation — a total eye-opener. She connected tech with human psychology, explaining how patterns like the Anchoring Effect and Bliss Point shape what we buy and how we perceive value. It was fascinating to see AI's creative side — where logic meets behavior.</li>
<li> And one of my favorite parts — meeting <strong>Deepansh Singh</strong> again, after seeing him at Udaan 2K25 earlier this year. His session on Cloud and AI dove into how Google Cloud is evolving with tools like Agentspace, Model Context Protocol, and Agent2Agent. More than the tech, what stood out was his emphasis on curiosity — how staying hands-on and open-minded is the real key to growth.</li>
</ul>
<p>But beyond all the content, what made ACE special was the community itself — No hierarchies, no buzzword-chasing, just people genuinely passionate about building and learning together.</p>
<p>A big thanks to ThoughtWorks and the ACE Team — Jaseemuddin Naseem, Bhavya Deveshwar, Tisha Choudhary, Gautam Gupta, and Chehak Dagar — for curating such an incredible space.</p>
<p>Every time I attend an event like this, it's a reminder — Technology evolves fast, but the conversations, the people, and the shared curiosity are what make the journey truly worth it. 🚀</p>`,
        images: ['nilay-raj-ace-event-1.webp', 'nilay-raj-ace-event-2.webp']
    },
    event6: {
        title: 'Agent AI',
        tags: ['GDG Cloud Noida', 'IIT Delhi'],
        description: `<p>🤖 <strong>Agent AI at IIT Delhi — Where Curiosity Met Intelligence</strong></p>
<p>Some experiences expand what you know. Others reshape how you think. This one did both.</p>
<p>On 20th September 2025, I got the opportunity to attend Agent AI, organized by GDG Cloud Noida at IIT Delhi — and it turned out to be one of the most memorable chapters of my learning journey.</p>
<p>The event was all about Agentic AI, LangChain, and LangGraph, exploring how intelligent systems can reason, plan, and act — not just respond. From cutting-edge discussions to live coding sessions, it felt like witnessing the next evolution of AI unfold right in front of us.</p>
<h4>💡 What stood out for me:</h4>
<ul>
<li><strong>Pulkita Marwah, Shrey Batra, Abhishek Raj Permani, and Aarshad Devani</strong> delivered a powerful panel on the future of agentic systems — blending technical depth with real-world applications.</li>
<li><strong>Arush Lakhani</strong> connected AI with business innovation, showing how AI-native enterprises are becoming the next disruptors.</li>
<li><strong>Saurav Prateek's</strong> session on optimizing agentic workflows was pure gold — full of practical insights.</li>
<li><strong>Rishabh Gupta</strong> opened up a fascinating view on how AI and renewable energy intersect.</li>
<li><strong>Pooja Choudhary & Rajni Singh</strong> shared how mobile AI agents could redefine accessibility in ways we're just beginning to imagine.</li>
</ul>
<p>It was great reconnecting with familiar faces and meeting new ones — and the best part? Got to meet <strong>Deepansh Singh</strong> again after Udaan 2K25! Always inspiring to see how passionate he is about sharing knowledge and building with AI.</p>
<p>Also — IIT Delhi's atmosphere itself? Unreal. The place radiates innovation. You can literally feel the curiosity in the air.</p>
<p>Huge thanks to GDG Cloud Noida and the entire organizing team for making this such an inspiring, community-driven event.</p>
<p>Walking out of IIT Delhi that day, I felt a mix of excitement and direction — a reminder that curiosity truly is the first step toward intelligence.</p>`,
        images: ['nilay-raj-agent-ai-1.webp', 'nilay-raj-agent-ai-2.webp', 'nilay-raj-agent-ai-3.webp']
    },
    event7: {
        title: 'DevFest Noida 2025',
        tags: ['GDG Noida'],
        description: `<p>🔥 <strong>DevFest Noida 2025 was a total blast!</strong></p>
<p>Glad I showed up — because this wasn't just another tech event… this was a full-on energy boost for every developer out there.</p>
<p>Right from the moment I entered, it felt like: Tech + Community + Food + Learning overload… and I loved every bit of it.</p>
<h4>Some of the sessions that actually made me rethink the future:</h4>
<ul>
<li><strong>AI is moving from "assistive" to "autonomous"</strong><br>The talk on Agentic AI explained how systems can now plan, decide, execute — all on the go. Real demos. Real use cases. Zero hype.</li>
<li><strong>Shivay Lamba</strong> took us deep into how Gemini + LiteRT make mobile AI ridiculously fast<br>True on-device intelligence using CPU, GPU, even NPU acceleration. Flutter + Android + AI = future ready combo.</li>
<li><strong>Aprajita Verma's</strong> Web Performance talk hit home<br>CLS, INP, LCP — not just theory, but what makes a product actually feel fast and trustworthy for users.</li>
<li><strong>Vipul Gupta</strong> from GitHub<br>Showed workflow upgrades that literally save hours for teams. Less headache. More shipping.</li>
<li><strong>Saurabh Rajpal</strong> gave a peek into Web AI APIs<br>Browsers now come with built-in intelligence. We're entering a new era of web apps.</li>
<li><strong>Utkarsh Gupta</strong><br>Loved his honest journey on how Open Source shaped him into a true generalist. Versatility > titles.</li>
<li><strong>Anupam Singh</strong> on SDUI & scalable Flutter<br>Uncomplicated explanation on building large apps that stay maintainable.</li>
</ul>
<p>And of course — networking was the hidden hero of the day.<br>Met seniors, found new dev friends, spoke to some brilliant community folks… all driven by the same passion to build cool things.</p>
<p>Also… food + chai breaks + swag = happiness unlocked<br>You'll understand once you scroll through the pics.</p>
<p>Also Met some Amazing techgeeks and learnt lot with them</p>
<p>Huge shoutout to Vanshita Singh, Shubhangi Gupta and the whole GDG Noida crew.<br>Thanks for making this event feel like a festival for developers.</p>
<p>Walking away with learning, goals, and a fire to build more.<br>See you next DevFest.</p>`,
        images: ['nilay-raj-devfest-1.webp', 'nilay-raj-devfest-2.webp', 'nilay-raj-devfest-3.webp']
    }
};

const modal = document.getElementById('project-modal');
const modalBody = document.getElementById('modal-body');
const closeModal = document.querySelector('.close-modal');

window.openProject = function (projectId) {
    const data = projectData[projectId];
    if (!data) return;
    renderModal(data);
};

window.openEvent = function (eventId) {
    const data = eventData[eventId];
    if (!data) return;
    renderModal(data);
};

window.openPhoto = function (src, title, caption) {
    modalBody.innerHTML = `
        <div class="photo-lightbox-wrap">
            <img src="${src}" alt="${title || 'Photo preview'}" class="photo-lightbox-img">
            <div class="modal-text" style="max-width: 720px; text-align: center;">
                ${title ? `<h2 style="font-size: 1.6rem; margin-bottom: 10px;">${title}</h2>` : ''}
                ${caption ? `<p style="margin-bottom: 0;">${caption}</p>` : ''}
            </div>
        </div>
    `;
    modal.style.display = 'block';
    modal.scrollTop = 0;
    document.body.style.overflow = 'hidden';
    if (scrollProgressBar) scrollProgressBar.style.width = '0%';
    if (typeof locoScroll !== 'undefined' && locoScroll) locoScroll.stop();
};

function renderModal(data) {
    let imagesHtml = '';
    if (data.images) {
        data.images.forEach(img => {
            imagesHtml += `<img src="${img}" alt="${data.title} screenshot">`;
        });
    }

    let tagsHtml = '';
    if (data.tags) {
        data.tags.forEach(tag => {
            tagsHtml += `<span style="background:var(--glass); border:1px solid var(--primary); padding:4px 10px; border-radius:15px; margin-right:10px; font-size:0.8rem; color:var(--primary); display:inline-block; margin-bottom:5px;">${tag}</span>`;
        });
    }

    let linkHtml = '';
    if (data.link || data.repo) {
        const liveBtn = data.link ? `<a href="${data.link}" target="_blank" rel="noopener noreferrer" class="btn primary-btn" style="padding: 10px 20px; white-space: nowrap;">Visit Live Project</a>` : '';
        const repoBtn = data.repo ? `<a href="${data.repo}" target="_blank" rel="noopener noreferrer" class="btn secondary-btn" style="padding: 10px 20px; white-space: nowrap;"><i class="fab fa-github"></i> View GitHub Repo</a>` : '';
        linkHtml = `<div class="modal-action-row">${liveBtn}${repoBtn}</div>`;
    }

    modalBody.innerHTML = `
        <div class="modal-gallery">
            ${imagesHtml}
        </div>
        <div class="modal-text">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; flex-wrap: wrap; gap: 15px;">
                <h2 style="margin-bottom: 0;">${data.title}</h2>
                ${linkHtml}
            </div>
            <div style="margin-bottom:25px;">${tagsHtml}</div>
            <div class="modal-description">${data.description}</div>
        </div>
    `;

    modal.style.display = 'block';
    modal.scrollTop = 0; // Reset scroll to top
    document.body.style.overflow = 'hidden';
    if (scrollProgressBar) scrollProgressBar.style.width = '0%';
    if (typeof locoScroll !== 'undefined' && locoScroll) locoScroll.stop();
}

// Track scroll progress inside modal
modal.addEventListener('scroll', () => {
    if (scrollProgressBar && modal.scrollHeight > modal.clientHeight) {
        const progress = (modal.scrollTop / (modal.scrollHeight - modal.clientHeight)) * 100;
        scrollProgressBar.style.width = `${progress}%`;
    }
});

function hideModal() {
    modal.style.display = 'none';
    document.body.style.overflow = '';
    if (scrollProgressBar) scrollProgressBar.style.width = '0%';
    if (typeof locoScroll !== 'undefined' && locoScroll) locoScroll.start();
}

closeModal.onclick = hideModal;

window.onclick = function (event) {
    if (event.target == modal) {
        hideModal();
    }
};

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'block') {
        hideModal();
    }
});

// --- CYBER AUDIO (WEB AUDIO API) ---
class CyberAudio {
    constructor() {
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }

    playHover() {
        if (this.ctx.state === 'suspended') this.ctx.resume();
        const osc = this.ctx.createOscillator();
        const gainNode = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1200, this.ctx.currentTime + 0.05);

        gainNode.gain.setValueAtTime(0, this.ctx.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.05, this.ctx.currentTime + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.05);

        osc.connect(gainNode);
        gainNode.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.05);
    }

    playClick() {
        if (this.ctx.state === 'suspended') this.ctx.resume();
        const osc = this.ctx.createOscillator();
        const gainNode = this.ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(400, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(100, this.ctx.currentTime + 0.15);

        gainNode.gain.setValueAtTime(0, this.ctx.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.1, this.ctx.currentTime + 0.02);
        gainNode.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.15);

        osc.connect(gainNode);
        gainNode.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.15);
    }
}

const cyberAudio = new CyberAudio();

// --- CUSTOM CURSOR & EFFECTS INITIALIZATION ---
document.addEventListener("DOMContentLoaded", () => {
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    if (cursorDot && cursorOutline && window.innerWidth > 768) {
        window.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;

            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;

            cursorOutline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 500, fill: "forwards" });
        });

        // Hover & Audio effects
        const interactables = document.querySelectorAll('a, button, .project-card, .event-card, .cert-card, .close-modal');
        interactables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                document.body.classList.add('cursor-hover');
            });
            el.addEventListener('mouseleave', () => {
                document.body.classList.remove('cursor-hover');
            });
            el.addEventListener('click', () => {
                cyberAudio.playClick();
            });
        });
    }

    // Initialize VanillaTilt for 3D Cards — PC/Laptop only, medium settings for performance
    if (typeof VanillaTilt !== 'undefined' && window.innerWidth > 768) {
        VanillaTilt.init(document.querySelectorAll(".project-card, .event-card, .cert-card, .about-card, .skill-category"), {
            max: 12,          // Noticeable but not extreme
            speed: 500,
            glare: true,
            "max-glare": 0.2, // Visible glare effect
            scale: 1.03,      // Clear zoom on hover
            gyroscope: false
        });
    }

    // --- SECURITY: Add rel=noopener noreferrer to all external links ---
    document.querySelectorAll('a[target="_blank"]').forEach(link => {
        link.setAttribute('rel', 'noopener noreferrer');
    });
});

// --- FEATURE 7: GLITCH TELEPORT ON SECTION SCROLL ---
document.querySelectorAll('.section').forEach(section => {
    gsap.to(section, {
        scrollTrigger: {
            trigger: section,
            scroller: "[data-scroll-container]",
            start: "top 80%",
            onEnter: () => {
                section.querySelectorAll('.glass-panel, .section-title, .skills-grid, .timeline-item, .cert-grid, .project-grid, .event-grid').forEach((el, i) => {
                    el.classList.remove('teleport-in');
                    void el.offsetWidth; // force reflow
                    el.style.animationDelay = `${i * 0.08}s`;
                    el.classList.add('teleport-in');
                });
            }
        }
    });
});

// --- FEATURE 8: MAGNETIC BUTTONS (PC Only) ---
if (window.innerWidth > 768) {
    document.querySelectorAll('.btn, .social-box, .nav-links li a').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
            btn.style.transition = 'transform 0.1s ease';
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0, 0)';
            btn.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
        });
    });
}



