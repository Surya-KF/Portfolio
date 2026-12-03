(() => {
  const STORYBOARDS = [
    {
      id: "truthlens",
      number: "01",
      category: "Featured project · 2025",
      title: "TruthLens",
      subtitle:
        "Real-time multimodal misinformation detection classifying text and image claims with OCR, live web search, and LLM rationales.",
      artwork: "assets/img/storyboards/truthlens-storyboard.png",
      artworkAlt: "TruthLens 4-panel visual storyboard from claim input to verified verdict",
      accent: "#ef795e",
      github: "https://github.com/Surya-KF/TruthLens---BERT-Based-Fake-News-and-Misinformation-Detector",
      live: "https://truth-lens-bert-based-fake-news-and.vercel.app/",
      tags: ["PyTorch", "BERT + BiLSTM", "FastMCP", "FastAPI", "React", "TailwindCSS", "MongoDB Atlas"],
      frames: [
        {
          step: "01",
          role: "Challenge",
          title: "Viral claims outpace manual checks",
          desc: "Suspicious news snippets and manipulated image screenshots circulate faster than readers can verify sources.",
          detail:
            "TruthLens tackles both text-only headlines and text embedded inside screenshots or memes, removing the gap between seeing a viral claim and checking its factual grounding.",
          tech: "Problem Space · Text & Visual Claims",
          metricLabel: "Input Modes",
          metricValue: "Text claims + Image uploads",
          svg: `<svg viewBox="0 0 180 76" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="10" y="10" width="54" height="56" rx="4" fill="#fbf9f4" stroke="#14211d" stroke-width="2"/>
            <line x1="18" y1="22" x2="54" y2="22" stroke="#14211d" stroke-width="2"/>
            <line x1="18" y1="31" x2="48" y2="31" stroke="#66716b" stroke-width="2"/>
            <rect x="18" y="40" width="38" height="18" fill="#ef795e" stroke="#14211d" stroke-width="1.5"/>
            <path d="M84 38H106M106 38L100 32M106 38L100 44" stroke="#14211d" stroke-width="2" stroke-linecap="round"/>
            <circle cx="140" cy="38" r="22" fill="#f3cd72" stroke="#14211d" stroke-width="2"/>
            <path d="M140 26V41" stroke="#14211d" stroke-width="2.5" stroke-linecap="round"/>
            <circle cx="140" cy="49" r="2" fill="#14211d"/>
          </svg>`,
        },
        {
          step: "02",
          role: "Ingestion",
          title: "React UI & OCR text extraction",
          desc: "Users paste claims or upload screenshots; OCR extracts embedded text into a clean verification payload.",
          detail:
            "A responsive React + TailwindCSS interface accepts text or image inputs and forwards them to FastAPI, where OCR normalizes visual text before classification.",
          tech: "React · TailwindCSS · OCR · FastAPI",
          metricLabel: "Preprocessing",
          metricValue: "Image-to-text OCR extraction",
          svg: `<svg viewBox="0 0 180 76" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="12" y="14" width="46" height="48" rx="3" fill="#bedcf2" stroke="#14211d" stroke-width="2"/>
            <circle cx="27" cy="29" r="5" fill="#fbf9f4" stroke="#14211d" stroke-width="1.5"/>
            <path d="M18 52L29 40L38 48L45 42L52 52H18Z" fill="#14211d"/>
            <line x1="8" y1="38" x2="62" y2="38" stroke="#ef795e" stroke-width="2.5"/>
            <path d="M72 38H96M96 38L90 32M96 38L90 44" stroke="#14211d" stroke-width="2" stroke-linecap="round"/>
            <rect x="108" y="16" width="60" height="44" rx="3" fill="#fbf9f4" stroke="#14211d" stroke-width="2"/>
            <line x1="117" y1="28" x2="158" y2="28" stroke="#14211d" stroke-width="2"/>
            <line x1="117" y1="38" x2="150" y2="38" stroke="#14211d" stroke-width="2"/>
            <line x1="117" y1="48" x2="142" y2="48" stroke="#d8f36a" stroke-width="3"/>
          </svg>`,
        },
        {
          step: "03",
          role: "Pipeline",
          title: "BERT + BiLSTM via FastMCP & web search",
          desc: "FastMCP orchestrates a fine-tuned PyTorch BERT + BiLSTM model alongside live web search cross-checks.",
          detail:
            "Instead of relying on an LLM alone, TruthLens combines a fine-tuned sequence classifier (BERT + BiLSTM) with live search evidence coordinated through a FastMCP server.",
          tech: "PyTorch · BERT + BiLSTM · FastMCP · Live Search",
          metricLabel: "Orchestration",
          metricValue: "Classifier + live search via MCP",
          svg: `<svg viewBox="0 0 180 76" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="10" y="14" width="48" height="22" rx="3" fill="#d8f36a" stroke="#14211d" stroke-width="2"/>
            <text x="34" y="29" text-anchor="middle" font-size="8" font-family="monospace" fill="#14211d">BERT</text>
            <rect x="10" y="42" width="48" height="22" rx="3" fill="#bedcf2" stroke="#14211d" stroke-width="2"/>
            <text x="34" y="57" text-anchor="middle" font-size="8" font-family="monospace" fill="#14211d">SEARCH</text>
            <path d="M58 25L78 38M58 53L78 38" stroke="#14211d" stroke-width="2"/>
            <rect x="78" y="22" width="44" height="32" rx="4" fill="#14211d"/>
            <text x="100" y="41" text-anchor="middle" font-size="8" font-family="monospace" fill="#d8f36a">FastMCP</text>
            <path d="M122 38H140" stroke="#14211d" stroke-width="2"/>
            <circle cx="155" cy="38" r="15" fill="#ef795e" stroke="#14211d" stroke-width="2"/>
            <path d="M149 38L153 42L162 33" stroke="#14211d" stroke-width="2" stroke-linecap="round"/>
          </svg>`,
        },
        {
          step: "04",
          role: "Outcome",
          title: "Verdict, confidence & MongoDB archive",
          desc: "Outputs Real / Fake / Uncertain with a confidence score and LLM rationale, archived in MongoDB Atlas.",
          detail:
            "Every check produces a transparent three-way verdict, calibrated confidence score, and human-readable explanation persisted in MongoDB Atlas for traceability.",
          tech: "LLM Rationale · Confidence Score · MongoDB Atlas",
          metricLabel: "Output Classes",
          metricValue: "Real / Fake / Uncertain + Rationale",
          svg: `<svg viewBox="0 0 180 76" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="14" y="12" width="96" height="52" rx="4" fill="#fbf9f4" stroke="#14211d" stroke-width="2"/>
            <rect x="22" y="20" width="44" height="14" rx="2" fill="#d8f36a" stroke="#14211d" stroke-width="1.5"/>
            <text x="44" y="30" text-anchor="middle" font-size="7.5" font-family="monospace" fill="#14211d">REAL 92%</text>
            <line x1="22" y1="43" x2="98" y2="43" stroke="#14211d" stroke-width="2"/>
            <line x1="22" y1="52" x2="84" y2="52" stroke="#66716b" stroke-width="2"/>
            <path d="M110 38H128" stroke="#14211d" stroke-width="2"/>
            <ellipse cx="150" cy="24" rx="18" ry="6" fill="#b9d6b0" stroke="#14211d" stroke-width="2"/>
            <path d="M132 24V52C132 55.3 140 58 150 58C160 58 168 55.3 168 52V24" fill="#b9d6b0" stroke="#14211d" stroke-width="2"/>
            <ellipse cx="150" cy="24" rx="18" ry="6" fill="#d8f36a" stroke="#14211d" stroke-width="2"/>
          </svg>`,
        },
      ],
    },
    {
      id: "multimodal-rag",
      number: "02",
      category: "Multimodal AI",
      title: "Multimodal RAG Chatbot",
      subtitle:
        "Dockerized retrieval-augmented generation system supporting PDF documents, audio recordings, and video inputs.",
      artwork: "assets/img/storyboards/multimodal-rag-storyboard.png",
      artworkAlt: "Multimodal RAG Chatbot 4-panel visual storyboard",
      accent: "#bedcf2",
      github: "https://github.com/Surya-KF/Multimodal-RAG",
      tags: ["FastAPI", "Streamlit", "Gemini 2.5 Flash", "Vosk", "ChromaDB", "Docker"],
      frames: [
        {
          step: "01",
          role: "Challenge",
          title: "Knowledge trapped across media formats",
          desc: "Important context lives in PDFs, voice memos, and videos that standard text-only RAG pipelines miss.",
          detail:
            "Teams often maintain separate tools for reading reports, transcribing recordings, and reviewing videos. This project unifies all three into one searchable knowledge base.",
          tech: "Problem Space · Unstructured Media",
          metricLabel: "Media Types",
          metricValue: "PDF + Audio + Video",
          svg: `<svg viewBox="0 0 180 76" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="14" y="16" width="34" height="44" rx="3" fill="#fbf9f4" stroke="#14211d" stroke-width="2"/>
            <text x="31" y="42" text-anchor="middle" font-size="9" font-family="monospace" fill="#14211d">PDF</text>
            <rect x="60" y="16" width="44" height="44" rx="3" fill="#bedcf2" stroke="#14211d" stroke-width="2"/>
            <path d="M68 38H74L78 27L84 49L89 32L93 38H98" stroke="#14211d" stroke-width="2" stroke-linecap="round"/>
            <rect x="116" y="16" width="48" height="44" rx="3" fill="#f3cd72" stroke="#14211d" stroke-width="2"/>
            <polygon points="135,28 135,48 151,38" fill="#14211d"/>
          </svg>`,
        },
        {
          step: "02",
          role: "Ingestion",
          title: "Dockerized FastAPI + Streamlit upload",
          desc: "A containerized upload workflow routes PDF, audio, and video assets into dedicated extractors.",
          detail:
            "Packaged with Docker for reproducible deployment, the Streamlit frontend sends multi-format uploads to FastAPI endpoints built to process each media stream reliably.",
          tech: "Docker · FastAPI · Streamlit",
          metricLabel: "Deployment",
          metricValue: "Containerized FastAPI + Streamlit",
          svg: `<svg viewBox="0 0 180 76" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="14" y="14" width="50" height="48" rx="4" fill="#bedcf2" stroke="#14211d" stroke-width="2"/>
            <rect x="22" y="23" width="14" height="11" fill="#fbf9f4" stroke="#14211d" stroke-width="1.5"/>
            <rect x="39" y="23" width="14" height="11" fill="#fbf9f4" stroke="#14211d" stroke-width="1.5"/>
            <rect x="22" y="38" width="31" height="14" fill="#d8f36a" stroke="#14211d" stroke-width="1.5"/>
            <path d="M72 38H98M98 38L92 32M98 38L92 44" stroke="#14211d" stroke-width="2" stroke-linecap="round"/>
            <rect x="108" y="16" width="58" height="44" rx="4" fill="#fbf9f4" stroke="#14211d" stroke-width="2"/>
            <text x="137" y="36" text-anchor="middle" font-size="8.5" font-family="monospace" fill="#14211d">FastAPI</text>
            <text x="137" y="49" text-anchor="middle" font-size="7.5" font-family="monospace" fill="#66716b">PIPELINE</text>
          </svg>`,
        },
        {
          step: "03",
          role: "Indexing",
          title: "Vosk speech-to-text & ChromaDB vectors",
          desc: "Vosk transcribes spoken audio/video tracks while extracted chunks are embedded inside ChromaDB.",
          detail:
            "Offline speech recognition via Vosk converts audio and video soundtracks into searchable transcripts, stored alongside PDF chunks in ChromaDB for unified semantic retrieval.",
          tech: "Vosk STT · Chunking · ChromaDB",
          metricLabel: "Vector Store",
          metricValue: "ChromaDB semantic index",
          svg: `<svg viewBox="0 0 180 76" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="12" y="20" width="52" height="36" rx="3" fill="#fbf9f4" stroke="#14211d" stroke-width="2"/>
            <path d="M20 38H25L29 28L34 48L39 33L43 38H56" stroke="#ef795e" stroke-width="2" stroke-linecap="round"/>
            <path d="M70 38H94M94 38L88 32M94 38L88 44" stroke="#14211d" stroke-width="2" stroke-linecap="round"/>
            <rect x="104" y="14" width="62" height="48" rx="4" fill="#d8f36a" stroke="#14211d" stroke-width="2"/>
            <rect x="114" y="22" width="42" height="10" fill="#fbf9f4" stroke="#14211d" stroke-width="1.5"/>
            <rect x="114" y="36" width="42" height="10" fill="#fbf9f4" stroke="#14211d" stroke-width="1.5"/>
            <text x="135" y="57" text-anchor="middle" font-size="7.5" font-family="monospace" fill="#14211d">ChromaDB</text>
          </svg>`,
        },
        {
          step: "04",
          role: "Outcome",
          title: "Context-aware Gemini 2.5 Flash answers",
          desc: "Gemini 2.5 Flash synthesizes retrieved cross-modal evidence into grounded answers at scale.",
          detail:
            "Queries retrieve the highest-relevance snippets across uploaded documents and media transcripts, allowing Gemini 2.5 Flash to answer accurately without hallucinating outside context.",
          tech: "Gemini 2.5 Flash · Grounded QA",
          metricLabel: "Generation Model",
          metricValue: "Gemini 2.5 Flash",
          svg: `<svg viewBox="0 0 180 76" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="14" y="14" width="152" height="48" rx="4" fill="#fbf9f4" stroke="#14211d" stroke-width="2"/>
            <rect x="24" y="23" width="60" height="12" rx="2" fill="#bedcf2" stroke="#14211d" stroke-width="1.5"/>
            <line x1="24" y1="44" x2="146" y2="44" stroke="#14211d" stroke-width="2"/>
            <line x1="24" y1="52" x2="118" y2="52" stroke="#66716b" stroke-width="2"/>
            <circle cx="146" cy="28" r="8" fill="#d8f36a" stroke="#14211d" stroke-width="1.5"/>
          </svg>`,
        },
      ],
    },
    {
      id: "text2sql",
      number: "03",
      category: "Developer tool",
      title: "Text-to-SQL Assistant",
      subtitle:
        "Natural language to SQL assistant with automatic schema detection, query validation, and live tabular results.",
      artwork: "assets/img/storyboards/text2sql-storyboard.svg",
      artworkAlt: "Text-to-SQL Assistant 4-panel visual storyboard",
      accent: "#f3cd72",
      github: "https://github.com/Surya-KF/Text2SQL",
      tags: ["Python", "Chainlit", "Gemini 2.5 Flash", "SQLite"],
      frames: [
        {
          step: "01",
          role: "Challenge",
          title: "SQL barriers block fast data answers",
          desc: "Exploring relational tables often requires memorizing table joins and syntax before getting simple insights.",
          detail:
            "Non-technical stakeholders and busy developers both slow down when ad-hoc questions require inspecting schemas and debugging manual SQL queries.",
          tech: "Problem Space · Relational Data Access",
          metricLabel: "Target Store",
          metricValue: "Relational SQLite schemas",
          svg: `<svg viewBox="0 0 180 76" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="16" y="16" width="58" height="44" rx="3" fill="#fbf9f4" stroke="#14211d" stroke-width="2"/>
            <line x1="16" y1="28" x2="74" y2="28" stroke="#14211d" stroke-width="2"/>
            <line x1="35" y1="28" x2="35" y2="60" stroke="#14211d" stroke-width="1.5"/>
            <line x1="55" y1="28" x2="55" y2="60" stroke="#14211d" stroke-width="1.5"/>
            <path d="M84 38H106M106 38L100 32M106 38L100 44" stroke="#14211d" stroke-width="2" stroke-linecap="round"/>
            <rect x="116" y="18" width="48" height="40" rx="4" fill="#f3cd72" stroke="#14211d" stroke-width="2"/>
            <text x="140" y="42" text-anchor="middle" font-size="11" font-family="monospace" fill="#14211d">SQL?</text>
          </svg>`,
        },
        {
          step: "02",
          role: "Prompt",
          title: "Plain-English query in Chainlit",
          desc: "Users ask questions conversationally inside a responsive Chainlit chat interface.",
          detail:
            "Instead of writing SELECT statements by hand, users describe what metric or slice they need in everyday language directly inside the Chainlit workspace.",
          tech: "Chainlit · Conversational UI",
          metricLabel: "Interface",
          metricValue: "Chainlit interactive chat",
          svg: `<svg viewBox="0 0 180 76" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="18" y="16" width="144" height="44" rx="6" fill="#fbf9f4" stroke="#14211d" stroke-width="2"/>
            <circle cx="38" cy="38" r="10" fill="#f3cd72" stroke="#14211d" stroke-width="2"/>
            <line x1="58" y1="33" x2="144" y2="33" stroke="#14211d" stroke-width="2.5" stroke-linecap="round"/>
            <line x1="58" y1="44" x2="118" y2="44" stroke="#66716b" stroke-width="2" stroke-linecap="round"/>
          </svg>`,
        },
        {
          step: "03",
          role: "Pipeline",
          title: "Schema detection & SQL validation",
          desc: "Python inspects SQLite table schemas, Gemini 2.5 Flash drafts SQL, and validation checks safety.",
          detail:
            "By grounding the LLM with live schema metadata before generation and validating the resulting SQL prior to execution, the assistant prevents invalid column or syntax errors.",
          tech: "Python · Schema Detection · Gemini 2.5 Flash",
          metricLabel: "Guardrail",
          metricValue: "Schema-aware SQL validation",
          svg: `<svg viewBox="0 0 180 76" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="12" y="16" width="46" height="44" rx="3" fill="#f3cd72" stroke="#14211d" stroke-width="2"/>
            <text x="35" y="41" text-anchor="middle" font-size="8" font-family="monospace" fill="#14211d">SCHEMA</text>
            <path d="M58 38H76" stroke="#14211d" stroke-width="2"/>
            <rect x="76" y="18" width="46" height="40" rx="3" fill="#14211d"/>
            <text x="99" y="41" text-anchor="middle" font-size="8" font-family="monospace" fill="#d8f36a">GEMINI</text>
            <path d="M122 38H138" stroke="#14211d" stroke-width="2"/>
            <circle cx="153" cy="38" r="14" fill="#d8f36a" stroke="#14211d" stroke-width="2"/>
            <path d="M147 38L151 42L160 33" stroke="#14211d" stroke-width="2" stroke-linecap="round"/>
          </svg>`,
        },
        {
          step: "04",
          role: "Outcome",
          title: "Real-time SQLite execution & results",
          desc: "Runs the verified query on SQLite and renders clean, real-time results directly in the chat.",
          detail:
            "Users see both the generated SQL for transparency and the live formatted rows returned from SQLite in seconds.",
          tech: "SQLite · Real-time Result Display",
          metricLabel: "Output",
          metricValue: "Verified SQL + live rows",
          svg: `<svg viewBox="0 0 180 76" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="16" y="12" width="148" height="52" rx="4" fill="#fbf9f4" stroke="#14211d" stroke-width="2"/>
            <rect x="16" y="12" width="148" height="14" fill="#14211d"/>
            <text x="26" y="22" font-size="7.5" font-family="monospace" fill="#d8f36a">SELECT * FROM ...</text>
            <line x1="26" y1="36" x2="152" y2="36" stroke="#14211d" stroke-width="1.5"/>
            <line x1="26" y1="46" x2="152" y2="46" stroke="#d8d9ce" stroke-width="1.5"/>
            <line x1="26" y1="56" x2="152" y2="56" stroke="#d8d9ce" stroke-width="1.5"/>
          </svg>`,
        },
      ],
    },
    {
      id: "expense-tracker",
      number: "04",
      category: "Agentic tooling",
      title: "Company Expense Tracker",
      subtitle:
        "FastMCP server powering AI-driven expense tracking, employee management, and Gemini-based financial analytics.",
      artwork: "assets/img/storyboards/expense-tracker-storyboard.svg",
      artworkAlt: "Company Expense Tracker 4-panel visual storyboard",
      accent: "#b9d6b0",
      github: "https://github.com/Surya-KF/Enterprise-Expense-Automation-System-using-MCP-NLP",
      tags: ["Python 3.11", "FastMCP", "Gemini 2.5 Flash", "SQLite"],
      frames: [
        {
          step: "01",
          role: "Challenge",
          title: "Manual expense logs & scattered records",
          desc: "Updating employee spend records and summarizing team expenses manually creates friction and reporting delays.",
          detail:
            "Traditional CRUD forms force managers to switch between spreadsheets and dashboards just to log entries or inspect department spending.",
          tech: "Problem Space · Enterprise Ops",
          metricLabel: "Workflow",
          metricValue: "Expense & employee ops",
          svg: `<svg viewBox="0 0 180 76" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="18" y="18" width="44" height="44" rx="2" fill="#fbf9f4" stroke="#14211d" stroke-width="2" transform="rotate(-6 18 18)"/>
            <rect x="64" y="14" width="48" height="48" rx="2" fill="#b9d6b0" stroke="#14211d" stroke-width="2" transform="rotate(4 64 14)"/>
            <rect x="118" y="18" width="44" height="42" rx="2" fill="#f3cd72" stroke="#14211d" stroke-width="2"/>
            <text x="140" y="43" text-anchor="middle" font-size="10" font-family="monospace" fill="#14211d">$$$</text>
          </svg>`,
        },
        {
          step: "02",
          role: "Intent",
          title: "Natural-language requests to AI client",
          desc: "Managers issue plain-language commands to log expenses, query balances, or manage employees.",
          detail:
            "Because capabilities are exposed over Model Context Protocol (MCP), any compatible AI client can translate conversational intent into structured operations.",
          tech: "NLP Command · MCP Client",
          metricLabel: "Interaction",
          metricValue: "Natural-language tool calls",
          svg: `<svg viewBox="0 0 180 76" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="16" y="18" width="96" height="40" rx="5" fill="#fbf9f4" stroke="#14211d" stroke-width="2"/>
            <line x1="28" y1="32" x2="96" y2="32" stroke="#14211d" stroke-width="2.5"/>
            <line x1="28" y1="44" x2="78" y2="44" stroke="#66716b" stroke-width="2"/>
            <path d="M116 38H136" stroke="#14211d" stroke-width="2"/>
            <rect x="136" y="20" width="28" height="36" rx="4" fill="#d8f36a" stroke="#14211d" stroke-width="2"/>
            <text x="150" y="41" text-anchor="middle" font-size="8" font-family="monospace" fill="#14211d">MCP</text>
          </svg>`,
        },
        {
          step: "03",
          role: "Architecture",
          title: "FastMCP tools backed by SQLite",
          desc: "Python 3.11 FastMCP server exposes modular tools that safely read and write SQLite records.",
          detail:
            "Structured FastMCP tool definitions enforce typed parameters for expense logging, employee updates, and SQLite persistence without brittle prompt parsing.",
          tech: "Python 3.11 · FastMCP · SQLite",
          metricLabel: "Protocol",
          metricValue: "FastMCP structured tools",
          svg: `<svg viewBox="0 0 180 76" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="14" y="22" width="46" height="32" rx="4" fill="#14211d"/>
            <text x="37" y="41" text-anchor="middle" font-size="7.5" font-family="monospace" fill="#d8f36a">FastMCP</text>
            <path d="M60 30L82 22M60 38H82M60 46L82 54" stroke="#14211d" stroke-width="1.8"/>
            <rect x="82" y="13" width="38" height="14" rx="2" fill="#b9d6b0" stroke="#14211d" stroke-width="1.5"/>
            <rect x="82" y="31" width="38" height="14" rx="2" fill="#b9d6b0" stroke="#14211d" stroke-width="1.5"/>
            <rect x="82" y="49" width="38" height="14" rx="2" fill="#b9d6b0" stroke="#14211d" stroke-width="1.5"/>
            <path d="M120 38H136" stroke="#14211d" stroke-width="2"/>
            <ellipse cx="152" cy="24" rx="14" ry="5" fill="#d8f36a" stroke="#14211d" stroke-width="1.8"/>
            <path d="M138 24V50C138 53 144 55 152 55C160 55 166 53 166 50V24" fill="#fbf9f4" stroke="#14211d" stroke-width="1.8"/>
          </svg>`,
        },
        {
          step: "04",
          role: "Outcome",
          title: "Gemini-powered spend analytics",
          desc: "Gemini 2.5 Flash turns stored expense logs into instant summaries, breakdowns, and actionable insights.",
          detail:
            "Combines deterministic SQLite state changes with Gemini 2.5 Flash analytical reasoning for accurate monthly rollups and employee expense tracking.",
          tech: "Gemini 2.5 Flash · Automated Analytics",
          metricLabel: "Intelligence",
          metricValue: "Gemini 2.5 Flash insights",
          svg: `<svg viewBox="0 0 180 76" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="16" y="14" width="148" height="48" rx="4" fill="#fbf9f4" stroke="#14211d" stroke-width="2"/>
            <rect x="30" y="36" width="14" height="18" fill="#b9d6b0" stroke="#14211d" stroke-width="1.5"/>
            <rect x="52" y="26" width="14" height="28" fill="#d8f36a" stroke="#14211d" stroke-width="1.5"/>
            <rect x="74" y="31" width="14" height="23" fill="#ef795e" stroke="#14211d" stroke-width="1.5"/>
            <line x1="102" y1="28" x2="148" y2="28" stroke="#14211d" stroke-width="2"/>
            <line x1="102" y1="39" x2="140" y2="39" stroke="#66716b" stroke-width="2"/>
            <line x1="102" y1="50" x2="132" y2="50" stroke="#66716b" stroke-width="2"/>
          </svg>`,
        },
      ],
    },
    {
      id: "medisaga",
      number: "05",
      category: "Healthcare AI",
      title: "MediSaga",
      subtitle:
        "Medical QA chatbot built with RAPTOR hierarchical indexing, Milvus vector search, and quantized Llama2 for CPU-efficient retrieval.",
      artwork: "assets/img/storyboards/medisaga-storyboard.svg",
      artworkAlt: "MediSaga 4-panel visual storyboard",
      accent: "#d4c6e7",
      github: "https://github.com/Surya-KF/MediSaga-RAG-Chatbot-Application",
      tags: ["RAPTOR", "Milvus", "Quantized Llama2", "Streamlit"],
      frames: [
        {
          step: "01",
          role: "Challenge",
          title: "Dense clinical docs without GPU overhead",
          desc: "Medical references span long documents where flat chunking loses high-level context and heavy LLMs demand GPUs.",
          detail:
            "Built during the Ei Systems AI internship, MediSaga needed accurate multi-level medical retrieval while running efficiently on CPU hardware.",
          tech: "Problem Space · Healthcare Retrieval",
          metricLabel: "Constraint",
          metricValue: "CPU-efficient medical QA",
          svg: `<svg viewBox="0 0 180 76" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="18" y="16" width="44" height="44" rx="4" fill="#d4c6e7" stroke="#14211d" stroke-width="2"/>
            <path d="M40 28V48M30 38H50" stroke="#14211d" stroke-width="3" stroke-linecap="round"/>
            <path d="M72 38H96M96 38L90 32M96 38L90 44" stroke="#14211d" stroke-width="2" stroke-linecap="round"/>
            <rect x="106" y="18" width="54" height="40" rx="4" fill="#fbf9f4" stroke="#14211d" stroke-width="2"/>
            <text x="133" y="41" text-anchor="middle" font-size="9" font-family="monospace" fill="#14211d">CPU OK</text>
          </svg>`,
        },
        {
          step: "02",
          role: "Query",
          title: "Streamlit medical QA interface",
          desc: "Users submit clinical or medical knowledge queries through an accessible Streamlit web app.",
          detail:
            "A focused Streamlit UI keeps interaction simple so users can ask targeted or broad thematic questions over the indexed medical corpus.",
          tech: "Streamlit · Question Input",
          metricLabel: "Frontend",
          metricValue: "Streamlit web application",
          svg: `<svg viewBox="0 0 180 76" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="20" y="14" width="140" height="48" rx="4" fill="#fbf9f4" stroke="#14211d" stroke-width="2"/>
            <rect x="30" y="24" width="120" height="16" rx="2" fill="#d4c6e7" stroke="#14211d" stroke-width="1.5"/>
            <line x1="38" y1="32" x2="108" y2="32" stroke="#14211d" stroke-width="2"/>
            <rect x="30" y="46" width="52" height="9" rx="2" fill="#14211d"/>
          </svg>`,
        },
        {
          step: "03",
          role: "Retrieval",
          title: "RAPTOR tree indexing & Milvus search",
          desc: "RAPTOR clusters and summarizes chunks hierarchically inside Milvus for both broad and granular recall.",
          detail:
            "Recursive Abstractive Processing for Tree-Organized Retrieval (RAPTOR) builds summary layers stored in Milvus so retrieval matches high-level themes and exact facts alike.",
          tech: "RAPTOR Indexing · Milvus Vector DB",
          metricLabel: "Indexing",
          metricValue: "Hierarchical RAPTOR + Milvus",
          svg: `<svg viewBox="0 0 180 76" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="90" cy="18" r="8" fill="#ef795e" stroke="#14211d" stroke-width="2"/>
            <path d="M84 24L54 38M96 24L126 38" stroke="#14211d" stroke-width="1.8"/>
            <circle cx="52" cy="40" r="7" fill="#d4c6e7" stroke="#14211d" stroke-width="2"/>
            <circle cx="128" cy="40" r="7" fill="#d4c6e7" stroke="#14211d" stroke-width="2"/>
            <path d="M48 47L32 58M56 47L68 58M124 47L112 58M132 47L148 58" stroke="#14211d" stroke-width="1.5"/>
            <rect x="24" y="57" width="16" height="10" fill="#d8f36a" stroke="#14211d" stroke-width="1.5"/>
            <rect x="60" y="57" width="16" height="10" fill="#d8f36a" stroke="#14211d" stroke-width="1.5"/>
            <rect x="104" y="57" width="16" height="10" fill="#d8f36a" stroke="#14211d" stroke-width="1.5"/>
            <rect x="140" y="57" width="16" height="10" fill="#d8f36a" stroke="#14211d" stroke-width="1.5"/>
          </svg>`,
        },
        {
          step: "04",
          role: "Outcome",
          title: "Quantized Llama2 grounded response",
          desc: "Quantized Llama2 generates grounded medical answers directly on CPU from retrieved Milvus context.",
          detail:
            "Model quantization slashes memory footprint and enables local CPU inference while keeping outputs anchored in the retrieved medical passages.",
          tech: "Quantized Llama2 · Grounded Medical QA",
          metricLabel: "Inference",
          metricValue: "Quantized Llama2 on CPU",
          svg: `<svg viewBox="0 0 180 76" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="16" y="14" width="148" height="48" rx="4" fill="#fbf9f4" stroke="#14211d" stroke-width="2"/>
            <rect x="26" y="23" width="54" height="13" rx="2" fill="#d8f36a" stroke="#14211d" stroke-width="1.5"/>
            <text x="53" y="32" text-anchor="middle" font-size="7.5" font-family="monospace" fill="#14211d">GROUNDED</text>
            <line x1="26" y1="44" x2="148" y2="44" stroke="#14211d" stroke-width="2"/>
            <line x1="26" y1="53" x2="122" y2="53" stroke="#66716b" stroke-width="2"/>
          </svg>`,
        },
      ],
    },
  ];

  const projectCards = Array.from(document.querySelectorAll(".project-grid .project-card"));
  if (!projectCards.length) return;

  let activeProjectIndex = 0;
  let activeFrameIndex = 0;
  let lastTriggerEl = null;

  const modal = document.createElement("div");
  modal.className = "storyboard-modal";
  modal.id = "storyboard-modal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-labelledby", "storyboard-title");
  modal.innerHTML = `
    <div class="storyboard-modal__backdrop" data-close-storyboard></div>
    <div class="storyboard-modal__dialog">
      <div class="storyboard-modal__header">
        <div>
          <p class="storyboard-modal__eyebrow" id="storyboard-eyebrow"></p>
          <h2 class="storyboard-modal__title" id="storyboard-title"></h2>
          <p class="storyboard-modal__subtitle" id="storyboard-subtitle"></p>
        </div>
        <button class="storyboard-modal__close" type="button" aria-label="Close storyboard" data-close-storyboard>
          <i class="ri-close-line"></i>
        </button>
      </div>
      <div class="storyboard-tabs" id="storyboard-tabs" role="tablist" aria-label="Select project storyboard"></div>
      <div class="storyboard-modal__body">
        <div class="storyboard-artwork" id="storyboard-artwork">
          <div class="storyboard-artwork__bar">
            <span class="storyboard-artwork__badge">
              <span class="storyboard-artwork__dot" id="storyboard-accent-dot"></span>
              Visual Storyboard · 4-Panel Overview
            </span>
            <button class="storyboard-artwork__zoom" type="button" id="storyboard-zoom-btn">
              <i class="ri-fullscreen-line"></i> Expand view
            </button>
          </div>
          <div class="storyboard-artwork__frame">
            <img class="storyboard-artwork__img" id="storyboard-artwork-img" alt="">
          </div>
        </div>
        <div class="storyboard-controls">
          <div class="storyboard-controls__heading">
            <strong>Interactive Step-by-Step Storyboard</strong>
            <span id="storyboard-step-counter">Panel 01 of 04</span>
          </div>
          <div class="storyboard-controls__nav">
            <button class="storyboard-step-btn" type="button" id="storyboard-prev-frame">
              <i class="ri-arrow-left-line"></i> Prev panel
            </button>
            <button class="storyboard-step-btn" type="button" id="storyboard-next-frame">
              Next panel <i class="ri-arrow-right-line"></i>
            </button>
          </div>
        </div>
        <div class="storyboard-frames" id="storyboard-frames"></div>
        <div class="storyboard-spotlight" id="storyboard-spotlight">
          <div>
            <p class="storyboard-spotlight__label" id="storyboard-spotlight-label"></p>
            <p class="storyboard-spotlight__text" id="storyboard-spotlight-text"></p>
          </div>
          <div class="storyboard-spotlight__meta">
            <div class="storyboard-spotlight__metric">
              <strong id="storyboard-metric-label"></strong>
              <span id="storyboard-metric-value"></span>
            </div>
            <div class="storyboard-spotlight__metric">
              <strong>Panel Stack</strong>
              <span id="storyboard-panel-tech"></span>
            </div>
          </div>
        </div>
      </div>
      <div class="storyboard-modal__footer">
        <div class="storyboard-modal__tags" id="storyboard-tags"></div>
        <div class="storyboard-modal__actions" id="storyboard-actions"></div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  const eyebrowEl = modal.querySelector("#storyboard-eyebrow");
  const titleEl = modal.querySelector("#storyboard-title");
  const subtitleEl = modal.querySelector("#storyboard-subtitle");
  const tabsEl = modal.querySelector("#storyboard-tabs");
  const artworkWrapEl = modal.querySelector("#storyboard-artwork");
  const artworkImgEl = modal.querySelector("#storyboard-artwork-img");
  const accentDotEl = modal.querySelector("#storyboard-accent-dot");
  const zoomBtnEl = modal.querySelector("#storyboard-zoom-btn");
  const stepCounterEl = modal.querySelector("#storyboard-step-counter");
  const prevFrameBtn = modal.querySelector("#storyboard-prev-frame");
  const nextFrameBtn = modal.querySelector("#storyboard-next-frame");
  const framesEl = modal.querySelector("#storyboard-frames");
  const spotlightLabelEl = modal.querySelector("#storyboard-spotlight-label");
  const spotlightTextEl = modal.querySelector("#storyboard-spotlight-text");
  const metricLabelEl = modal.querySelector("#storyboard-metric-label");
  const metricValueEl = modal.querySelector("#storyboard-metric-value");
  const panelTechEl = modal.querySelector("#storyboard-panel-tech");
  const tagsEl = modal.querySelector("#storyboard-tags");
  const actionsEl = modal.querySelector("#storyboard-actions");
  const closeBtnEl = modal.querySelector(".storyboard-modal__close");

  artworkImgEl.addEventListener("error", () => {
    artworkWrapEl.style.display = "none";
  });
  artworkImgEl.addEventListener("load", () => {
    artworkWrapEl.style.display = "";
  });

  zoomBtnEl.addEventListener("click", () => {
    const expanded = artworkWrapEl.classList.toggle("is-expanded");
    zoomBtnEl.innerHTML = expanded
      ? '<i class="ri-fullscreen-exit-line"></i> Compact view'
      : '<i class="ri-fullscreen-line"></i> Expand view';
  });

  function renderSpotlight() {
    const project = STORYBOARDS[activeProjectIndex];
    const frame = project.frames[activeFrameIndex];

    stepCounterEl.textContent = `Panel ${frame.step} of 0${project.frames.length}`;
    prevFrameBtn.disabled = activeFrameIndex === 0;
    nextFrameBtn.disabled = activeFrameIndex === project.frames.length - 1;

    Array.from(framesEl.children).forEach((card, idx) => {
      card.classList.toggle("is-active", idx === activeFrameIndex);
      card.setAttribute("aria-pressed", String(idx === activeFrameIndex));
    });

    spotlightLabelEl.textContent = `Panel ${frame.step} · ${frame.role} — ${frame.title}`;
    spotlightTextEl.textContent = frame.detail;
    metricLabelEl.textContent = frame.metricLabel;
    metricValueEl.textContent = frame.metricValue;
    panelTechEl.textContent = frame.tech;
  }

  function renderProject() {
    const project = STORYBOARDS[activeProjectIndex];
    eyebrowEl.textContent = `${project.number} / ${project.category}`;
    titleEl.textContent = project.title;
    subtitleEl.textContent = project.subtitle;
    accentDotEl.style.background = project.accent;

    artworkWrapEl.classList.remove("is-expanded");
    zoomBtnEl.innerHTML = '<i class="ri-fullscreen-line"></i> Expand view';
    artworkWrapEl.style.display = "";
    artworkImgEl.src = project.artwork;
    artworkImgEl.alt = project.artworkAlt;

    tabsEl.innerHTML = STORYBOARDS.map(
      (item, idx) => `
        <button
          class="storyboard-tabs__btn ${idx === activeProjectIndex ? "is-active" : ""}"
          type="button"
          role="tab"
          aria-selected="${idx === activeProjectIndex}"
          data-project-index="${idx}"
        >
          <span>${item.number}</span> ${item.title}
        </button>
      `
    ).join("");

    framesEl.innerHTML = project.frames
      .map(
        (frame, idx) => `
          <button
            class="storyboard-frame ${idx === activeFrameIndex ? "is-active" : ""}"
            type="button"
            aria-pressed="${idx === activeFrameIndex}"
            data-frame-index="${idx}"
          >
            <div class="storyboard-frame__top">
              <span class="storyboard-frame__step">${frame.step}</span>
              <span class="storyboard-frame__role">${frame.role}</span>
            </div>
            <div class="storyboard-frame__visual">${frame.svg}</div>
            <h3 class="storyboard-frame__title">${frame.title}</h3>
            <p class="storyboard-frame__desc">${frame.desc}</p>
            <span class="storyboard-frame__tech">${frame.tech}</span>
          </button>
        `
      )
      .join("");

    tagsEl.innerHTML = project.tags.map((tag) => `<span>${tag}</span>`).join("");

    const actionLinks = [
      `<a class="inline-link" href="${project.github}" target="_blank" rel="noopener noreferrer">View on GitHub <i class="ri-arrow-right-up-line"></i></a>`,
    ];
    if (project.live) {
      actionLinks.push(
        `<a class="inline-link" href="${project.live}" target="_blank" rel="noopener noreferrer">Live demo <i class="ri-external-link-line"></i></a>`
      );
    }
    actionsEl.innerHTML = actionLinks.join("");

    renderSpotlight();
  }

  function openStoryboard(index, triggerEl) {
    activeProjectIndex = index;
    activeFrameIndex = 0;
    lastTriggerEl = triggerEl || null;
    renderProject();
    modal.classList.add("is-open");
    document.body.classList.add("storyboard-lock");
    modal.querySelector(".storyboard-modal__body").scrollTop = 0;
    closeBtnEl.focus();
  }

  function closeStoryboard() {
    modal.classList.remove("is-open");
    document.body.classList.remove("storyboard-lock");
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
  }

  tabsEl.addEventListener("click", (event) => {
    const tab = event.target.closest("[data-project-index]");
    if (!tab) return;
    activeProjectIndex = Number(tab.dataset.projectIndex);
    activeFrameIndex = 0;
    renderProject();
  });

  framesEl.addEventListener("click", (event) => {
    const frameBtn = event.target.closest("[data-frame-index]");
    if (!frameBtn) return;
    activeFrameIndex = Number(frameBtn.dataset.frameIndex);
    renderSpotlight();
  });

  prevFrameBtn.addEventListener("click", () => {
    if (activeFrameIndex > 0) {
      activeFrameIndex -= 1;
      renderSpotlight();
    }
  });

  nextFrameBtn.addEventListener("click", () => {
    const total = STORYBOARDS[activeProjectIndex].frames.length;
    if (activeFrameIndex < total - 1) {
      activeFrameIndex += 1;
      renderSpotlight();
    }
  });

  modal.addEventListener("click", (event) => {
    if (event.target.hasAttribute("data-close-storyboard") || event.target.closest("[data-close-storyboard]")) {
      closeStoryboard();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (!modal.classList.contains("is-open")) return;
    if (event.key === "Escape") {
      closeStoryboard();
    } else if (event.key === "ArrowLeft" && activeFrameIndex > 0) {
      activeFrameIndex -= 1;
      renderSpotlight();
    } else if (
      event.key === "ArrowRight" &&
      activeFrameIndex < STORYBOARDS[activeProjectIndex].frames.length - 1
    ) {
      activeFrameIndex += 1;
      renderSpotlight();
    }
  });

  projectCards.forEach((card, index) => {
    if (!STORYBOARDS[index]) return;
    const content = card.querySelector(".project-card__content");
    if (!content) return;

    let linksWrap = content.querySelector(".project-card__links");
    if (!linksWrap) {
      const existingLink = content.querySelector(".inline-link");
      linksWrap = document.createElement("div");
      linksWrap.className = "project-card__links";
      if (existingLink) {
        existingLink.parentNode.insertBefore(linksWrap, existingLink);
        linksWrap.appendChild(existingLink);
      } else {
        content.appendChild(linksWrap);
      }
    }

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "storyboard-trigger";
    trigger.setAttribute("aria-haspopup", "dialog");
    trigger.innerHTML = '<i class="ri-layout-grid-line"></i> View storyboard';
    trigger.addEventListener("click", () => openStoryboard(index, trigger));
    linksWrap.appendChild(trigger);
  });
})();
