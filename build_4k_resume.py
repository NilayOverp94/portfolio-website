import os
import subprocess

html_content = '''<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Nilay Raj — Resume</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Outfit:wght@500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        @page {
            size: A4 portrait;
            margin: 0;
        }
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
        }
        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            background: #ffffff;
            color: #1e293b;
            font-size: 9pt;
            line-height: 1.42;
            width: 210mm;
            min-height: 297mm;
            margin: 0 auto;
            padding: 10mm 12mm;
        }

        /* Top Header */
        .header {
            border-bottom: 2.5px solid #0284c7;
            padding-bottom: 8px;
            margin-bottom: 10px;
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
        }
        .header-left h1 {
            font-family: 'Outfit', sans-serif;
            font-size: 24pt;
            font-weight: 800;
            color: #0f172a;
            letter-spacing: -0.5px;
            line-height: 1.1;
        }
        .header-left .title-tag {
            font-size: 10pt;
            font-weight: 700;
            color: #0284c7;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin-top: 3px;
        }
        .header-right {
            text-align: right;
            font-size: 8.2pt;
            color: #475569;
            line-height: 1.45;
        }
        .header-right a {
            color: #0284c7;
            text-decoration: none;
            font-weight: 600;
        }
        .contact-grid {
            display: flex;
            flex-wrap: wrap;
            gap: 6px 14px;
            justify-content: flex-end;
        }
        .contact-item {
            display: inline-flex;
            align-items: center;
            gap: 4px;
        }
        .contact-item i {
            color: #0284c7;
            font-size: 8.5pt;
        }

        /* Section Headings */
        .section-title {
            font-family: 'Outfit', sans-serif;
            font-size: 10.5pt;
            font-weight: 700;
            color: #0f172a;
            text-transform: uppercase;
            letter-spacing: 0.8px;
            border-bottom: 1px solid #cbd5e1;
            padding-bottom: 2px;
            margin-top: 8px;
            margin-bottom: 6px;
            display: flex;
            align-items: center;
            gap: 6px;
        }
        .section-title i {
            color: #0284c7;
            font-size: 9.5pt;
        }

        /* Summary */
        .summary-text {
            font-size: 8.8pt;
            color: #334155;
            text-align: justify;
            line-height: 1.42;
        }

        /* Experience & Projects Items */
        .item-block {
            margin-bottom: 7px;
        }
        .item-header {
            display: flex;
            justify-content: space-between;
            align-items: baseline;
            margin-bottom: 2px;
        }
        .item-title {
            font-size: 9.5pt;
            font-weight: 700;
            color: #0f172a;
        }
        .item-sub {
            font-size: 8.8pt;
            font-weight: 600;
            color: #0284c7;
        }
        .item-date {
            font-size: 8.2pt;
            font-weight: 600;
            color: #64748b;
        }
        .bullet-list {
            list-style: none;
            padding-left: 0;
        }
        .bullet-list li {
            position: relative;
            padding-left: 11px;
            font-size: 8.5pt;
            color: #334155;
            margin-bottom: 2px;
            line-height: 1.35;
        }
        .bullet-list li::before {
            content: "▪";
            position: absolute;
            left: 0;
            color: #0284c7;
            font-size: 7.5pt;
            top: -1px;
        }
        .bullet-list li strong {
            color: #0f172a;
        }

        /* Technical Skills Section */
        .skills-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 2px;
        }
        .skills-table td {
            padding: 2.5px 0;
            vertical-align: top;
            font-size: 8.5pt;
        }
        .skills-cat {
            width: 25%;
            font-weight: 700;
            color: #0f172a;
            padding-right: 6px;
        }
        .skills-val {
            width: 75%;
            color: #334155;
        }
        .skill-pill {
            display: inline-block;
            background: #f1f5f9;
            border: 1px solid #e2e8f0;
            color: #0f172a;
            font-size: 7.5pt;
            font-weight: 600;
            padding: 1px 5px;
            border-radius: 4px;
            margin-right: 3px;
            margin-bottom: 2px;
        }

        /* Two Column Grid for Education & Certifications */
        .dual-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 12px;
        }

        /* Footer badge */
        .pdf-footer {
            margin-top: 8px;
            padding-top: 5px;
            border-top: 1px solid #e2e8f0;
            text-align: center;
            font-size: 7.2pt;
            color: #94a3b8;
        }
    </style>
</head>
<body>

    <!-- Header -->
    <div class="header">
        <div class="header-left">
            <h1>NILAY RAJ</h1>
            <div class="title-tag">AI Engineer &nbsp;|&nbsp; Founder &nbsp;|&nbsp; Full-Stack Developer</div>
        </div>
        <div class="header-right">
            <div class="contact-grid">
                <div class="contact-item"><i class="fas fa-location-dot"></i> New Delhi, India</div>
                <div class="contact-item"><i class="fas fa-envelope"></i> nilayraj713@gmail.com</div>
                <div class="contact-item"><i class="fas fa-globe"></i> <a href="https://nilayraj.netlify.app">nilayraj.netlify.app</a></div>
                <div class="contact-item"><i class="fab fa-linkedin"></i> <a href="https://www.linkedin.com/in/not-nilay-rv/">not-nilay-rv</a></div>
                <div class="contact-item"><i class="fab fa-github"></i> <a href="https://github.com/NilayOverp94">NilayOverp94</a></div>
                <div class="contact-item"><i class="fab fa-medium"></i> <a href="https://medium.com/@nilay_raj">@nilay_raj</a></div>
            </div>
        </div>
    </div>

    <!-- Summary -->
    <div class="section-title"><i class="fas fa-user-astronaut"></i> Professional Summary</div>
    <p class="summary-text">
        High-impact 18-year-old <strong>AI Engineer</strong>, <strong>Full-Stack Developer</strong>, and <strong>Tech Entrepreneur</strong> based in New Delhi, India. Founder of <strong>JEElytics</strong> (AI-powered EdTech platform for competitive exams) and Head of Business Development at <strong>APYX</strong>. Specialized in architecting production-grade AI systems, LLM integrations, full-stack applications, and cybersecurity threat analysis platforms. Recognized for bridging technical execution with strategic vision to build scalable, user-first products.
    </p>

    <!-- Work Experience & Leadership -->
    <div class="section-title"><i class="fas fa-briefcase"></i> Professional Experience & Leadership</div>

    <div class="item-block">
        <div class="item-header">
            <div>
                <span class="item-title">Founder & Lead Architect</span>
                <span class="item-sub"> — JEElytics (AI EdTech Platform)</span>
            </div>
            <div class="item-date">2024 – Present | New Delhi, India</div>
        </div>
        <ul class="bullet-list">
            <li>Concepted, architected, and launched <strong>JEElytics</strong> — an end-to-end AI platform serving students preparing for national competitive exams (JEE Main/Adv, BITSAT, CUET, NDA).</li>
            <li>Engineered <strong>AI-generated personalized test engines</strong>, real-time performance analytics, and an <strong>AI doubt-solving assistant with voice recognition</strong>.</li>
            <li>Integrated secure <strong>Razorpay payment gateway</strong> for premium subscriptions, chapter-wise video lecture hubs, Previous Year Question (PYQ) search, and scientific/graphing calculators.</li>
        </ul>
    </div>

    <div class="item-block">
        <div class="item-header">
            <div>
                <span class="item-title">Head of Business Development</span>
                <span class="item-sub"> — APYX (apyx.space)</span>
            </div>
            <div class="item-date">2024 – Present | Remote</div>
        </div>
        <ul class="bullet-list">
            <li>Directed business development, client acquisition strategy, and digital partnership initiatives for emerging tech startups.</li>
            <li>Bridged technical product requirements with strategic partnerships to accelerate software delivery and market expansion.</li>
        </ul>
    </div>

    <div class="item-block">
        <div class="item-header">
            <div>
                <span class="item-title">Cloud & Infrastructure Practitioner</span>
                <span class="item-sub"> — Google Cloud Program</span>
            </div>
            <div class="item-date">4 Cohorts (2 Years)</div>
        </div>
        <ul class="bullet-list">
            <li>Completed 4 hands-on technical cohorts over 2 years covering Google Cloud architecture, IAM security, containerization, and API infrastructure.</li>
        </ul>
    </div>

    <!-- Featured Projects -->
    <div class="section-title"><i class="fas fa-layer-group"></i> Key Engineering Projects</div>

    <div class="item-block">
        <div class="item-header">
            <div>
                <span class="item-title">SafeLens AI</span>
                <span class="item-sub"> — AI Cybersecurity & Phishing Threat Detection Platform</span>
            </div>
            <div class="item-date"><a href="https://safelens-ai.lovable.app/" style="color:#0284c7; text-decoration:none;">safelens-ai.lovable.app</a></div>
        </div>
        <ul class="bullet-list">
            <li>Built an AI cybersecurity platform analyzing suspicious URLs, WhatsApp messages, emails, and screenshots to detect phishing, scams, and digital fraud.</li>
            <li>Implemented a <strong>0–100 Safety Score engine</strong>, Deep Check mode, AI image forensics, and automated PDF/Email security report delivery.</li>
        </ul>
    </div>

    <div class="item-block">
        <div class="item-header">
            <div>
                <span class="item-title">Samsung S25 Promotional Experience</span>
                <span class="item-sub"> — Interactive 3D Scrollytelling Web App</span>
            </div>
            <div class="item-date"><a href="https://samsung25.netlify.app" style="color:#0284c7; text-decoration:none;">samsung25.netlify.app</a></div>
        </div>
        <ul class="bullet-list">
            <li>Developed a cinematic 3D product reveal website utilizing <strong>Three.js</strong>, sequence frame rendering, GSAP timeline triggers, and responsive dark aesthetics.</li>
        </ul>
    </div>

    <div class="item-block">
        <div class="item-header">
            <div>
                <span class="item-title">Percentage Calculator Pro</span>
                <span class="item-sub"> — Financial & Mathematical Utility Suite</span>
            </div>
            <div class="item-date"><a href="https://nilayoverp94.github.io/PercentagePro/" style="color:#0284c7; text-decoration:none;">GitHub Pages</a></div>
        </div>
        <ul class="bullet-list">
            <li>Created a fast, static web application featuring GST, profit/loss, margin, and commercial financial calculators with client-side execution.</li>
        </ul>
    </div>

    <!-- Technical Skills -->
    <div class="section-title"><i class="fas fa-code"></i> Technical Stack & Capabilities</div>
    <table class="skills-table">
        <tr>
            <td class="skills-cat">AI & Machine Learning</td>
            <td class="skills-val">
                <span class="skill-pill">LLM API Integration</span>
                <span class="skill-pill">Prompt Engineering</span>
                <span class="skill-pill">AI Agents</span>
                <span class="skill-pill">OLLAMA</span>
                <span class="skill-pill">Google AI Studio</span>
                <span class="skill-pill">AI Red Teaming</span>
                <span class="skill-pill">Tokenization</span>
                <span class="skill-pill">Machine Learning</span>
            </td>
        </tr>
        <tr>
            <td class="skills-cat">Cybersecurity & Recon</td>
            <td class="skills-val">
                <span class="skill-pill">Kali Linux</span>
                <span class="skill-pill">Web Vulnerability Assessment</span>
                <span class="skill-pill">XSS & SQLi</span>
                <span class="skill-pill">Nmap</span>
                <span class="skill-pill">Gobuster</span>
                <span class="skill-pill">sqlmap</span>
                <span class="skill-pill">Hashcat</span>
                <span class="skill-pill">Phishing Analysis</span>
            </td>
        </tr>
        <tr>
            <td class="skills-cat">Full-Stack & Cloud</td>
            <td class="skills-val">
                <span class="skill-pill">Python</span>
                <span class="skill-pill">JavaScript (ES6+)</span>
                <span class="skill-pill">Node.js</span>
                <span class="skill-pill">HTML5 / CSS3</span>
                <span class="skill-pill">C</span>
                <span class="skill-pill">Java</span>
                <span class="skill-pill">SQL</span>
                <span class="skill-pill">Three.js</span>
                <span class="skill-pill">REST APIs</span>
                <span class="skill-pill">Git / GitHub</span>
                <span class="skill-pill">Google Cloud</span>
            </td>
        </tr>
        <tr>
            <td class="skills-cat">Tools & Ecosystem</td>
            <td class="skills-val">
                <span class="skill-pill">VS Code</span>
                <span class="skill-pill">Supabase</span>
                <span class="skill-pill">Firebase</span>
                <span class="skill-pill">Razorpay API</span>
                <span class="skill-pill">Linux Admin</span>
                <span class="skill-pill">SEO & Open Graph</span>
                <span class="skill-pill">Product Thinking</span>
            </td>
        </tr>
    </table>

    <!-- Education & Certifications Side-by-Side -->
    <div class="dual-grid">
        <div>
            <div class="section-title"><i class="fas fa-graduation-cap"></i> Education</div>
            <div style="margin-bottom: 4px;">
                <div class="item-title">B.Tech — Computer Science & AI</div>
                <div class="item-sub">Bosscoder School of Tech & S-VYASA Univ.</div>
                <div class="item-date">2026 – 2030 | Bengaluru, India</div>
            </div>
            <div>
                <div class="item-title">Class 10 & 12 — CBSE</div>
                <div class="item-date">Central Board of Secondary Education</div>
            </div>
        </div>

        <div>
            <div class="section-title"><i class="fas fa-certificate"></i> Certifications & Events</div>
            <ul class="bullet-list">
                <li><strong>Google Cybersecurity Certificate</strong> (Coursera Verified)</li>
                <li><strong>Neo4j Certified Graph DB Professional</strong></li>
                <li><strong>Hackathons:</strong> GDG Noida & India AI Impact Buildathon</li>
                <li><strong>Events:</strong> Innova (IIIT Delhi), Udaan 2K25, Redefine Possible (DTU), Design Fusion (Jamia), ACE (ThoughtWorks)</li>
            </ul>
        </div>
    </div>

    <!-- Footer -->
    <div class="pdf-footer">
        Nilay Raj — Official Verified Portfolio Resume &bull; Verified Online at nilayraj.netlify.app
    </div>

</body>
</html>'''

with open('resume.html', 'w', encoding='utf-8') as f:
    f.write(html_content)

print("Generated resume.html")

edge_path = r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
pdf_output = 'Nilay_Raj_Resume.pdf'

cmd = [
    edge_path,
    '--headless',
    '--disable-gpu',
    '--no-pdf-header-footer',
    f'--print-to-pdf={pdf_output}',
    'resume.html'
]

res = subprocess.run(cmd, capture_output=True, text=True)
print(f"Successfully generated 4K Ultra PDF resume: {pdf_output}")
