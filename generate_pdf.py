import os
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable, KeepTogether
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_RIGHT, TA_JUSTIFY

def create_resume(output_filename="Nilay_Raj_Resume.pdf"):
    # Target 1-2 pages cleanly
    doc = SimpleDocTemplate(
        output_filename,
        pagesize=letter,
        leftMargin=36,  # 0.5 inch margins
        rightMargin=36,
        topMargin=36,
        bottomMargin=36
    )

    styles = getSampleStyleSheet()

    # Custom Color Palette
    PRIMARY = colors.HexColor("#0f172a")      # Deep Slate / Dark Navy
    ACCENT = colors.HexColor("#0284c7")       # Cyan / Electric Blue Accent
    TEXT_DARK = colors.HexColor("#334155")    # Dark Charcoal body text
    TEXT_MUTED = colors.HexColor("#64748b")   # Slate Muted
    LINE_COLOR = colors.HexColor("#e2e8f0")   # Light Border
    BG_LIGHT = colors.HexColor("#f8fafc")     # Light Slate Background

    # Typography Styles
    name_style = ParagraphStyle(
        'Name',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=24,
        leading=28,
        textColor=PRIMARY,
        alignment=TA_CENTER
    )

    tagline_style = ParagraphStyle(
        'Tagline',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=11,
        leading=14,
        textColor=ACCENT,
        alignment=TA_CENTER,
        spaceAfter=6
    )

    contact_style = ParagraphStyle(
        'Contact',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        leading=12,
        textColor=TEXT_MUTED,
        alignment=TA_CENTER
    )

    section_heading = ParagraphStyle(
        'SectionHeading',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=12,
        leading=15,
        textColor=PRIMARY,
        spaceBefore=8,
        spaceAfter=3,
        textTransform='uppercase'
    )

    subheading_bold = ParagraphStyle(
        'SubHeadingBold',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=10,
        leading=13,
        textColor=PRIMARY
    )

    subheading_right = ParagraphStyle(
        'SubHeadingRight',
        parent=styles['Normal'],
        fontName='Helvetica-Oblique',
        fontSize=9.5,
        leading=13,
        textColor=ACCENT,
        alignment=TA_RIGHT
    )

    body_style = ParagraphStyle(
        'BodyText',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        leading=12.5,
        textColor=TEXT_DARK,
        alignment=TA_JUSTIFY,
        spaceAfter=3
    )

    bullet_style = ParagraphStyle(
        'BulletText',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        leading=12.5,
        textColor=TEXT_DARK,
        leftIndent=10,
        firstLineIndent=-8,
        spaceAfter=2
    )

    story = []

    # --- HEADER SECTION ---
    story.append(Paragraph("NILAY RAJ", name_style))
    story.append(Spacer(1, 2))
    story.append(Paragraph("AI ENGINEER &nbsp;|&nbsp; FOUNDER &nbsp;|&nbsp; FULL-STACK DEVELOPER", tagline_style))

    contact_line1 = (
        "New Delhi, India &nbsp;•&nbsp; "
        "<b>Email:</b> nilayraj713@gmail.com &nbsp;•&nbsp; "
        "<b>Website:</b> <a href='https://nilayraj.netlify.app' color='#0284c7'>nilayraj.netlify.app</a>"
    )
    contact_line2 = (
        "<b>LinkedIn:</b> linkedin.com/in/not-nilay-rv &nbsp;•&nbsp; "
        "<b>GitHub:</b> github.com/NilayOverp94 &nbsp;•&nbsp; "
        "<b>Medium:</b> medium.com/@nilay_raj"
    )
    story.append(Paragraph(contact_line1, contact_style))
    story.append(Paragraph(contact_line2, contact_style))
    story.append(Spacer(1, 6))

    # Divider line
    story.append(HRFlowable(width="100%", thickness=1.5, color=ACCENT, spaceBefore=2, spaceAfter=8))

    # --- PROFESSIONAL SUMMARY ---
    story.append(Paragraph("PROFESSIONAL SUMMARY", section_heading))
    story.append(HRFlowable(width="100%", thickness=0.5, color=LINE_COLOR, spaceBefore=0, spaceAfter=4))
    summary_text = (
        "Versatile 18-year-old <b>AI Engineer</b>, <b>Full-Stack Software Developer</b>, and <b>Tech Entrepreneur</b> based in New Delhi, India. "
        "Founder of <b>JEElytics</b> (AI-powered EdTech platform) and Head of Business Development at <b>APYX</b>. Experienced in engineering production-ready "
        "AI systems, LLM integrations, full-stack web applications, and cybersecurity threat detection platforms. Recognized for building user-centric, scalable "
        "products that combine technical execution with market impact."
    )
    story.append(Paragraph(summary_text, body_style))
    story.append(Spacer(1, 4))

    # --- WORK & LEADERSHIP EXPERIENCE ---
    story.append(Paragraph("EXPERIENCE & LEADERSHIP", section_heading))
    story.append(HRFlowable(width="100%", thickness=0.5, color=LINE_COLOR, spaceBefore=0, spaceAfter=4))

    # Exp 1: Founder JEElytics
    exp1_left = Paragraph("<b>Founder & Lead Architect</b> — <i>JEElytics (EdTech Platform)</i>", subheading_bold)
    exp1_right = Paragraph("New Delhi, India &nbsp;|&nbsp; 2024 – Present", subheading_right)
    story.append(Table([[exp1_left, exp1_right]], colWidths=[360, 180], style=[
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('BOTTOMPADDING', (0,0), (-1,-1), 2),
    ]))
    story.append(Paragraph("• Concepted, architected, and deployed a full-scale AI-powered learning platform targeting national competitive exams (JEE Main/Adv, BITSAT, CUET, NDA).", bullet_style))
    story.append(Paragraph("• Engineered automated AI doubt-solving assistants with voice integration, AI personalized practice test generators, and real-time performance analytics.", bullet_style))
    story.append(Paragraph("• Integrated Razorpay payment gateway for premium subscriptions, chapter-wise video lecture hubs, PYQ libraries, and interactive scientific calculators.", bullet_style))
    story.append(Spacer(1, 4))

    # Exp 2: APYX
    exp2_left = Paragraph("<b>Head of Business Development</b> — <i>APYX (apyx.space)</i>", subheading_bold)
    exp2_right = Paragraph("Remote / India &nbsp;|&nbsp; 2024 – Present", subheading_right)
    story.append(Table([[exp2_left, exp2_right]], colWidths=[360, 180], style=[
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('BOTTOMPADDING', (0,0), (-1,-1), 2),
    ]))
    story.append(Paragraph("• Directed business growth, client acquisition strategies, and technical integration initiatives for emerging startups.", bullet_style))
    story.append(Paragraph("• Bridged technical product requirements with strategic partnerships to accelerate product development and market deployment.", bullet_style))
    story.append(Spacer(1, 4))

    # Exp 3: Google Cloud Program
    exp3_left = Paragraph("<b>Cloud & Infrastructure Practitioner</b> — <i>Google Cloud Program</i>", subheading_bold)
    exp3_right = Paragraph("4 Cohorts (2 Years)", subheading_right)
    story.append(Table([[exp3_left, exp3_right]], colWidths=[360, 180], style=[
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('BOTTOMPADDING', (0,0), (-1,-1), 2),
    ]))
    story.append(Paragraph("• Completed 4 rigorous technical cohorts over 2 years in Google Cloud infrastructure, cloud security, API management, and DevOps fundamentals.", bullet_style))
    story.append(Spacer(1, 4))

    # --- FEATURED PROJECTS ---
    story.append(Paragraph("FEATURED PROJECTS", section_heading))
    story.append(HRFlowable(width="100%", thickness=0.5, color=LINE_COLOR, spaceBefore=0, spaceAfter=4))

    # Project 1: SafeLens AI
    p1_head = Paragraph("<b>SafeLens AI</b> — <i>AI Cybersecurity & Threat Detection Platform</i>", subheading_bold)
    p1_tag = Paragraph("<b>Live:</b> <a href='https://nilayraj.netlify.app/#projects' color='#0284c7'>Live Project</a>", subheading_right)
    story.append(Table([[p1_head, p1_tag]], colWidths=[400, 140], style=[
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('BOTTOMPADDING', (0,0), (-1,-1), 2),
    ]))
    story.append(Paragraph("• Built an intelligent web platform analyzing suspicious URLs, messages, and emails to detect phishing, social engineering, and online scam threats.", bullet_style))
    story.append(Paragraph("• Implemented automated risk scoring engines providing plain-English threat breakdowns and security advice for non-technical users.", bullet_style))
    story.append(Spacer(1, 4))

    # Project 2: Samsung S25 Demo
    p2_head = Paragraph("<b>Samsung S25 Promotional Experience</b> — <i>3D Cinematic Web App</i>", subheading_bold)
    p2_tag = Paragraph("<b>Live:</b> <a href='https://nilayraj.netlify.app/#projects' color='#0284c7'>Live Project</a>", subheading_right)
    story.append(Table([[p2_head, p2_tag]], colWidths=[400, 140], style=[
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('BOTTOMPADDING', (0,0), (-1,-1), 2),
    ]))
    story.append(Paragraph("• Developed an immersive 3D interactive web product showcase utilizing Three.js, smooth canvas animations, and scroll-triggered visual reveals.", bullet_style))
    story.append(Spacer(1, 4))

    # Project 3: Percentage Calculator Pro
    p3_head = Paragraph("<b>Percentage Calculator Pro</b> — <i>Mathematical & Financial Tool Suite</i>", subheading_bold)
    p3_tag = Paragraph("<b>Live:</b> <a href='https://nilayraj.netlify.app/#projects' color='#0284c7'>Live Project</a>", subheading_right)
    story.append(Table([[p3_head, p3_tag]], colWidths=[400, 140], style=[
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('BOTTOMPADDING', (0,0), (-1,-1), 2),
    ]))
    story.append(Paragraph("• Created a comprehensive web-based calculator suite containing GST, profit/loss, margin, and multi-step percentage algorithms.", bullet_style))
    story.append(Spacer(1, 4))

    # --- TECHNICAL SKILLS ---
    story.append(Paragraph("TECHNICAL SKILLS", section_heading))
    story.append(HRFlowable(width="100%", thickness=0.5, color=LINE_COLOR, spaceBefore=0, spaceAfter=4))

    skills_data = [
        [
            Paragraph("<b>AI & Machine Learning:</b>", subheading_bold),
            Paragraph("LLMs API Integration, Prompt Engineering, AI Agents, OLLAMA, Google AI Studio, AI Red Teaming & Jailbreaking, Tokenization, ML Basics.", body_style)
        ],
        [
            Paragraph("<b>Cybersecurity:</b>", subheading_bold),
            Paragraph("Kali Linux, Vulnerability Assessment, Web App Security (XSS, SQLi, Phishing), Reconnaissance (Nmap, Gobuster, sqlmap, Hashcat), Legal Exploitation.", body_style)
        ],
        [
            Paragraph("<b>Full Stack & Languages:</b>", subheading_bold),
            Paragraph("Python, JavaScript, Node.js, HTML5/CSS3, C, Java, SQL, Three.js, REST APIs, Git/GitHub, Linux Admin, Responsive UI/UX.", body_style)
        ],
        [
            Paragraph("<b>Tools & Infrastructure:</b>", subheading_bold),
            Paragraph("VS Code, Google Cloud Platform, Supabase, Firebase, Razorpay Integration, SEO Optimization, Cloud Architecture.", body_style)
        ],
    ]

    skills_table = Table(skills_data, colWidths=[130, 410], style=[
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('TOPPADDING', (0,0), (-1,-1), 1),
        ('BOTTOMPADDING', (0,0), (-1,-1), 2),
    ])
    story.append(skills_table)
    story.append(Spacer(1, 4))

    # --- EDUCATION ---
    story.append(Paragraph("EDUCATION", section_heading))
    story.append(HRFlowable(width="100%", thickness=0.5, color=LINE_COLOR, spaceBefore=0, spaceAfter=4))

    edu_left = Paragraph("<b>Bachelor of Technology — Computer Science & Artificial Intelligence</b>", subheading_bold)
    edu_right = Paragraph("Bengaluru, India &nbsp;|&nbsp; 2026 – 2030", subheading_right)
    story.append(Table([[edu_left, edu_right]], colWidths=[360, 180], style=[
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('BOTTOMPADDING', (0,0), (-1,-1), 2),
    ]))
    story.append(Paragraph("• <b>Institution:</b> Bosscoder School of Technology (BST) & S-VYASA University", body_style))
    story.append(Paragraph("• <b>Focus:</b> Advanced Computer Science core, Machine Learning engineering, software architecture, and AI-driven solutions.", body_style))
    story.append(Spacer(1, 4))

    # --- CERTIFICATIONS, HACKATHONS & COMMUNITY ---
    story.append(Paragraph("CERTIFICATIONS & ACHIEVEMENTS", section_heading))
    story.append(HRFlowable(width="100%", thickness=0.5, color=LINE_COLOR, spaceBefore=0, spaceAfter=4))

    cert_text = (
        "• <b>Google Cybersecurity Professional Certificate</b> — Coursera Credential Verified<br/>"
        "• <b>Neo4j Certified Graph Database Professional</b> — Graph DB Architecture<br/>"
        "• <b>Hackathons:</b> Participant & Builder at <i>Buildathon by GDG Noida</i> & <i>India AI Impact Buildathon</i><br/>"
        "• <b>Tech Community Conferences:</b> Innova 2024 (IIIT Delhi), Udaan 2K25 (GL Bajaj), Redefine Possible (DTU), Design Fusion 2025 (Jamia Hamdard), ACE AI Community Era (ThoughtWorks)"
    )
    story.append(Paragraph(cert_text, body_style))

    # Build Document
    doc.build(story)
    print(f"Successfully generated resume PDF: {output_filename}")

if __name__ == "__main__":
    create_resume()
