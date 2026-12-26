/**
 * PHASE 2 — CENTRALIZED PROJECT SOURCE OF TRUTH
 * Single data store driving /projects/index.html, flagship case studies, and secondary archive.
 * Strictly separates verified implementation, deployed-but-gated states, and incomplete/planned functionality.
 */

window.PORTFOLIO_ARCHIVE_DATA = {
  secondaryStatuses: [
    { id: "all", label: "All Builds" },
    { id: "Completed", label: "Completed" },
    { id: "Hackathon build", label: "Hackathon build" },
    { id: "Concept", label: "Concept" }
  ],

  /* 4 CONFIRMED FLAGSHIP PROJECTS */
  flagships: [
    {
      id: "insureflow-ai",
      number: "01",
      title: "InsureFlow AI",
      subtitle: "AI-Assisted Insurance Claims Processing & Validation",
      summary:
        "Automates insurance claim intake, PDF document extraction, policy cross-checking, and multi-stage reviewer workflows through an integrated dashboard.",
      domainLabel: "InsurTech · Document AI",
      tier: "featured",
      theme: "insureflow",
      layoutClass: "span-12 is-split-horizontal",
      year: "2026",
      status: "In Development · Auth-Gated Live App",
      badge: "Login-Gated Live Deployment",
      role: "Architect & Full-Stack Builder",
      techStack: [
        "Next.js App Router",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Supabase",
        "OpenRouter / LLMs",
        "Python (Tesseract, PyMuPDF)",
        "Express (Optional)"
      ],
      screenshot: "../screenshots/insureflow.png.png",
      screenshotAlt:
        "InsureFlow AI interface showing Validation Queue, Pending Review, Ready To Submit, and claim review status",
      githubUrl: "https://github.com/Shubham-singh1712/InsureFlow-AI",
      liveUrl: "https://insureflow-ai-1bge.vercel.app/",
      liveLabel: "Live App (Login Required) ↗",
      caseStudyUrl: "insureflow-ai/index.html",
      truthNote:
        "Live URL currently presents an authentication/login screen; dashboard preview metrics and badges are UI representations and not verified production insurer outcomes.",
      workingItems: [
        "Authentication & database/storage structure via Supabase",
        "Claim intake queues and multi-stage status transitions",
        "Document extraction pipeline design (Python, Tesseract, PyMuPDF + LLM parsing)"
      ],
      plannedOrGatedItems: [
        "Public unauthenticated demo sandbox (currently behind login)",
        "Production insurer/TPA compliance certification and external accuracy benchmarks"
      ],
      caseStudy: {
        introduction:
          "InsureFlow AI is an insurance claims processing application designed to organize document-heavy claim packets into structured extraction, validation, and human-review queues.",
        problemStatement:
          "Manual insurance claim review requires cross-checking multi-page hospital bills and discharge PDFs against policy terms, while rigid regex parsers break across varying hospital formats.",
        whyBuilt:
          "To build and test a full-stack document intelligence workflow combining OCR tooling, structured LLM validation, and relational state management.",
        roleAndResponsibilities: [
          "Built the Next.js App Router + TypeScript frontend interface with queue-based claim navigation.",
          "Structured authentication, relational tables, and storage workflows using Supabase.",
          "Integrated Python OCR tooling (Tesseract, PyMuPDF) with OpenRouter LLM extraction workflows."
        ],
        architecture: [
          { step: "01", name: "Document Intake", detail: "Collects medical PDFs and billing documents into structured Supabase storage." },
          { step: "02", name: "OCR Parsing", detail: "Extracts text and document structure via Python, Tesseract, and PyMuPDF." },
          { step: "03", name: "LLM Validation", detail: "Evaluates extracted claim fields against policy rules using OpenRouter workflows." },
          { step: "04", name: "Review Queue", detail: "Routes flagged claims to reviewers across Pending Review and Ready To Submit stages." }
        ],
        engineeringDecisions: [
          "Adopted Next.js App Router + TypeScript with Supabase auth/storage instead of maintaining disconnected frontend and storage silos.",
          "Isolated Python OCR utilities (Tesseract/PyMuPDF) so messy medical PDFs can be pre-processed cleanly before LLM validation."
        ],
        challengesAndSolutions:
          "Hospital documents vary wildly in scan quality and layout. Separating deterministic state transitions in Supabase from probabilistic LLM checks kept human review in control.",
        outcomesAndLearnings:
          "Established an end-to-end claim validation architecture spanning Next.js, Supabase, Python OCR, and LLM workflows. Public demo sandboxing remains gated behind login.",
        highlights: [
          "Claim Intake & Validation Queues",
          "Python OCR (Tesseract & PyMuPDF) Extraction",
          "Supabase Auth, Storage & Relational State",
          "Human-in-the-Loop Claim Review Interface"
        ]
      }
    },

    {
      id: "autospend-ai",
      number: "02",
      title: "AutoSpend AI",
      subtitle: "Local-First AI Expense Tracking & Receipt Extraction",
      summary:
        "Local-first expense tracker that parses receipts, payment screenshots, and text notes into categorized financial records with a transaction review workflow.",
      domainLabel: "FinTech · Local-First AI",
      tier: "featured",
      theme: "autospend",
      layoutClass: "span-7",
      year: "2026",
      status: "Completed · 1st Place Winner",
      badge: "🏆 1st Place — Skill Hunt Tech Challenge",
      role: "Solo Creator & Full-Stack Developer",
      techStack: [
        "Local-First Architecture",
        "Python Backend",
        "SQLite (autospend.db)",
        "Receipt OCR & AI Extraction",
        "Transaction Review UI"
      ],
      screenshot: "../screenshots/autospend.png.png",
      screenshotAlt:
        "AutoSpend AI dashboard showing monthly spend analytics, top category breakdown, Data Intake, and AI Review sidebar",
      githubUrl: "https://github.com/Shubham-singh1712/AUTOSPEND-AI",
      liveUrl: "https://expense-tracker-sandy-one-54.vercel.app/",
      liveLabel: "Live App ↗",
      caseStudyUrl: "autospend-ai/index.html",
      truthNote:
        "Google Drive ingestion and sync are documented and visible in the interface, but require Google OAuth/backend configuration rather than working out-of-the-box for public visitors.",
      workingItems: [
        "Local-first persistence backed by SQLite (autospend.db)",
        "Receipt OCR and AI extraction into structured transaction records",
        "Transaction review queue and spending breakdown analytics"
      ],
      plannedOrGatedItems: [
        "Out-of-the-box public Google Drive OAuth synchronization without backend credentials"
      ],
      caseStudy: {
        introduction:
          "AutoSpend AI is a local-first expense tracking system built to convert receipts, payment screenshots, and plain text notes into categorized spending records.",
        problemStatement:
          "Manual expense logging is tedious and drops off quickly when users have to type vendor names, amounts, and categories after every UPI or card payment.",
        whyBuilt:
          "To eliminate manual data entry by pairing OCR and AI extraction with a lightweight local-first SQLite store and an explicit review step.",
        roleAndResponsibilities: [
          "Engineered the Python backend and local-first SQLite (`autospend.db`) persistence schema.",
          "Built receipt OCR and AI extraction flows plus the manual AI Review verification queue.",
          "Designed the spending dashboard covering totals, daily averages, category splits, and Drive sync UI."
        ],
        architecture: [
          { step: "01", name: "Multimodal Intake", detail: "Accepts receipts, UPI screenshots, and natural-language expense descriptions." },
          { step: "02", name: "OCR & AI Extraction", detail: "Parses raw receipt text into amount, vendor, date, and category fields." },
          { step: "03", name: "AI Review Queue", detail: "Lets the user verify or adjust uncertain extractions before committing." },
          { step: "04", name: "SQLite Storage", detail: "Stores verified transactions locally in autospend.db for spending summaries." }
        ],
        engineeringDecisions: [
          "Used a local-first SQLite database (autospend.db) so financial data stays structured and fast locally without heavy cloud setup.",
          "Placed an explicit AI Review step between extraction and final analytics to prevent OCR errors from skewing totals."
        ],
        challengesAndSolutions:
          "Mobile payment screenshots and thermal receipts often contain multiple numbers and UI clutter. Adding structured extraction validation and review state kept ledger totals reliable.",
        outcomesAndLearnings:
          "Won 1st Place at the Skill Hunt Tech Challenge. Highlighted the importance of separating core local-first tracking from optional OAuth integrations like Google Drive.",
        highlights: [
          "Local-First SQLite Persistence (autospend.db)",
          "Receipt & Screenshot OCR Extraction",
          "Explicit AI Review Verification Workflow",
          "1st Place — Skill Hunt Tech Challenge"
        ]
      }
    },

    {
      id: "roommart",
      number: "03",
      title: "ROOMMART",
      subtitle: "Hostel Night-Time Convenience Store & /admin Workflow",
      summary:
        "Hostel-focused food ordering storefront (9:00 PM – 3:00 AM, Block I) with catalog search, Track Order, pickup/delivery rules, and an /admin seller portal.",
      domainLabel: "Campus Commerce · Two-Sided Flow",
      tier: "featured",
      theme: "roommart",
      layoutClass: "span-5",
      year: "2026",
      status: "Live Storefront · Payments Planned",
      badge: "Storefront + /admin Portal",
      role: "Product Builder & Developer",
      techStack: [
        "Customer Storefront",
        "/admin Seller Portal",
        "Catalog Search & Filters",
        "Order Tracking UI",
        "Vercel"
      ],
      screenshot: "../screenshots/roommart-storefront.png",
      screenshotAlt:
        "ROOMMART storefront showing Block I status, 9:00 PM to 3:00 AM hours, Ground Floor 06 pickup, and Night Catalog",
      githubUrl: null,
      liveUrl: "https://roommart-three.vercel.app/",
      liveLabel: "Live Storefront ↗",
      caseStudyUrl: "roommart/index.html",
      truthNote:
        "Online payment integration is incomplete: Cash on Pickup / Delivery is shown, and room-delivery orders (above ₹80) currently require contacting the seller rather than automated online checkout.",
      workingItems: [
        "Customer storefront with Block I hours gating (9:00 PM – 3:00 AM) and closed-state handling",
        "Night Catalog filtering (All Items, Noodles, Snacks, Drinks, Chocolates, Biscuits), search, Cart & Track Order",
        "Delivery threshold messaging (Room delivery > ₹80 vs. self-pickup at Ground Floor 06 for ≤ ₹80)",
        "Seller/admin portal at /admin for managing item images, prices, quantities, and store open/close availability"
      ],
      plannedOrGatedItems: [
        "Integrated online payment checkout (currently incomplete — room delivery relies on contacting the seller)",
        "Repository source inspection & automated seller dashboard screenshot verification"
      ],
      caseStudy: {
        introduction:
          "ROOMMART is a hostel convenience and night-food ordering web application designed around real campus operating constraints at Block I.",
        problemStatement:
          "Hostel students craving snacks or noodles late at night (9:00 PM – 3:00 AM) rely on disorganized messaging to check what items are in stock or whether a hostel seller is even open.",
        whyBuilt:
          "To give hostel residents a clear live catalog showing real availability, self-pickup vs. room-delivery rules, and give the seller a simple /admin control panel.",
        roleAndResponsibilities: [
          "Designed the warm high-clarity customer storefront with explicit operating-hours banners and delivery rules.",
          "Built catalog search, category filters, cart tally, and Track Order navigation.",
          "Implemented the seller/admin portal at /admin to manage item images, prices, stock quantities, and open/close store status."
        ],
        architecture: [
          { step: "01", name: "Storefront & Status Gate", detail: "Displays live open/closed status (9 PM–3 AM), Block I pickup point, and closed-hours fallback notice." },
          { step: "02", name: "Night Catalog & Cart", detail: "Supports instant search, category chips, and cart calculation with ₹80 delivery rule clarity." },
          { step: "03", name: "Order Tracking", detail: "Track Order tab allowing students to check existing order status even after hours." },
          { step: "04", name: "/admin Seller Portal", detail: "Lets the seller toggle open/closed availability and update item images, prices, and stock." }
        ],
        engineeringDecisions: [
          "Made store operating hours and the ₹80 delivery threshold impossible to miss at the top of the page rather than hiding rules at checkout.",
          "Honored actual fulfillment constraints (Cash on Pickup / contacting seller for delivery) instead of faking online payment flows."
        ],
        challengesAndSolutions:
          "Without a completed online payment gateway, coordinating room deliveries cleanly required clear UI guidance distinguishing ₹80+ delivery from self-pickup at Ground Floor 06.",
        outcomesAndLearnings:
          "Shipped a live Vercel storefront tailored specifically to hostel micro-commerce. Online payments remain planned/incomplete, and seller-side runtime verification is documented openly.",
        highlights: [
          "Hostel Night Hours & Closed-State Gating (9 PM – 3 AM)",
          "Self-Pickup (Ground Floor 06) & Room Delivery (> ₹80) Rules",
          "Night Catalog Search, Filters, Cart & Track Order",
          "/admin Seller Portal (Images, Prices, Stock, Open/Close)"
        ]
      }
    },

    {
      id: "safar",
      number: "04",
      title: "SAFAR (सफ़र)",
      subtitle: "Immersive Indian Train-Journey & Soundscape Experience",
      summary:
        "Atmosphere-first web experience recreating an Indian night train journey through a scenic window viewport, live route and weather HUD, and integrated music + ambient audio.",
      domainLabel: "Creative Tech · Interactive Storytelling",
      tier: "featured",
      theme: "safar",
      layoutClass: "span-12 is-split-horizontal",
      year: "2026",
      status: "Completed · Live Experience",
      badge: "Visual Storytelling & Audio Craft",
      role: "Product Designer & Frontend Experience Builder",
      techStack: [
        "Interactive Scenic UI",
        "Audio & Music Controls",
        "Route Telemetry HUD",
        "Vercel"
      ],
      screenshot: "../screenshots/safar-monsoon.jpg",
      screenshotAlt:
        "SAFAR Monsoon Night interface with Devanagari title, Bokaro to Bhubaneswar telemetry, Coach B3 details, and music bar",
      githubUrl: null,
      liveUrl: "https://safar-alpha-teal.vercel.app/",
      liveLabel: "Launch Experience ↗",
      caseStudyUrl: "safar/index.html",
      truthNote:
        "GitHub repository URL is pending verification; full implementation stack tags will be finalized once the SAFAR repository is supplied.",
      workingItems: [
        "Full-bleed scenic train-window viewport (Monsoon Night mode with Devanagari सफ़र wordmark)",
        "Live route telemetry HUD (Bokaro → Bhubaneswar, Dhanbad Junction, speed, remaining km, next station, ETA)",
        "Atmospheric & coach HUD (Light Rain, 25°C, Night, Waxing Crescent, Coach B3, Middle Berth)",
        "Bottom transport scrub bar, integrated music player controls, AUDIO mixer toggle, and SCREEN fullscreen toggle"
      ],
      plannedOrGatedItems: [
        "Direct GitHub repository verification and source-level stack audit"
      ],
      caseStudy: {
        introduction:
          "SAFAR (सफ़र) is a sensory, atmosphere-driven web project designed to recreate the calm nostalgia of looking out a train window during an overnight Indian rail journey.",
        problemStatement:
          "Most web projects optimize strictly for SaaS dashboards and utility forms, leaving little room for emotional pacing, visual storytelling, and sound-led atmosphere.",
        whyBuilt:
          "To explore creative frontend craft—combining scenic composition, subtle telemetry, and integrated music/ambient audio into an uninterrupted browser experience.",
        roleAndResponsibilities: [
          "Designed the visual composition centering the train window frame and Devanagari सफ़र typography.",
          "Structured peripheral route telemetry (junctions, speed, distance, ETA) and atmospheric coach metadata so details inform without cluttering.",
          "Integrated the music player dock, route progress scrubber, and AUDIO / SCREEN controls."
        ],
        architecture: [
          { step: "01", name: "Scenic Window Canvas", detail: "Full-bleed compartment silhouette framing dusk/monsoon countryside motion." },
          { step: "02", name: "Peripheral Telemetry HUD", detail: "Subdued monospace route & weather readouts anchored cleanly at the screen edges." },
          { step: "03", name: "Audio & Music Dock", detail: "Integrated playback controls paired with ambient railway sound toggles." },
          { step: "04", name: "Viewport Controls", detail: "Route scrubber, clock readout, and fullscreen SCREEN mode on Vercel." }
        ],
        engineeringDecisions: [
          "Kept telemetry typography translucent and peripheral so the window view remains the primary emotional focal point.",
          "Grouped audio controls, route progress, and fullscreen toggles along a single bottom rail to keep the top canvas uncluttered."
        ],
        challengesAndSolutions:
          "Balancing rich contextual details (route junctions, speed, coach/berth, weather, music player) without turning an atmospheric piece into a noisy dashboard.",
        outcomesAndLearnings:
          "Deployed live on Vercel as a signature creative engineering showcase focused on visual atmosphere and interaction restraint.",
        highlights: [
          "Monsoon Night Train-Window Visual Composition",
          "Bokaro → Bhubaneswar Route & Weather HUD",
          "Integrated Music Player & Ambient AUDIO Controls",
          "Distraction-Free Fullscreen Mode"
        ]
      }
    }
  ],

  /* SECONDARY PROJECTS ARCHIVE — VERIFIED NON-FLAGSHIPS ONLY (EXPERIMENTS, HACKATHONS, CONCEPTS) */
  secondaryProjects: [
    {
      id: "civic-lens-ai",
      number: "S1",
      title: "Civic Lens AI",
      subtitle: "Multi-Agent Civic Issue Discovery Architecture",
      summary:
        "7-agent pipeline (Vision, Geo, Risk, Prediction, Routing, Dispatch, Verification) prototyped on Google AI Infrastructure for the Vibe2Ship Hackathon.",
      status: "Hackathon build",
      year: "2026",
      context: "Vibe2Ship Hackathon",
      techStack: ["Google AI Infrastructure", "Multi-Agent Design", "Python"],
      screenshot: null,
      githubUrl: "https://github.com/Shubham-singh1712",
      liveUrl: null,
      caseStudyUrl: "civic-lens-ai/index.html",
      notes: "Built as a hackathon multi-agent system exploring structured JSON handoffs across 7 specialized agents."
    },
    {
      id: "ai-chatbot",
      number: "S2",
      title: "AI Chatbot System",
      subtitle: "Context-Aware Conversational AI Workspace",
      summary:
        "Dark-mode multi-turn conversational workspace with session thread sidebar, starter prompt cards, and backend LLM proxy integration.",
      status: "Completed",
      year: "2026",
      context: "Independent Build",
      techStack: ["React", "Node.js", "Express.js", "LLM API"],
      screenshot: "../screenshots/aichatbot.png.png",
      screenshotAlt: "AI Chatbot workspace UI showing sidebar history and prompt cards",
      githubUrl: "https://github.com/Shubham-singh1712/chatbot",
      liveUrl: null,
      caseStudyUrl: "ai-chatbot/index.html",
      notes: "Completed workspace build exploring context state management and clean dark-mode chat UX."
    },
    {
      id: "carbontwin-ai",
      number: "S3",
      title: "CarbonTwin AI",
      subtitle: "Digital-Twin Sustainability & Carbon Modeling",
      summary:
        "Sustainability modeling system exploring operational carbon reduction scenarios—ranked Top 400 Leaderboard in PromptWars Virtual (Challenge 3).",
      status: "Hackathon build",
      year: "2026",
      context: "Google for Developers × Hack2Skill",
      techStack: ["Google AI", "Prompt Architecture", "Sustainability Modeling"],
      screenshot: null,
      githubUrl: null,
      liveUrl: null,
      caseStudyUrl: null,
      notes: "Competition submission achieving Top 400 Leaderboard placement alongside StadiumOS AI."
    },
    {
      id: "stadiumos-ai",
      number: "S4",
      title: "StadiumOS AI",
      subtitle: "AI Venue Operations & Crowd Telemetry",
      summary:
        "Venue command and crowd-flow intelligence submission for PromptWars Virtual Challenge 3 (Top 400 Leaderboard).",
      status: "Hackathon build",
      year: "2026",
      context: "Google for Developers × Hack2Skill",
      techStack: ["Google AI", "Prompt Engineering", "System Design"],
      screenshot: null,
      githubUrl: null,
      liveUrl: null,
      caseStudyUrl: null,
      notes: "PromptWars Virtual Challenge 3 competition build synthesizing venue telemetry."
    },
    {
      id: "event-planner",
      number: "S5",
      title: "Event Planner",
      subtitle: "Event Scheduling & Organizer Workflow App",
      summary:
        "Structured web application for creating event schedules, agenda timelines, and organizer task checklists.",
      status: "Completed",
      year: "2026",
      context: "Full-Stack Build",
      techStack: ["React", "Node.js", "Express.js", "REST API"],
      screenshot: null,
      githubUrl: null,
      liveUrl: null,
      caseStudyUrl: "event-planner/index.html",
      notes: "Structured multi-step workflow application for organizing campus and community events."
    },
    {
      id: "railmate",
      number: "S6",
      title: "Rail Mate",
      subtitle: "AI-Assisted Railway Route-Planning Concept",
      summary:
        "Product exploration focused on multi-leg Indian railway route alternatives and transfer buffer planning when direct tickets are waitlisted.",
      status: "Concept",
      year: "2026",
      context: "Product Concept",
      techStack: ["Route Optimization Concept", "LLM Query Parsing"],
      screenshot: null,
      githubUrl: null,
      liveUrl: null,
      caseStudyUrl: null,
      notes: "Concept-stage exploration only; not presented as a deployed production app."
    }
  ],

  /* LEGACY / COMPATIBILITY INDEX FOR EXISTING STANDALONE CASE-STUDY ROUTES UNTIL PHASE 3/4 */
  get projects() {
    return [...this.flagships, ...this.secondaryProjects];
  }
};
