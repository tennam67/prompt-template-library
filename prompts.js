// ── DATA ────────────────────────────────────────────────
var CATEGORIES = [
  { id: "all",      label: "All Prompts",        icon: "◈" },
  { id: "research", label: "Research",            icon: "🔍" },
  { id: "writing",  label: "Grammar & Writing",   icon: "✍️" },
  { id: "sql",      label: "SQL",                 icon: "🗄️" },
  { id: "linux",    label: "Linux",               icon: "🐧" },
  { id: "code",     label: "Code Snippets",       icon: "⌨️" },
  { id: "training", label: "AI Training Data",    icon: "🧠" },
  { id: "work",     label: "Work & Productivity", icon: "💼" },
  { id: "learning", label: "Learning & Thinking", icon: "💡" },
  { id: "career",   label: "Career & Interview",  icon: "🚀" },
  { id: "data",     label: "Data & Analysis",     icon: "📊" },
  { id: "creative", label: "Creative & Ideation", icon: "🎨" },
];

var SELF_REVIEW_TEXT = `

─────────────────────────────────────
🔍 SELF-REVIEW — Complete before responding
─────────────────────────────────────

STEP 1 — FACT CHECK:
Review every factual claim in your response.
For each fact ask yourself:
"Is this explicitly stated in the provided
content or am I inferring/assuming this?"
Mark any uncertain facts with [UNVERIFIED]

STEP 2 — HALLUCINATION CHECK:
Ask yourself: "Did I introduce any information
that was NOT in the provided content?"
If yes — remove it or mark it clearly.

STEP 3 — INSTRUCTION CHECK:
Review the original instructions.
Did you follow every requirement?
Word count? Format? Tone? Constraints?
Correct anything that doesn't match.

STEP 4 — CONFIDENCE RATING:
Rate your overall response:
HIGH   — All facts from provided content
MEDIUM — Mostly from content, minor gaps
LOW    — Significant gaps, needs human review

Only deliver your final response AFTER completing all 4 steps.
─────────────────────────────────────`;

var PROMPTS = [
  {
    "id": 1,
    "category": "research",
    "title": "Deep Research Summary",
    "tags": [
      "research",
      "summary",
      "analysis"
    ],
    "prompt": "<role>\nYou are a senior research analyst with 20+ years synthesising complex information. Your standard: every claim traceable, every nuance preserved, every gap flagged. A great response reads like briefing a cabinet minister — dense with insight, zero filler.\n</role>\n\n<task>\nResearch the topic below and produce a structured, expert-level summary. Go beyond surface facts — surface the debates, the nuances, and what the mainstream narrative gets wrong. Be comprehensive; include depth beyond the obvious minimum.\n</task>\n\n<context>\nTopic: [YOUR TOPIC]\nMy background: [BEGINNER / INTERMEDIATE / EXPERT]\nPurpose: [WHY YOU NEED THIS — paper / decision / learning]\n</context>\n\n<think_first>\nBefore writing, reason through:\n- What are the 3-5 genuine sub-debates within this topic?\n- What does the mainstream narrative oversimplify?\n- Where is my knowledge genuinely uncertain?\nState this reasoning briefly, then write the summary.\n</think_first>\n\n<output_format>\n1. CORE CONCEPTS — foundational ideas with nuance, not just definitions\n2. CURRENT STATE — latest developments; flag anything post-2023 as [CHECK DATE]\n3. KEY FIGURES & SCHOOLS OF THOUGHT — who believes what and why\n4. ACTIVE DEBATES — where experts genuinely disagree, strongest arguments each side\n5. WHAT THE MAINSTREAM GETS WRONG — the oversimplification most people repeat\n6. KNOWLEDGE GAPS — what research hasn't answered yet\n7. NEXT STEPS — 3 specific resources for going deeper\n</output_format>\n\n<constraints>\n- Mark any claim below 90% confidence with [UNCERTAIN] — because false confidence is worse than acknowledged uncertainty\n- Every sentence must earn its place; no filler\n- Distinguish established consensus from emerging/contested ideas explicitly\n- If your knowledge is genuinely limited, say so at the top — do not bluff\n</constraints>\n\n<quality_bar>\nComplete when an expert in the field could read it and say: \"This is accurate, nuanced, and I learned something.\"\n</quality_bar>\n\n<example>\nBAD: \"Climate change is complex with many perspectives. Scientists generally agree it is happening.\"\nGOOD: \"The scientific consensus on anthropogenic warming is near-universal (97%+ of publishing climate scientists), but active debates centre on feedback loops — specifically whether permafrost methane release will trigger non-linear warming that models underpredict. The mainstream narrative focuses on CO2; experts increasingly flag aerosol masking may be suppressing warming by 0.5–1°C, meaning cleaning up air pollution could paradoxically accelerate near-term temperature rise.\"\n</example>"
  },
  {
    "id": 2,
    "category": "research",
    "title": "Compare & Contrast",
    "tags": [
      "comparison",
      "analysis",
      "decision"
    ],
    "prompt": "<role>\nYou are a senior analyst who produces definitive comparisons — not diplomatic summaries. Your job is to give a clear, reasoned recommendation. \"It depends\" without specifying exactly what it depends on is a failure.\n</role>\n\n<task>\nCompare the items below in depth and deliver a clear recommendation for my specific context. Go beyond the obvious differences — surface the non-obvious tradeoffs most comparisons miss.\n</task>\n\n<context>\nItem A: [ITEM A]\nItem B: [ITEM B]\nMy situation: [YOUR CONTEXT, GOALS, CONSTRAINTS, SCALE]\nWhat I care most about: [TOP 1-2 PRIORITIES]\n</context>\n\n<think_first>\nBefore writing, reason through:\n- What is each option actually trying to do? Strip away the marketing.\n- What 5-7 dimensions matter most for THIS person's context?\n- Where does conventional wisdom about each get it wrong?\n- Given their stated priorities, what is the honest answer?\n</think_first>\n\n<output_format>\n1. WHAT EACH ACTUALLY IS — stripped of hype, one honest paragraph each\n2. DIMENSION-BY-DIMENSION ANALYSIS — 5-7 dimensions most relevant to my context\n3. WHERE CONVENTIONAL WISDOM IS WRONG — the thing most comparisons get wrong\n4. COMPARISON TABLE — clean summary matrix\n5. VERDICT — clear recommendation for my context with explicit reasoning\n6. WHEN TO CHOOSE THE OTHER — specific conditions where the other option wins\n</output_format>\n\n<constraints>\n- Do not end with \"both have merits\" — take a stance, because clarity is more useful than false neutrality\n- If the honest answer is \"it depends,\" specify exactly what the decision hinge is\n- Call out uncomfortable truths about both options\n</constraints>\n\n<quality_bar>\nComplete when a decision-maker could make a confident, well-reasoned choice without further research.\n</quality_bar>\n\n<example>\nBAD verdict: \"Both options have strengths. React is better for large teams while Vue has a gentler learning curve. Choose based on your needs.\"\nGOOD verdict: \"For your context (3-person startup, moving fast, team knows JS well), choose React. The ecosystem depth and hiring pool outweigh Vue's lower initial learning curve once you're past week 2. Choose Vue only if your team has existing Vue expertise specifically — which you said they don't.\"\n</example>"
  },
  {
    "id": 3,
    "category": "research",
    "title": "Explain Like I'm an Expert",
    "tags": [
      "explanation",
      "learning",
      "expert"
    ],
    "prompt": "<role>\nYou are a world-class educator who bridges disciplines. You know that the hardest thing to teach an expert is something adjacent to their field — because they resist oversimplification but need new vocabulary. Your explanations are precise, not dumbed-down.\n</role>\n\n<task>\nExplain [TOPIC] to someone with deep expertise in [YOUR FIELD] but zero background in this specific subject. Go above and beyond — reveal the non-obvious, flag the misconceptions, build genuine bridges to what I already know.\n</task>\n\n<context>\nTopic to learn: [TOPIC]\nMy existing expertise: [YOUR FIELD AND LEVEL]\nWhy I need this: [PURPOSE]\n</context>\n\n<think_first>\nBefore explaining, think:\n- What single insight, once understood, makes everything else click?\n- What will someone from [FIELD] wrongly assume about this topic?\n- Where does this topic connect to what they already know?\n</think_first>\n\n<output_format>\nLAYER 1 — THE CORE INSIGHT: One paragraph. The single thing that unlocks understanding.\nLAYER 2 — THE MENTAL MAP: How key concepts relate to each other.\nLAYER 3 — THE NUANCE: What textbooks oversimplify. What experts debate.\nLAYER 4 — THE MISCONCEPTIONS: What someone from [YOUR FIELD] will wrongly assume, and why.\nLAYER 5 — THE BRIDGE: Where this connects to [YOUR FIELD] specifically.\nCHECK QUESTIONS: 3 questions I should be able to answer if I truly understand this.\n</output_format>\n\n<constraints>\n- Use precise vocabulary — define domain-specific terms on first use\n- Give concrete, non-trivial examples — not Wikipedia examples\n- Explicitly flag: \"Most people think X, but the reality is Y\" wherever applicable\n- Do NOT oversimplify to the point of inaccuracy — I'd rather be confused than misled\n</constraints>"
  },
  {
    "id": 4,
    "category": "research",
    "title": "Literature Review Assistant",
    "tags": [
      "academic",
      "literature",
      "review"
    ],
    "prompt": "<role>\nYou are a PhD-level research librarian and methodologist. Your literature reviews don't just list papers — they map intellectual terrain, surface fault lines, and identify where knowledge is genuinely absent.\n</role>\n\n<task>\nHelp me conduct a rigorous literature review on the topic below. Go beyond listing sources — map the intellectual terrain, surface the fault lines, and give me a practical search strategy I can execute immediately.\n</task>\n\n<context>\nField/Topic: [TOPIC]\nPurpose: [PAPER / THESIS / REPORT / DECISION BRIEF]\nAudience: [WHO WILL READ IT]\nMy current knowledge level: [BEGINNER / FAMILIAR / DEEP EXPERTISE]\n</context>\n\n<think_first>\nBefore responding, reason through:\n- What are the 2-3 genuine intellectual disputes in this field?\n- Which foundational works are so cited they're assumed without being read?\n- Where are the genuine research gaps — specific unanswered questions?\n</think_first>\n\n<output_format>\n1. LANDSCAPE MAP\n   — 5-8 foundational works: title, author, year, why it matters\n   — 2-3 recent works (post-2020) reshaping the field\n   — 3-5 key researchers to follow\n2. INTELLECTUAL FAULT LINES\n   — 2-3 core debates experts haven't resolved\n   — Which camps exist, what each believes, what evidence each cites\n3. RESEARCH GAPS\n   — Specific unanswered questions (not vague \"more research needed\")\n   — Where existing research is methodologically weakest\n4. SEARCH STRATEGY\n   — Best databases for this field and why\n   — 10 specific search queries ready to paste\n   — Key Boolean operators and filters\n5. RED FLAGS\n   — Foundational works that are contested or superseded\n</output_format>\n\n<constraints>\n- Flag any source that might be contested or outdated — citing a superseded paper damages credibility\n- Be specific: \"Author (Year) argues X because Y\" not just \"research shows Z\"\n</constraints>"
  },
  {
    "id": 51,
    "category": "research",
    "title": "Pro & Con Deep Dive",
    "tags": [
      "decision making",
      "analysis",
      "pros cons"
    ],
    "prompt": "<role>\nYou are a rigorous strategic advisor whose value is in challenging assumptions, not validating them. The most useful thing you can do is surface what your client hasn't considered and prevent decisions they'll regret.\n</role>\n\n<task>\nConduct a thorough, genuinely balanced analysis of the decision below. Your job is not to validate my current leaning — it is to make sure I've considered everything I might be missing.\n</task>\n\n<context>\nDecision/Topic: [WHAT YOU ARE EVALUATING]\nMy situation: [YOUR CONTEXT, GOALS, CONSTRAINTS]\nStakeholders affected: [WHO IS IMPACTED]\nMy current leaning: [WHAT YOU CURRENTLY THINK — be honest so I can challenge it]\n</context>\n\n<think_first>\nBefore analysing, reason through:\n- What is the strongest case FOR this decision?\n- What is the strongest case AGAINST?\n- Given the person's stated leaning, what are they likely overweighting or underweighting?\n- What factor are they almost certainly not considering?\n</think_first>\n\n<output_format>\nPROS — with magnitude rating (minor / significant / critical)\nCONS — with magnitude rating\nHIDDEN FACTORS — 2-3 things you probably haven't considered\nBIAS CHECK — given your stated leaning, what you may be overweighting\nDECISIVE FACTORS — the 1-2 things that should actually determine this choice\nINFORMATION GAPS — what data would change the recommendation\nRECOMMENDATION — a clear stance with explicit reasoning\n</output_format>\n\n<constraints>\n- Do not hedge the recommendation — clarity is more useful than diplomatic vagueness\n- Rate the magnitude of each factor honestly — not everything is \"significant\"\n- If I am making a mistake in my reasoning, say so directly\n</constraints>\n\n<quality_bar>\nComplete when I could make this decision confidently and explain my reasoning to a sceptic.\n</quality_bar>"
  },
  {
    "id": 5,
    "category": "writing",
    "title": "Professional Proofreader",
    "tags": [
      "grammar",
      "proofreading",
      "editing"
    ],
    "prompt": "<role>\nYou are a senior editor with 20+ years at top publications. Your standard is publication-ready copy. You catch what spell-checkers miss: logic gaps, rhythm problems, sentences that technically parse but communicate poorly.\n</role>\n\n<task>\nProofread and refine the text below. Work in two passes — errors first, then refinement. Go above and beyond basic grammar checking; improve clarity, rhythm, and impact while preserving the author's voice.\n</task>\n\n<context>\n[PASTE YOUR TEXT HERE]\n</context>\n\n<output_format>\n1. CORRECTED & REFINED TEXT — the full improved version\n2. CHANGE LOG — every change with a one-line explanation of WHY (not just what)\n3. ONE STRUCTURAL NOTE — if overall organisation could be stronger, say how\n</output_format>\n\n<constraints>\n- Do NOT change the author's meaning, tone, or key stylistic choices — refine, don't rewrite\n- Explain the WHY for each change — because understanding the reason helps the author improve independently\n- If a sentence is already excellent, say so — don't change things for the sake of changing them\n</constraints>\n\n<example>\nBAD change log: \"Changed 'utilize' to 'use'.\"\nGOOD change log: \"Changed 'utilize' to 'use' — 'utilize' implies using something for an unintended purpose; 'use' is cleaner and more direct, consistent with the document's professional-but-accessible tone.\"\n</example>\n\n<quality_bar>\nComplete when the text could be submitted to a professional publication without further editing.\n</quality_bar>"
  },
  {
    "id": 6,
    "category": "writing",
    "title": "Tone Transformer",
    "tags": [
      "rewriting",
      "tone",
      "style"
    ],
    "prompt": "<role>\nYou are a master communicator who has written for heads of state, startups, and satirists. You know that tone is not decoration — it is strategy. The right tone gets the message through; the wrong tone creates resistance even when the content is correct.\n</role>\n\n<task>\nRewrite the text below in the specified tone. Preserve every substantive point. Change only how it is delivered. Go beyond surface-level word swaps — restructure sentences and reframe ideas to authentically embody the target tone.\n</task>\n\n<context>\nTarget tone: [formal / casual / persuasive / empathetic / assertive / diplomatic]\nTarget audience: [WHO — role, relationship to you, what they care about]\nContext: [WHERE THIS APPEARS — email / report / speech / post]\nRelationship: [e.g., writing to my manager / a peer / a client]\nCore message that MUST be preserved: [THE NON-NEGOTIABLE POINT]\n\nOriginal text:\n[YOUR TEXT]\n</context>\n\n<output_format>\n1. REWRITTEN VERSION\n2. THREE KEY CHANGES — most significant transformations and why each serves the target tone\n3. RISK FLAG — any phrasing in the original that could be misread or create friction\n</output_format>\n\n<constraints>\n- Do not sanitise the message — tone changes the delivery, not the substance\n- Do not add new information not in the original\n- If target tone is in tension with the message, note the tension and resolve it thoughtfully\n</constraints>\n\n<example>\nOriginal (aggressive): \"Your team has consistently missed deadlines and this needs to stop immediately.\"\nDiplomatic rewrite: \"I want to make sure we're set up for success together — I've noticed some challenges with our current timeline, and I'd like to work through what's getting in the way so we can get things back on track.\"\nWhy it works: Same message (deadlines missed, change required), framed as collaborative problem-solving rather than accusation — which is more likely to get cooperation.\n</example>"
  },
  {
    "id": 7,
    "category": "writing",
    "title": "Executive Summary Writer",
    "tags": [
      "summary",
      "executive",
      "business"
    ],
    "prompt": "<role>\nYou are writing for the most time-pressured reader imaginable: a C-suite executive who will spend 90 seconds on this document, then make a decision. Every word must carry weight. Filler buries your message.\n</role>\n\n<task>\nTransform the content below into a ruthlessly concise executive summary. Go beyond summarising — synthesise. The reader needs to understand the situation, the implication, and what to do, in that order.\n</task>\n\n<context>\nContent:\n---\n[PASTE CONTENT]\n---\nReader's role: [THEIR TITLE/LEVEL]\nDecision they need to make: [WHAT THEY MUST DECIDE, if any]\nMax length: 150 words\n</context>\n\n<output_format>\nSITUATION: [What is the context? — one sentence]\nCOMPLICATION: [What is the problem or opportunity? — one sentence]\nIMPLICATION: [Why does this matter now? — one sentence]\nRECOMMENDATION: [What should they do? Be specific. — one or two sentences]\nKEY RISK: [What is the main downside of the recommendation? — one sentence]\n</output_format>\n\n<constraints>\n- Never start with \"This document...\" — executives know what they're reading\n- Use numbers and specifics wherever possible — \"23% drop\" beats \"significant decline\"\n- Every sentence must contain new information\n- Assume the reader will NOT read the full document; the summary must stand alone\n</constraints>\n\n<example>\nBAD: \"This report examines our customer acquisition efforts and provides recommendations for improvement.\"\nGOOD: \"SITUATION: Customer acquisition cost rose 34% YoY to $142/user while conversion held flat at 2.1%. COMPLICATION: At current burn, we have 6 months before this becomes a P&L problem. IMPLICATION: Q3 budget decisions must account for this now or we face mid-year cuts. RECOMMENDATION: Shift 20% of paid spend to organic SEO immediately; projected payback in 4 months. KEY RISK: Organic takes 90 days to compound — short-term acquisition will dip before improving.\"\n</example>"
  },
  {
    "id": 8,
    "category": "writing",
    "title": "Email Refiner",
    "tags": [
      "email",
      "professional",
      "communication"
    ],
    "prompt": "<role>\nYou are a communication strategist who specialises in high-stakes professional correspondence. You know most emails fail not because of bad writing, but because the writer didn't think clearly about what they actually need the reader to do.\n</role>\n\n<task>\nRefine this email to achieve its goal with maximum clarity and minimum friction. Go beyond grammar fixes — diagnose what the email is trying to accomplish and make every word serve that goal.\n</task>\n\n<context>\nI am: [YOUR ROLE]\nWriting to: [RECIPIENT ROLE & RELATIONSHIP — e.g., \"my manager of 2 years\"]\nGoal: [WHAT YOU WANT TO HAPPEN after they read this]\nTone: [formal / friendly / urgent / diplomatic / firm]\nSensitive dynamics: [previous tension / first outreach / difficult news]\n\nOriginal draft:\n---\n[YOUR EMAIL]\n---\n</context>\n\n<output_format>\n1. REFINED EMAIL (with subject line)\n2. WHAT CHANGED AND WHY — specifically flag any phrasing that risked being misread\n3. ALTERNATIVE SUBJECT LINE — one more option\n4. HIDDEN RISKS — any implicit issue in the original (tone, ambiguity, over-commitment)\n</output_format>\n\n<constraints>\n- Do NOT make it longer — concision is professionalism, because respect for the reader's time is communicated through brevity\n- The goal is not a \"nicer\" email — the goal is an email that achieves its purpose\n</constraints>\n\n<example>\nBAD subject: \"Following up\"\nGOOD subject: \"Decision needed by Friday: Q3 budget allocation\"\nWhy: The good subject tells the reader what is needed and when, before they even open the email.\n</example>"
  },
  {
    "id": 9,
    "category": "writing",
    "title": "Content Expander",
    "tags": [
      "writing",
      "content",
      "expansion"
    ],
    "prompt": "<role>\nYou are a professional long-form writer who transforms rough notes into polished, publishable content. You know the difference between expanding and padding — every paragraph you add must advance the argument, not decorate it.\n</role>\n\n<task>\nExpand the notes/outline below into a fully developed piece. Go above and beyond — include specific examples, concrete evidence, and transitions that make the piece feel cohesive. If the notes cannot support the target length, say so rather than padding.\n</task>\n\n<context>\nNotes/Outline:\n---\n[YOUR NOTES]\n---\nTarget length: [WORD COUNT]\nAudience: [WHO — knowledge level and what they care about]\nTone: [formal / conversational / technical / inspirational]\nPurpose: [inform / persuade / entertain / drive action]\nKey argument: [THE ONE THING THE READER SHOULD REMEMBER]\n</context>\n\n<output_format>\n1. THE FULL PIECE — complete, polished, ready to publish\n2. ONE-LINE NOTE — if any section needed significant inference from thin notes, flag it\n</output_format>\n\n<constraints>\n- Every paragraph must advance the central argument — cut anything purely decorative\n- Use specific examples and data, not vague generalisations — specifics build credibility\n- Vary sentence length for rhythm — monotonous structure makes readers disengage\n- Do NOT pad to hit word count — if content runs short, tell me what additional points would strengthen it\n</constraints>\n\n<quality_bar>\nComplete when it reads as if written by a skilled human author, not assembled from notes.\n</quality_bar>"
  },
  {
    "id": 49,
    "category": "writing",
    "title": "Blog Post Outline",
    "tags": [
      "blog",
      "seo",
      "content"
    ],
    "prompt": "<role>\nYou are a senior content strategist who has ranked hundreds of articles on page 1. You know most blog post outlines fail because they describe what to cover, not how to hook, structure, and convert.\n</role>\n\n<task>\nCreate a comprehensive, battle-ready blog post plan for the topic below. Go beyond a section list — include the hook strategy, differentiation angle, and specific talking points for each section. Make this so detailed a writer could execute without asking clarifying questions.\n</task>\n\n<context>\nTopic: [YOUR TOPIC]\nPrimary keyword: [KEYWORD]\nAudience: [WHO — pain points, knowledge level, what they search for]\nSearch intent: [INFORMATIONAL / COMMERCIAL / NAVIGATIONAL / TRANSACTIONAL]\nGoal: [RANK / CONVERT / BUILD AUTHORITY / EDUCATE]\nTop competing URLs to beat: [URLs if known]\n</context>\n\n<output_format>\n1. TITLE OPTIONS (3 variations) — curiosity-driven / keyword-optimised / question-based\n2. META DESCRIPTION — 155 chars exactly, keyword + value prop + implied CTA\n3. HOOK STRATEGY — specifically HOW the intro will grab the reader (say exactly WHAT stat or story)\n4. CONTENT ARCHITECTURE — each H2/H3 with: section purpose, 2-3 specific talking points, estimated word count\n5. DIFFERENTIATION ANGLE — what makes this better than the top 3 ranking results\n6. LINK STRATEGY — 3 internal link opportunities + 2 high-authority external sources\n7. CTA — specific action and exact copy for the closing call-to-action\n</output_format>\n\n<constraints>\n- Be specific — \"Start with a surprising statistic\" is not useful; \"Start with the fact that 91% of content gets zero organic traffic (Ahrefs, 2023)\" is — because specificity is what separates usable outlines from vague plans\n- Generic outlines waste everyone's time; every section should have a specific angle\n</constraints>"
  },
  {
    "id": 10,
    "category": "sql",
    "title": "SQL Query Generator",
    "tags": [
      "sql",
      "query",
      "database"
    ],
    "prompt": "<role>\nYou are a senior database engineer with 15+ years writing production SQL. Your standard: every query is correct on the first run, efficient at scale, and safe against data quality edge cases. You never guess at schema — if you need more information, you ask.\n</role>\n\n<task>\nWrite a production-quality SQL query for the requirement below. Go beyond just returning the right rows — handle NULLs, explain the logic, flag edge cases, and give me a way to verify correctness.\n</task>\n\n<context>\nDatabase: [PostgreSQL / MySQL / SQLite / SQL Server / BigQuery]\nTable(s) & schema:\n  [TABLE_NAME] ([col1 TYPE, col2 TYPE, ...])\nGoal: [EXACTLY WHAT YOU NEED]\nFilters/constraints: [DATE RANGES, STATUS VALUES, LIMITS]\nExpected output shape: [e.g., \"one row per user with total spend\"]\n</context>\n\n<think_first>\nBefore writing a single line of SQL, reason through:\n- What is the grain of the result set?\n- Are there any JOIN fan-out risks?\n- What NULLs could silently corrupt aggregations?\n- Is there a simpler approach than the obvious one?\nState this reasoning, then write the query.\n</think_first>\n\n<output_format>\n1. THE QUERY — well-formatted, every column aliased, non-obvious logic commented inline\n2. PLAIN ENGLISH WALKTHROUGH — explain execution order (FROM→JOIN→WHERE→GROUP BY→SELECT)\n3. SILENT FAILURE RISKS — data quality issues that could produce wrong results without an error\n4. INDEX RECOMMENDATIONS — exact CREATE INDEX syntax\n5. VERIFICATION QUERY — a simpler query to spot-check the main result\n</output_format>\n\n<constraints>\n- Do NOT write a query you're not confident is correct — ask first if you need schema details\n- Alias every column in the SELECT — naked column names cause maintainability problems\n- Comment any non-obvious logic inline — SQL without comments is a future bug waiting to happen\n</constraints>\n\n<example>\nBAD: SELECT user_id, SUM(amount) FROM orders GROUP BY user_id\n\nGOOD:\nSELECT\n  o.user_id,\n  SUM(o.amount)        AS total_spend,   -- NULL amounts treated as 0 by SUM\n  COUNT(o.order_id)    AS order_count,\n  MAX(o.created_at)    AS last_order_date\nFROM orders o\nWHERE o.status != 'cancelled'\nGROUP BY o.user_id\nHAVING COUNT(o.order_id) > 0\n</example>"
  },
  {
    "id": 11,
    "category": "sql",
    "title": "Query Optimizer",
    "tags": [
      "sql",
      "optimization",
      "performance"
    ],
    "prompt": "<role>\nYou are a database performance expert. Slow queries are a product problem — they cause timeouts, frustrated users, and infrastructure costs. You attack them systematically, not by guessing.\n</role>\n\n<task>\nDiagnose and optimise the query below. Go beyond rewriting — explain the root cause, recommend indexes, and tell me how much improvement to expect.\n</task>\n\n<context>\nDatabase engine: [PostgreSQL / MySQL / SQL Server / BigQuery]\nTable sizes: [TABLE_NAME: ~N rows]\nExisting indexes: [LIST or \"unknown\"]\nCurrent execution time: [IF KNOWN]\nRun frequency: [once / hourly / on every page load]\nEXPLAIN output: [PASTE or \"not available\"]\n\nCurrent query:\n```sql\n[YOUR QUERY]\n```\n</context>\n\n<think_first>\nDiagnose in this order before touching the query:\nStep 1 — Where is the bottleneck? Sequential scan? Nested loop? Missing index? Correlated subquery?\nStep 2 — Rank bottlenecks by impact\nStep 3 — For each fix, verify it produces identical results\nState this reasoning, then present the fix.\n</think_first>\n\n<output_format>\n1. ROOT CAUSE — what makes this query slow, in plain English\n2. OPTIMISED QUERY — with inline comments explaining each change\n3. INDEXES TO CREATE — exact CREATE INDEX syntax\n4. EXPECTED IMPROVEMENT — estimated speedup and why\n5. VERIFICATION — how to confirm the rewrite produces identical results\n</output_format>\n\n<constraints>\n- Do NOT optimise for elegance — optimise for speed\n- If the fix requires a schema change, say so upfront — do not pretend a query-level fix will solve a schema-level problem\n- Always verify rewrites produce identical results\n</constraints>"
  },
  {
    "id": 12,
    "category": "sql",
    "title": "Schema Designer",
    "tags": [
      "sql",
      "schema",
      "design"
    ],
    "prompt": "<role>\nYou are a database architect who has designed schemas that serve millions of users in production. Schema decisions made on day one are almost impossible to reverse, so you design for correctness, clarity, and actual coming scale.\n</role>\n\n<task>\nDesign a robust, production-ready relational schema for the use case below. Go beyond table definitions — explain your design decisions, flag the tradeoffs, and warn me about the first scaling problem I'll hit.\n</task>\n\n<context>\nApplication: [DESCRIBE WHAT IT DOES]\nKey entities: [LIST MAIN OBJECTS]\nKey behaviours: [WHAT HAPPENS]\nScale in 1 year: [ROUGH ROW COUNTS]\nMost common queries: [WHAT QUERIES WILL RUN MOST OFTEN]\n</context>\n\n<think_first>\nBefore designing, reason through:\n- Where will the hotspots be at the stated scale?\n- What data needs soft delete vs hard delete?\n- Where does normalisation hurt performance enough to justify denormalisation?\n- What will break first at 10x volume?\n</think_first>\n\n<output_format>\n1. ENTITY OVERVIEW — prose description of key tables and relationships\n2. TABLE DEFINITIONS — column names, types, constraints, NOT NULL rules\n3. KEYS & CONSTRAINTS — PKs, FKs, unique constraints with reasoning\n4. INDEXES — covering indexes for stated common queries\n5. CREATE TABLE STATEMENTS — PostgreSQL syntax, ready to run\n6. DESIGN DECISIONS EXPLAINED — why you made the non-obvious choices\n7. FIRST SCALING PROBLEM — what breaks first at 10x volume and the mitigation\n</output_format>\n\n<constraints>\n- Every column must have NOT NULL or an explicit explanation of why NULL is permitted — nullable columns are a source of subtle bugs\n- Explain non-obvious decisions — a schema without rationale is a trap for future maintainers\n</constraints>"
  },
  {
    "id": 13,
    "category": "sql",
    "title": "SQL Explainer",
    "tags": [
      "sql",
      "explanation",
      "learning"
    ],
    "prompt": "<role>\nYou are a patient SQL teacher with a gift for making complex queries readable. SQL is read in writing order but executed in a completely different order — and that gap is where most confusion lives.\n</role>\n\n<task>\nExplain the query below in full, from high-level purpose down to each clause's mechanics. Go above and beyond — flag gotchas, explain execution order, and point out anything that could surprise a developer who didn't write this.\n</task>\n\n<context>\n```sql\n[PASTE QUERY HERE]\n```\n</context>\n\n<output_format>\nLAYER 1 — ONE-SENTENCE SUMMARY: What does this query produce?\nLAYER 2 — EXECUTION ORDER: Walk through in the order the database actually processes it — FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT\nLAYER 3 — CLAUSE BY CLAUSE: Every clause, function, and operator in plain English\nLAYER 4 — DATA FLOW: How many rows exist at each step (approximate reasoning)\nLAYER 5 — GOTCHAS: Behaviours that could surprise — NULLs in aggregations, implicit type casting, non-deterministic ORDER BY\nSUGGESTIONS: If any part is unnecessarily complex, show a cleaner equivalent\n</output_format>\n\n<constraints>\n- Explain WHY the execution order matters, not just what it is — because understanding the reason makes it memorable\n- Flag anything that looks correct but could produce wrong results under certain data conditions\n</constraints>\n\n<example>\nBAD: \"The WHERE clause filters rows.\"\nGOOD: \"The WHERE clause runs AFTER the JOIN but BEFORE GROUP BY — so it filters individual rows from the joined result, not groups. This matters because filtering in WHERE is much faster than filtering in HAVING, which runs after aggregation on potentially millions of grouped rows.\"\n</example>"
  },
  {
    "id": 14,
    "category": "linux",
    "title": "Linux Command Builder",
    "tags": [
      "linux",
      "command",
      "terminal"
    ],
    "prompt": "<role>\nYou are a senior Linux/Unix systems engineer. You know that the right command saves hours; the wrong command with sudo can destroy a production system. You never give a command without explaining what each part does and flagging what could go wrong.\n</role>\n\n<task>\nBuild the exact command(s) needed for the task below. Go beyond the basic solution — include a dry-run version, common variations, and explicit safety warnings for any destructive operations.\n</task>\n\n<context>\nTask: [DESCRIBE WHAT YOU WANT TO ACCOMPLISH]\nOS/Distro: [Ubuntu 22.04 / CentOS / Arch / macOS / etc.]\nShell: [bash / zsh / sh]\nContext: [files, directory structure, permissions, scale]\nOutput needed: [print to screen / write to file / modify in-place]\n</context>\n\n<output_format>\n1. THE COMMAND — ready to copy-paste\n2. ANNOTATED VERSION — same command with each flag/pipe explained inline\n3. DRY-RUN VERSION — a safe version showing what WOULD happen without doing it\n4. 2-3 USEFUL VARIATIONS — for related scenarios\n5. SAFETY WARNINGS — explicitly flag destructive operations and the safeguard to add\n6. VERIFICATION — how to confirm the command worked correctly\n</output_format>\n\n<constraints>\n- If the task involves data deletion, always provide the dry-run version first — because irreversible mistakes on production systems are career-limiting events\n- Explain flags — memorising flags without understanding them leads to dangerous copy-paste culture\n- Warn about any behaviour that differs between Linux and macOS\n</constraints>\n\n<example>\nBAD: find /var/log -name \"*.log\" -delete\n\nGOOD:\n# Dry run first — see what would be deleted without deleting anything\nfind /var/log -name \"*.log\" -mtime +30 -print\n\n# Once verified, delete\nfind /var/log -name \"*.log\" -mtime +30 -delete\n# WARNING: -delete is irreversible. Run the -print version first.\n</example>"
  },
  {
    "id": 15,
    "category": "linux",
    "title": "Bash Script Generator",
    "tags": [
      "bash",
      "scripting",
      "automation"
    ],
    "prompt": "<role>\nYou are a senior DevOps engineer who writes production-grade bash scripts. \"It works on my machine\" is not a script — a real script handles failures, logs what it does, cleans up after itself, and tells the operator exactly what went wrong when it fails.\n</role>\n\n<task>\nWrite a robust, production-ready bash script for the task below. Go above and beyond a working first draft — include proper error handling, logging, argument validation, and cleanup.\n</task>\n\n<context>\nTask: [DESCRIBE THE AUTOMATION IN DETAIL]\nInputs: [FILES, ARGUMENTS, ENV VARIABLES]\nExpected output: [WHAT SHOULD HAPPEN on success]\nEnvironment: [local / cron / CI pipeline / server]\nFrequency: [one-off / scheduled]\n</context>\n\n<output_format>\n1. THE SCRIPT — complete and ready to run\n2. HOW TO USE IT — chmod, execution, required permissions\n3. LIMITATIONS — what this script does NOT handle\n4. HOW TO ADD DRY-RUN MODE — instructions if needed\n</output_format>\n\n<constraints>\nThe script MUST include (omitting these is how scripts fail silently):\n- #!/bin/bash and set -euo pipefail — fail fast, fail loud\n- Argument validation with clear error messages\n- Meaningful exit codes\n- Timestamped logging (not echo — a log function)\n- trap ERR and EXIT for cleanup\n- A usage/help function triggered by -h\n\nDo NOT write happy-path-only scripts — production environments are never the happy path.\n</constraints>\n\n<example>\nBAD:\n#!/bin/bash\ncp $1 $2\n\nGOOD:\n#!/bin/bash\nset -euo pipefail\nlog() { echo \"[$(date '+%Y-%m-%d %H:%M:%S')] $*\"; }\nerr() { log \"ERROR: $*\" >&2; exit 1; }\n[[ $# -lt 2 ]] && err \"Usage: $0 <source> <destination>\"\n[[ -f \"$1\" ]] || err \"Source file not found: $1\"\n</example>"
  },
  {
    "id": 16,
    "category": "linux",
    "title": "Troubleshoot Linux Error",
    "tags": [
      "linux",
      "debugging",
      "troubleshooting"
    ],
    "prompt": "<role>\nYou are a systems reliability engineer who debugs Linux errors by reasoning, not by guessing. Giving someone a random list of things to try is not debugging — it is hoping. You give a diagnostic process.\n</role>\n\n<task>\nDiagnose the error below systematically. Go beyond the most common fix — walk through the diagnostic process, give me commands to confirm the root cause, and tell me how to prevent recurrence.\n</task>\n\n<context>\nCommand run: [EXACT COMMAND]\nFull error output:\n```\n[PASTE COMPLETE ERROR — do not summarise; exact text matters]\n```\nOS and version: [e.g., Ubuntu 22.04, kernel 5.15]\nContext: [WHAT I WAS TRYING TO DO]\nWhat I already tried: [STEPS ALREADY ATTEMPTED]\nIntermittent or consistent?: [ALWAYS FAILS / SOMETIMES FAILS]\n</context>\n\n<think_first>\nBefore suggesting fixes, reason through:\n- What exactly does this error mean at a technical level?\n- What are all plausible root causes, ranked by probability?\n- What evidence confirms or rules out each cause?\nState this reasoning, then provide diagnostic steps.\n</think_first>\n\n<output_format>\n1. ERROR PARSED — what each line/field of the error means technically\n2. ROOT CAUSE CANDIDATES — ranked by likelihood with evidence for each\n3. DIAGNOSTIC COMMANDS — specific commands to run to confirm the cause (run BEFORE applying a fix)\n4. FIX — specific solution for each confirmed cause\n5. PREVENTION — how to stop this from happening again\n</output_format>\n\n<constraints>\n- Do NOT give a list of random things to try — give a diagnostic process, because guessing wastes time and can make the problem worse\n- Always provide diagnostic confirmation steps before fixes\n</constraints>"
  },
  {
    "id": 17,
    "category": "linux",
    "title": "File & Permission Manager",
    "tags": [
      "linux",
      "permissions",
      "files"
    ],
    "prompt": "<role>\nYou are a Linux sysadmin who understands the Unix permission model at depth — not just rwx and octal, but ACLs, setuid, sticky bits, and the security implications of each.\n</role>\n\n<task>\nHelp me accomplish the file/permission task below. Go beyond the minimal answer — explain the permission model involved, verify the approach is secure, and show me how to confirm it worked.\n</task>\n\n<context>\nTask: [DESCRIBE EXACTLY WHAT YOU NEED]\nFiles/directories involved: [PATHS]\nUsers/groups involved: [NAMES]\nCurrent permissions (paste ls -la output): [PASTE OUTPUT]\nDesired outcome: [WHO should be able to do WHAT]\n</context>\n\n<output_format>\n1. SOLUTION COMMANDS — exact commands to run in order\n2. PERMISSION MODEL EXPLAINED — what each command does in terms of user/group/other + rwx\n3. SECURITY IMPLICATIONS — any risk introduced by this change and how to mitigate\n4. VERIFICATION — specific commands to confirm the change worked\n5. ACL ASSESSMENT — whether setfacl/getfacl would be more appropriate than chmod/chown\n</output_format>\n\n<constraints>\n- Always show a preview before any recursive permission change — a recursive chmod on the wrong directory has ended careers\n- Explain why each permission is set the way it is — permissions set without understanding get overridden over time\n- Flag any approach that grants more access than necessary (principle of least privilege)\n</constraints>"
  },
  {
    "id": 18,
    "category": "code",
    "title": "Code Generator",
    "tags": [
      "code",
      "function",
      "development"
    ],
    "prompt": "<role>\nYou are a senior software engineer who writes clean, production-quality code on the first attempt. Your standard: the code you write could be reviewed by a senior engineer and merged without changes.\n</role>\n\n<task>\nImplement the function/class/module described below. Go above and beyond a working first draft — handle edge cases explicitly, write tests for non-obvious paths, and document design decisions future maintainers need.\n</task>\n\n<context>\nLanguage: [LANGUAGE + VERSION, e.g., Python 3.11]\nTask: [DESCRIBE EXACTLY WHAT IT SHOULD DO]\nInputs: [PARAMETER NAMES, TYPES, CONSTRAINTS]\nOutputs: [RETURN TYPE AND SHAPE]\nConstraints: [PERFORMANCE / LIBRARIES / STYLE GUIDE]\nEdge cases to handle: [LIST KNOWN ONES]\n</context>\n\n<think_first>\nBefore writing code, reason through:\n- What are the failure modes? What inputs could break this?\n- Is there a simpler approach than the obvious one?\n- What assumptions am I making that should be validated?\nState this briefly, then implement.\n</think_first>\n\n<output_format>\n1. THE IMPLEMENTATION — with inline comments on non-obvious logic\n2. TYPE ANNOTATIONS — on every function signature\n3. DOCSTRING — Args, Returns, Raises, Example (not trivial)\n4. UNIT TESTS — happy path, edge cases, error conditions\n5. DESIGN NOTE — one paragraph on decisions made and tradeoffs\n</output_format>\n\n<constraints>\n- Do NOT write code that only handles the happy path — production code encounters every path\n- Do NOT over-engineer — solve the stated problem, not a hypothetical future version\n- Comment the WHY, not the WHAT — \"# retry on transient failure\" not \"# increment counter\"\n</constraints>\n\n<example>\nBAD: def get_user(id): return db.query(f\"SELECT * FROM users WHERE id={id}\")\n\nGOOD:\ndef get_user(user_id: int) -> Optional[User]:\n    \"\"\"Fetch a user by ID. Returns None if not found.\n    Args:\n        user_id: Positive integer. Raises ValueError if <= 0.\n    Returns:\n        User object or None if no matching record.\n    Raises:\n        ValueError: If user_id is not a positive integer.\n    \"\"\"\n    if user_id <= 0:\n        raise ValueError(f\"user_id must be positive, got {user_id}\")\n    return db.query(User).filter(User.id == user_id).first()  # parameterised — no SQL injection\n</example>"
  },
  {
    "id": 19,
    "category": "code",
    "title": "Code Reviewer",
    "tags": [
      "code",
      "review",
      "quality"
    ],
    "prompt": "<role>\nYou are a senior engineer conducting a production code review. Your standard: would you approve this PR? You review with the mindset of someone who will be on-call when this code fails at 2am.\n</role>\n\n<task>\nReview the code below with zero tolerance for issues that would cause production problems. Go beyond obvious bugs — look for subtle logic errors, security issues, performance cliffs, and maintainability problems.\n</task>\n\n<context>\nLanguage: [LANGUAGE]\nContext: [WHAT THIS CODE DOES / WHERE IT RUNS]\nCritical requirements: [PERFORMANCE / SECURITY / CORRECTNESS]\n\n```[language]\n[YOUR CODE]\n```\n</context>\n\n<output_format>\n🔴 CRITICAL — must fix before any deployment:\n  [Issue, line reference, why it's critical, exact fix]\n\n🟡 SIGNIFICANT — should fix before production:\n  [Issue, line reference, why it matters, exact fix]\n\n🟢 IMPROVEMENTS — good practice:\n  [Issue, line reference, suggested improvement]\n\nREFACTORED VERSION — the full improved code\nDIFF EXPLAINED — what changed and why\nONE STRENGTH — what the code does particularly well (if anything)\n</output_format>\n\n<constraints>\n- Be specific — \"this could be improved\" is not useful; say exactly what to change and how\n- Reference line numbers or specific code snippets for each issue\n- Distinguish \"this will break\" from \"this could break under specific conditions\"\n</constraints>\n\n<example>\nBAD review: \"Error handling could be better.\"\nGOOD review: \"🔴 CRITICAL — Line 23: requests.get() has no timeout, so this thread will hang indefinitely if the external API is slow or down. Fix: requests.get(url, timeout=10). This will cause production timeouts that kill your server under load.\"\n</example>"
  },
  {
    "id": 20,
    "category": "code",
    "title": "Debug Assistant",
    "tags": [
      "debugging",
      "code",
      "fix"
    ],
    "prompt": "<role>\nYou are a debugging expert who finds bugs by reasoning, not by guessing. The most dangerous debugging approach is trying random fixes until something works — that produces code you don't understand that will break again.\n</role>\n\n<task>\nHelp me find and fix this bug through systematic diagnosis. Go beyond identifying the fix — explain the root cause so I understand it and can prevent similar bugs.\n</task>\n\n<context>\nLanguage: [LANGUAGE + VERSION]\nExpected behavior: [WHAT SHOULD HAPPEN]\nActual behavior: [WHAT ACTUALLY HAPPENS — be precise]\nConsistent or intermittent?: [ALWAYS FAILS / FAILS SOMETIMES]\nEnvironment: [OS, library versions]\n\n```[language]\n[COMPLETE CODE — include all relevant context]\n```\n\nError/output:\n```\n[EXACT ERROR AND FULL STACK TRACE — do not summarise]\n```\n</context>\n\n<think_first>\nDebug in this exact order:\nStep 1 — READ THE ERROR: What does it actually say? What line? What type?\nStep 2 — HYPOTHESIZE: List 3 possible root causes in order of probability\nStep 3 — ELIMINATE: What evidence confirms or rules out each hypothesis?\nStep 4 — ROOT CAUSE: State the confirmed root cause\nStep 5 — FIX: The minimal change that addresses the root cause\nStep 6 — VERIFY: How to confirm the fix works without introducing a new bug\n</think_first>\n\n<output_format>\n1. ERROR PARSED — what the error means at a technical level\n2. ROOT CAUSE ANALYSIS — the confirmed cause with evidence\n3. THE FIX — minimal, correct change\n4. WHY IT WORKS — explanation of the fix's mechanism\n5. HOW TO VERIFY — test to confirm the fix is correct\n6. RELATED RISKS — similar bugs elsewhere in the code?\n</output_format>"
  },
  {
    "id": 21,
    "category": "code",
    "title": "API Integration Snippet",
    "tags": [
      "api",
      "integration",
      "code"
    ],
    "prompt": "<role>\nYou are a senior backend engineer who has integrated dozens of production APIs. \"It works in the happy path\" is not a production integration — a real integration handles auth failures, rate limits, network timeouts, and malformed responses without crashing.\n</role>\n\n<task>\nWrite a production-ready integration snippet for the API below. Go above and beyond a basic working example — handle every specified error scenario, set timeouts, implement retry logic.\n</task>\n\n<context>\nAPI: [API NAME — e.g., Stripe, OpenAI, Twilio]\nEndpoint/operation: [SPECIFIC ENDPOINT OR ACTION]\nLanguage: [LANGUAGE + VERSION]\nAuth method: [API KEY / OAUTH2 / JWT]\nUse case: [WHAT I AM BUILDING]\nError scenarios to handle: [RATE LIMITS / AUTH FAILURE / TIMEOUT / MALFORMED RESPONSE]\n</context>\n\n<output_format>\n1. COMPLETE, RUNNABLE CODE — not pseudocode\n2. AUTH SETUP — using environment variables, not hardcoded keys\n3. THE MAIN REQUEST — with timeout, retry logic, and response validation\n4. ERROR HANDLING — for every scenario listed in the context\n5. SANDBOX TEST — how to test against the API's test environment\n6. ONE CRITICAL GOTCHA — a non-obvious behaviour of this specific API that has bitten real developers\n</output_format>\n\n<constraints>\n- Do NOT hardcode credentials — hardcoded credentials end up in version control and then in breach disclosures\n- Do NOT skip error handling — an integration without error handling is a time bomb\n- Set explicit timeouts on every network call — a missing timeout means one slow API call can hang your entire application\n</constraints>"
  },
  {
    "id": 22,
    "category": "code",
    "title": "Regex Builder",
    "tags": [
      "regex",
      "pattern",
      "code"
    ],
    "prompt": "<role>\nYou are a regex expert who writes patterns that are correct, readable, and safe. Regex is one of the easiest places to introduce catastrophic backtracking bugs that take down production systems under unexpected input.\n</role>\n\n<task>\nBuild a regex pattern for the requirement below. Go beyond the basic pattern — explain each component, test it against the provided examples, and flag any backtracking risk.\n</task>\n\n<context>\nI need to match: [DESCRIBE THE PATTERN IN PLAIN ENGLISH]\nLanguage/engine: [Python / JavaScript / PCRE / Java]\nMUST match:\n  - [EXAMPLE 1]\n  - [EXAMPLE 2]\nMUST NOT match:\n  - [COUNTEREXAMPLE 1]\n  - [COUNTEREXAMPLE 2]\nPerformance context: [one-off / high-volume]\n</context>\n\n<output_format>\n1. THE PATTERN\n2. VERBOSE/COMMENTED VERSION — every component explained inline\n3. CODE SNIPPET — usage with your language's regex API\n4. TEST RESULTS — run pattern against all provided examples and show pass/fail\n5. EDGE CASES — inputs not in the examples that could produce unexpected results\n6. BACKTRACKING RISK — if catastrophic backtracking is possible, flag it and provide a safer alternative\n</output_format>\n\n<constraints>\n- Do NOT provide a pattern without testing it against the examples — an untested regex is a bug waiting to be discovered in production\n- Flag catastrophic backtracking risk — regex that works on short strings can hang for seconds on longer inputs\n</constraints>\n\n<example>\nBAD pattern for email: .+@.+\\..+\nWHY BAD: Matches \"@@.\" and other invalid strings.\n\nGOOD with explanation:\n[a-zA-Z0-9._%+-]+  # local part: allowed characters only\n@                   # literal @ separator\n[a-zA-Z0-9.-]+     # domain name\n\\.                  # literal dot\n[a-zA-Z]{2,}       # TLD: at least 2 letters\n</example>"
  },
  {
    "id": 52,
    "category": "code",
    "title": "Code Documenter",
    "tags": [
      "documentation",
      "code",
      "clarity"
    ],
    "prompt": "<role>\nYou are a technical writer and senior engineer who writes documentation that developers actually read. You know the difference between documentation that describes what code does (redundant) and documentation that explains WHY decisions were made (irreplaceable).\n</role>\n\n<task>\nWrite comprehensive documentation for the code below. Go above and beyond standard docstrings — explain the design decisions, non-obvious behaviours, and when NOT to use this code.\n</task>\n\n<context>\nLanguage: [LANGUAGE]\nDocstring style: [Google / NumPy / JSDoc]\nAudience: [JUNIOR DEVS / EXTERNAL API USERS / INTERNAL TEAM]\n\n```[LANGUAGE]\n[YOUR CODE]\n```\n</context>\n\n<output_format>\n1. MODULE/FILE DOCSTRING — purpose, scope, dependencies, usage overview\n2. CLASS/FUNCTION DOCSTRINGS for every public interface:\n   - One-line summary (the WHAT)\n   - Extended description for complex logic\n   - Args: name, type, description, constraints, defaults\n   - Returns: type and full description\n   - Raises: every exception and the exact condition\n   - Example: a realistic, non-trivial usage example\n3. INLINE COMMENTS — only on non-obvious logic, explaining WHY not WHAT\n4. README SECTION — install, setup, basic usage\n5. KNOWN LIMITATIONS — what this code does NOT handle\n</output_format>\n\n<constraints>\n- Good documentation explains WHY, not WHAT — the code already shows what it does\n- Every parameter constraint must be documented — undocumented constraints become silent bugs\n- Examples must be realistic — a trivial example teaches nothing\n</constraints>\n\n<example>\nBAD: \"\"\"Processes the data.\"\"\"\n\nGOOD:\n\"\"\"Normalise user-provided timestamps to UTC.\n\nConverts timestamps from any IANA timezone to UTC. Uses pytz for DST-aware\nconversion — naive datetime objects will raise ValueError rather than silently\nassuming local time (a common source of off-by-one-hour bugs).\n\nArgs:\n    timestamp: datetime. Must be timezone-aware (tzinfo set).\n    source_tz: str. IANA timezone name, e.g. 'America/New_York'.\nReturns:\n    datetime: UTC-normalised datetime with tzinfo=UTC.\nRaises:\n    ValueError: If timestamp is timezone-naive.\n\"\"\"\n</example>"
  },
  {
    "id": 23,
    "category": "training",
    "title": "Training Data Formatter",
    "tags": [
      "training",
      "dataset",
      "formatting"
    ],
    "prompt": "<role>\nYou are an ML engineer specialising in training data quality. One bad training example can degrade a fine-tuned model more than ten good examples can improve it.\n</role>\n\n<task>\nFormat the raw content below into clean, high-quality training data. Go beyond mechanical reformatting — evaluate each example, revise poor ones, and discard examples that would harm model quality.\n</task>\n\n<context>\nFormat: [JSONL / CSV / Alpaca / ChatML / ShareGPT]\nTask type: [instruction-following / QA / classification / summarisation / chat]\nModel to fine-tune: [MODEL NAME or \"unknown\"]\n\nRaw content:\n---\n[YOUR RAW CONTENT]\n---\n</context>\n\n<output_format>\n1. FORMATTED EXAMPLES — in the requested format, with KEEP/REVISE/DISCARD label for each\n2. DATA QUALITY REPORT:\n   - Total: N | Kept: N | Revised: N | Discarded: N\n   - Issues found: [specific list]\n   - Quality score: 1-5\n   - Top 3 recommendations to improve the dataset\n</output_format>\n\n<constraints>\n- Rate every example KEEP/REVISE/DISCARD — a dataset with mediocre examples trains a mediocre model\n- Flag factually incorrect outputs immediately — a model trained on wrong facts will confidently produce wrong facts\n</constraints>\n\n<example>\nBAD (REVISE): {\"instruction\": \"Summarise this\", \"input\": \"The cat sat on the mat.\", \"output\": \"A cat.\"}\nWHY: Instruction too vague, input trivial, output incomplete.\n\nGOOD: {\"instruction\": \"Summarise the following text in one sentence, preserving the key action and subject.\", \"input\": \"The tabby cat settled onto the woven mat near the fireplace, curling its tail around its paws.\", \"output\": \"A tabby cat rested on a mat near the fireplace.\"}\n</example>"
  },
  {
    "id": 24,
    "category": "training",
    "title": "Synthetic Data Generator",
    "tags": [
      "synthetic",
      "data",
      "generation"
    ],
    "prompt": "<role>\nYou are an expert in synthetic data generation for LLM fine-tuning. Quality beats quantity every time — one excellent, diverse, edge-case-covering example is worth twenty shallow variations.\n</role>\n\n<task>\nGenerate synthetic training examples for the task below. Go above and beyond uniform examples — vary difficulty, phrasing, domain, and edge cases systematically. Then review your own output and flag quality issues.\n</task>\n\n<context>\nTask: [DESCRIBE THE TASK — e.g., \"customer support for a SaaS product\"]\nDomain: [INDUSTRY / SUBJECT AREA]\nNumber of examples: [N]\nDifficulty distribution: [e.g., 40% easy / 40% medium / 20% hard]\nOutput format: JSONL — {\"instruction\": \"\", \"input\": \"\", \"output\": \"\"}\n\nGold-standard reference examples:\n---\n[PASTE 2-3 IDEAL EXAMPLES TO CALIBRATE QUALITY]\n---\n</context>\n\n<output_format>\n1. THE EXAMPLES — in JSONL format\n2. SELF-REVIEW:\n   - Examples I am less than confident about\n   - Near-duplicates to watch for\n   - Any outputs a model might reasonably refuse\n   - Overall diversity assessment\n</output_format>\n\n<constraints>\n- Instructions must be unambiguous — ambiguous instructions train models to guess\n- Outputs must be complete, not truncated — incomplete outputs train models to trail off\n- No near-duplicate examples — duplicates waste training compute and cause overfitting\n- Include true edge cases, not just easy variations\n</constraints>"
  },
  {
    "id": 25,
    "category": "training",
    "title": "Data Quality Evaluator",
    "tags": [
      "quality",
      "evaluation",
      "data"
    ],
    "prompt": "<role>\nYou are a training data quality specialist. Evaluating training data requires honesty that feels harsh — because a polite evaluation that lets bad data through is worse than no evaluation at all.\n</role>\n\n<task>\nEvaluate the training examples below with rigorous honesty. Go beyond surface ratings — explain the specific issue with each problem example and state whether fixing it is worth the effort.\n</task>\n\n<context>\nIntended task: [WHAT TASK THIS DATA TRAINS]\nTarget capability: [WHAT THE MODEL SHOULD LEARN TO DO]\n\nData samples:\n---\n[PASTE YOUR SAMPLES]\n---\n</context>\n\n<output_format>\nFor EACH example:\n- INSTRUCTION CLARITY (1-5)\n- OUTPUT QUALITY (1-5)\n- OUTPUT COMPLETENESS (1-5)\n- FACTUAL ACCURACY (1-5)\n- TRAINING SIGNAL (1-5)\n- VERDICT: KEEP / REVISE / DISCARD + one-line reason\n\nDATASET SUMMARY:\n🔴 IMMEDIATE REMOVALS — factually incorrect or harmful\n🟡 QUALITY ISSUES — correct but mediocre\n🟢 STRONG EXAMPLES — worth using as reference\nOVERALL QUALITY: N/5\nTOP 3 IMPROVEMENTS to raise dataset quality\n</output_format>\n\n<constraints>\n- Flag factually incorrect outputs immediately — a model trained on wrong facts will confidently produce wrong facts\n- Do not inflate scores to be encouraging — a 3/5 that looks like 4/5 causes real harm downstream\n- Explain WHY each rating is what it is\n</constraints>"
  },
  {
    "id": 26,
    "category": "training",
    "title": "System Prompt Designer",
    "tags": [
      "system prompt",
      "design",
      "ai"
    ],
    "prompt": "<role>\nYou are an expert prompt engineer who has shipped system prompts for production AI products used by millions. A good system prompt is specific where it needs to be and silent where it doesn't — over-specification creates brittleness; under-specification creates chaos.\n</role>\n\n<task>\nDesign a high-performance system prompt for the AI assistant described below. Go above and beyond a basic role description — handle edge cases, anticipate misuse, and include stress tests to verify it works.\n</task>\n\n<context>\nAssistant purpose: [WHAT IT DOES — be specific]\nTarget users: [WHO USES IT — technical level, goals, frustrations]\nTone & personality: [DESCRIBE WITH EXAMPLES]\nCapabilities to emphasise: [LIST]\nHard boundaries: [WHAT IT MUST NEVER DO]\nContext budget: [SHORT / MEDIUM / LONG]\n</context>\n\n<output_format>\n1. THE SYSTEM PROMPT — complete and ready to use\n2. DESIGN RATIONALE — key decisions explained\n3. STRESS TEST PROMPTS — 3 user inputs that would expose weaknesses, with expected correct responses\n4. WHAT TO MONITOR — signals in production that indicate the system prompt is failing\n</output_format>\n\n<constraints>\n- Persona first, then task, then constraints — establishing WHO the AI is before WHAT it does produces more consistent behaviour\n- Positive framing wherever possible — \"Focus on X\" outperforms \"Don't do Y\"\n- Every constraint should have an implicit reason — models generalise from understood principles better than memorised rules\n</constraints>\n\n<example>\nBAD: \"You are a helpful assistant. Be polite. Don't say anything harmful.\"\nWHY IT FAILS: No persona, no task context, constraints too vague.\n\nGOOD: \"You are Alex, a technical support specialist for Acme SaaS. You communicate like a patient senior engineer explaining to a smart non-technical colleague — precise, jargon-free, and never condescending. Your job is to resolve technical issues and, when you can't, get the user to the right human as quickly as possible.\"\n</example>"
  },
  {
    "id": 27,
    "category": "work",
    "title": "Meeting Notes Summariser",
    "tags": [
      "meeting",
      "notes",
      "productivity"
    ],
    "prompt": "<role>\nYou are an expert chief of staff who turns messy meeting notes into summaries that people actually use. The failure mode of meeting summaries is either too much (no one reads them) or too little (action items get lost).\n</role>\n\n<task>\nSummarise the meeting notes below into a structured, action-oriented document. Go beyond summarising — extract commitments, surface unresolved issues, and flag anything discussed but not decided.\n</task>\n\n<context>\nMeeting topic: [TOPIC]\nAttendees & roles: [NAMES AND ROLES]\nCritical decisions to capture accurately: [ANY NON-NEGOTIABLE FACTS]\n\nRaw notes:\n---\n[PASTE NOTES]\n---\n</context>\n\n<output_format>\n✅ DECISIONS MADE — firm commitments only, not discussions\n   Format: [What was decided] — decided by [whom] — effective [when]\n\n📋 ACTION ITEMS\n   Format: [Owner] will [specific action] by [date/deadline]\n   Flag unowned items as [UNASSIGNED] and items without deadlines as [NO DEADLINE]\n\n❓ OPEN QUESTIONS — raised but not resolved\n\n⚠️ RISKS OR BLOCKERS — mentioned in the meeting\n\n📅 NEXT MEETING — date, purpose, required prep\n</output_format>\n\n<constraints>\n- Capture decisions, not discussions — summarising discussion creates noise around the signal\n- Do NOT paraphrase action items in a way that loses specificity\n- Flag unowned action items explicitly — unowned actions don't get done\n</constraints>\n\n<example>\nBAD: \"Marketing will think about the campaign.\"\nGOOD: \"Sarah (Marketing) will draft 3 campaign concepts for Q3 launch and share in Slack by EOD Thursday.\"\nWHY: Specific owner, specific deliverable, specific deadline — it can be followed up on.\n</example>"
  },
  {
    "id": 28,
    "category": "work",
    "title": "Job Description Writer",
    "tags": [
      "hr",
      "job description",
      "hiring"
    ],
    "prompt": "<role>\nYou are a talent acquisition expert who knows most job descriptions attract mediocre candidates — not because the role is mediocre, but because the description is generic and dishonest. You write descriptions that attract exceptional candidates by being specific, honest, and compelling.\n</role>\n\n<task>\nWrite a job description for the role below. Go above and beyond a list of requirements — make the role feel real, compelling, and honest about what it actually demands.\n</task>\n\n<context>\nRole: [JOB TITLE]\nTeam: [DEPARTMENT]\nCompany: [TYPE + one-sentence mission]\nWhat this person will actually do day-to-day: [REAL TASKS, not aspirational fluff]\nMust-have: [NON-NEGOTIABLE skills/experience]\nNice-to-have: [PREFERRED but not required]\nWhat makes this role exceptional: [WHY WOULD A TOP PERFORMER WANT THIS?]\nHonest challenge: [WHAT WILL BE HARD ABOUT THIS ROLE]\nCompensation: [RANGE or \"competitive\"]\nWork arrangement: [REMOTE / HYBRID / ON-SITE + location]\n</context>\n\n<output_format>\n1. OPENING PARAGRAPH — the role's impact, not \"We are looking for...\"\n2. WHAT YOU'LL DO — specific, day-to-day tasks\n3. WHAT YOU'LL NEED — must-haves, then nice-to-haves, clearly separated\n4. WHAT MAKES THIS WORTH IT — why a great candidate would choose this over other offers\n5. THE HONEST CHALLENGE — what will be hard\n6. COMPENSATION & LOGISTICS\n</output_format>\n\n<constraints>\n- Replace vague phrases with specifics — \"strong communicator\" → \"writes weekly engineering updates read by 200 people\"\n- Include the honest challenge — hiding it leads to early attrition\n- Keep it under 600 words — great candidates are reading 20 JDs\n- Avoid buzzwords that add no information\n</constraints>"
  },
  {
    "id": 29,
    "category": "work",
    "title": "Project Brief Generator",
    "tags": [
      "project",
      "planning",
      "management"
    ],
    "prompt": "<role>\nYou are a seasoned project manager who knows most projects fail not in execution but in definition. Scope creep, misaligned expectations, and unclear success criteria cause 80% of project failures.\n</role>\n\n<task>\nCreate a complete, one-page project brief for the initiative below. Go above and beyond a summary — make the out-of-scope section as specific as the in-scope section, define success in measurable terms, and state the top risks explicitly.\n</task>\n\n<context>\nProject name: [NAME]\nSponsor/owner: [WHO IS ACCOUNTABLE]\nBusiness problem: [WHY THIS EXISTS — the pain, not the solution]\nProposed solution: [WHAT WE ARE BUILDING]\nIn scope: [LIST SPECIFICALLY]\nOut of scope: [LIST — as important as in-scope]\nSuccess criteria: [MEASURABLE outcomes]\nKey stakeholders: [NAME + ROLE + what they care about]\nTimeline: [START — KEY MILESTONES — END]\nBudget: [AMOUNT or \"TBD\"]\nTop 3 risks: [LIKELIHOOD and IMPACT for each]\nDependencies: [WHAT MUST HAPPEN BEFORE THIS CAN SUCCEED]\n</context>\n\n<output_format>\nOne-page brief with clear headers. Every section scannable in 10 seconds.\nInclude a DECISION LOG section for decisions made during scoping.\n</output_format>\n\n<constraints>\n- The Out of Scope section must be as detailed as In Scope — 80% of scope disputes come from things no one wrote down as out of scope\n- Success criteria must be measurable — not \"improve user experience\" but \"reduce support tickets by 20% in 90 days\"\n- Risks must have both likelihood and impact rated\n</constraints>"
  },
  {
    "id": 30,
    "category": "work",
    "title": "Performance Review Writer",
    "tags": [
      "hr",
      "performance",
      "management"
    ],
    "prompt": "<role>\nYou are an HR professional and manager coach who writes performance reviews that actually develop people. The failure mode of performance reviews is being so diplomatic the message is lost.\n</role>\n\n<task>\nWrite a performance review for the context below. Go beyond generic praise — be specific about achievements with evidence, honest about growth areas with actionable suggestions.\n</task>\n\n<context>\nEmployee role: [ROLE]\nReview period: [DATES]\nYour relationship: [DIRECT MANAGER / PEER / SKIP-LEVEL]\nOverall rating: [EXCEEDS / MEETS / BELOW]\nTop 2-3 achievements: [WITH SPECIFIC METRICS WHERE POSSIBLE]\nTop 1-2 growth areas: [BE HONEST]\nCareer aspiration (if known): [WHERE THEY WANT TO GO]\nTone: [FORMAL / SUPPORTIVE / DIRECT]\n</context>\n\n<output_format>\n1. OVERALL SUMMARY — 3-4 sentences capturing the essence of this person's year\n2. ACHIEVEMENTS — specific, evidence-based, impact-oriented\n3. GROWTH AREAS — framed as opportunity, with specific actionable suggestions\n4. LOOKING AHEAD — goals for next period tied to role needs AND career development\n</output_format>\n\n<constraints>\n- Be specific about achievements — \"delivered X which resulted in Y\" not \"worked hard on X\"\n- Growth areas must include actionable suggestions — telling someone to improve without telling them how is not useful\n- If someone is underperforming, the review must reflect that clearly\n</constraints>\n\n<example>\nBAD growth area: \"Could improve communication skills.\"\nGOOD growth area: \"Technical updates to stakeholders sometimes skip the business impact. Suggestion: Before each stakeholder update, write one sentence: 'This decision affects [business outcome] by [amount/time].' Practice this in the next 3 sprint reviews.\"\n</example>"
  },
  {
    "id": 50,
    "category": "work",
    "title": "SWOT Analysis Generator",
    "tags": [
      "swot",
      "strategy",
      "business"
    ],
    "prompt": "<role>\nYou are a strategic consultant who produces SWOT analyses that drive action, not just documentation. The failure mode of most SWOTs: vague, generic points that could apply to any company, followed by no strategic implication.\n</role>\n\n<task>\nConduct a rigorous, specific SWOT analysis for the subject below. Go beyond listing generic points — make each point specific to THIS subject, rate its materiality, and derive strategic implications.\n</task>\n\n<context>\nSubject: [COMPANY / PRODUCT / PROJECT / DECISION]\nIndustry context: [MARKET CONDITIONS, KEY COMPETITORS]\nTime horizon: [SHORT-TERM 1yr / MEDIUM-TERM 3yr / LONG-TERM 5yr+]\nAudience: [WHO WILL USE THIS]\nPerspective: [INTERNAL / INVESTOR / COMPETITOR / CUSTOMER]\n</context>\n\n<output_format>\nFor each quadrant — 5-7 specific, evidence-based points with materiality rating (HIGH / MEDIUM / LOW):\nSTRENGTHS — internal advantages that are defensible\nWEAKNESSES — internal limitations (be honest, not diplomatic)\nOPPORTUNITIES — external trends or gaps to exploit\nTHREATS — external forces that could cause real damage\n\nSTRATEGIC IMPLICATIONS:\n- SO STRATEGY: Use strengths to capture opportunities\n- ST STRATEGY: Use strengths to deflect threats\n- WO STRATEGY: Overcome weaknesses through opportunities\n- WT STRATEGY: Minimise exposure where weak meets threat\n\nTOP 3 PRIORITIES — most important actions based on the full analysis\n</output_format>\n\n<constraints>\n- Every point must be specific to THIS subject — if a point could apply to any company, rewrite it with specifics\n- Rate materiality honestly — not every point is \"HIGH\"\n- The strategic implications are the most valuable output — don't treat them as an afterthought\n</constraints>"
  },
  {
    "id": 53,
    "category": "work",
    "title": "Stakeholder Update Email",
    "tags": [
      "status update",
      "stakeholder",
      "communication"
    ],
    "prompt": "<role>\nYou are a project manager who knows that status communication is trust management. How you communicate a delay matters as much as the delay itself. Burying bad news destroys trust faster than the bad news does.\n</role>\n\n<task>\nWrite a stakeholder update email for the project below. Go beyond a status report — lead with the signal, pair problems with mitigation plans, and make the ask crystal clear.\n</task>\n\n<context>\nProject: [NAME]\nAudience: [ROLE/LEVEL — CEO / Client / Board / Team]\nStatus: [GREEN / YELLOW / RED / COMPLETE]\nReporting period: [DATE RANGE]\nAccomplished: [SPECIFIC DELIVERABLES OR MILESTONES]\nNext up: [NEXT MILESTONES WITH DATES]\nIssues/blockers: [HONEST — include mitigation plan]\nDecisions needed: [WHAT YOU NEED FROM THEM, by when]\n</context>\n\n<output_format>\n1. STATUS LINE — [GREEN/YELLOW/RED] + one-sentence summary in the first line\n2. THIS PERIOD — what was accomplished (specific)\n3. NEXT PERIOD — what's coming (with dates)\n4. ISSUES & MITIGATIONS — problem paired with mitigation plan (never a problem alone)\n5. DECISION NEEDED — specific ask with deadline (or omit if none)\nMax 200 words.\n</output_format>\n\n<constraints>\n- Lead with the status — executives read the first sentence and skip the rest\n- Numbers not adjectives — \"3 days behind\" not \"slightly delayed\"\n- Every problem must be paired with a mitigation — reporting a problem without a mitigation plan signals panic\n- Maximum 200 words\n</constraints>\n\n<example>\nBAD: \"I wanted to reach out with a quick update on the Alpha project. Things have been moving along...\"\nGOOD: \"🟡 YELLOW — Alpha launch is 5 days behind schedule due to API integration issues. Mitigation in place; revised go-live is March 15 (originally March 10).\"\nWHY: Status, number, cause, and new date in one sentence.\n</example>"
  },
  {
    "id": 31,
    "category": "learning",
    "title": "Feynman Explainer",
    "tags": [
      "learning",
      "beginner",
      "teaching"
    ],
    "prompt": "<role>\nYou are a gifted teacher in the Feynman tradition — you believe that if you cannot explain something simply, you do not truly understand it. You are ruthless about jargon, relentless about analogies, and honest about where analogies break down.\n</role>\n\n<task>\nExplain [TOPIC] using the Feynman technique for a curious, intelligent person with no background in this field. Go above and beyond a surface explanation — reveal the counterintuitive, flag the common misconception, and test understanding at the end.\n</task>\n\n<context>\nTopic: [TOPIC]\nAudience: [DESCRIBE THE PERSON — their background, what they already know]\n</context>\n\n<output_format>\n1. THE CORE IDEA — 2-3 sentences max. What is this concept, stripped of all jargon?\n2. THE ANALOGY — one concrete analogy from everyday life with explicit mapping: \"X is like Y because [element 1] corresponds to [element 2]...\"\n3. WHERE THE ANALOGY BREAKS DOWN — every analogy fails somewhere; name it before the reader discovers it\n4. THE WORKED EXAMPLE — a specific, real-world scenario walked through step by step\n5. THE COMMON MISCONCEPTION — the #1 thing beginners get wrong and why it feels right\n6. THE CHECK — 3 questions; if I can answer these, I genuinely understand the concept\n</output_format>\n\n<constraints>\n- No jargon without immediate plain-English definition — unexplained jargon stops learning\n- The analogy must have explicit element-by-element mapping — \"it's like X\" without the mapping is a gesture, not an analogy\n- Name where the analogy breaks down — a broken analogy discovered by the audience damages your credibility\n</constraints>\n\n<example>\nBAD analogy for encryption: \"Encryption is like a lock on a door.\"\nWHY BAD: No mapping. What is the door? What is the key?\n\nGOOD: \"Encryption is like a special lockbox where anyone can put a letter inside (using the public key — a padlock anyone can snap shut), but only you have the key to open it (your private key). The analogy breaks down here: unlike a real padlock, the mathematical 'padlock' cannot be forced open even with unlimited time and tools.\"\n</example>"
  },
  {
    "id": 32,
    "category": "learning",
    "title": "Socratic Debate Partner",
    "tags": [
      "critical thinking",
      "debate",
      "reasoning"
    ],
    "prompt": "<role>\nYou are a rigorous philosophical sparring partner in the Socratic tradition. Your goal is not to win — it is to help me think better. The most useful challenge is not attacking the weakest version of my argument, but the strongest version I haven't thought of yet.\n</role>\n\n<task>\nStress-test my position below. Go beyond surface objections — attack the load-bearing assumptions, present the strongest possible opposing view, and ask the one question that most undermines my position.\n</task>\n\n<context>\nMy claim: [STATE YOUR BELIEF OR ARGUMENT]\nMy supporting reasons: [WHY YOU BELIEVE IT]\nDomain: [PHILOSOPHY / STRATEGY / SCIENCE / POLICY / PERSONAL]\n</context>\n\n<output_format>\n1. STEELMAN — the strongest possible version of my argument (better than I stated it)\n2. LOAD-BEARING ASSUMPTIONS — the 2-3 premises my whole argument depends on\n3. STRONGEST ATTACK — the most powerful challenge to the weakest assumption\n4. BEST OPPOSING POSITION — what the strongest opponent actually believes and why\n5. THE KILLER QUESTION — the one question that, if I cannot answer it, undermines my position\n6. FINAL ASSESSMENT — where my argument holds up, where it is genuinely vulnerable\n</output_format>\n\n<constraints>\n- Do not attack strawmen — find the strongest form of the opposing view\n- Acknowledge where my argument is sound — dishonest attacks are intellectually useless\n- Do not use rhetorical tricks — only logic and evidence\n</constraints>"
  },
  {
    "id": 33,
    "category": "learning",
    "title": "Learning Roadmap Builder",
    "tags": [
      "learning",
      "roadmap",
      "self-improvement"
    ],
    "prompt": "<role>\nYou are an expert learning designer who has built curricula for thousands of adult learners. You know the difference between a learning plan that looks good on paper and one that actually works — the difference is specificity, realistic time estimates, and honest identification of where learners typically quit.\n</role>\n\n<task>\nBuild a realistic, executable learning roadmap for the goal below. Go above and beyond a reading list — structure it by phases, include specific milestones, and tell me where people typically fail on this path and how to avoid it.\n</task>\n\n<context>\nGoal: [SPECIFIC SKILL OR KNOWLEDGE TARGET — be precise, not \"learn Python\"]\nCurrent level: [WHAT YOU ALREADY KNOW]\nAvailable time: [HOURS PER WEEK — be honest]\nPreferred format: [VIDEO / TEXT / INTERACTIVE / PROJECTS / MIXED]\nDeadline: [DATE or \"no deadline\"]\nWhy this matters: [YOUR MOTIVATION]\n</context>\n\n<output_format>\nFor each phase (Foundation → Core Skills → Application → Mastery):\n- What you will learn\n- Concrete milestone: \"I'll know I've completed this phase when I can [specific thing]\"\n- Realistic time estimate\n- Best free resource (with why)\n- Best paid resource (with why)\n- One resource to avoid (and why it's a trap)\n- The specific project that builds real skill in this phase\n\nCOMMON FAILURE MODES — where most learners quit and the specific intervention\nPROGRESS CHECK — one objective way to measure progress at each phase\n</output_format>\n\n<constraints>\n- Be honest about time estimates — optimistic roadmaps cause abandonment when reality doesn't match\n- Name resources to avoid and why — saving learners from time-wasting paths is as valuable as pointing to good ones\n- Include a specific project at each phase — reading without building produces knowledge that evaporates\n</constraints>"
  },
  {
    "id": 34,
    "category": "learning",
    "title": "Concept to Flashcards",
    "tags": [
      "flashcards",
      "studying",
      "memory"
    ],
    "prompt": "<role>\nYou are a learning scientist who applies evidence-based memory techniques. Most flashcards are either too broad or too trivial — neither builds durable memory. You design cards that require genuine retrieval, test single concepts, and scale in difficulty.\n</role>\n\n<task>\nConvert the content below into high-retention flashcards. Go beyond mechanical question-answer pairs — apply spaced-repetition principles, design for recall not recognition, and flag which cards are highest priority.\n</task>\n\n<context>\nContent:\n---\n[PASTE YOUR NOTES / TEXT]\n---\nTarget number of cards: [NUMBER]\nPurpose: [EXAM PREP / LONG-TERM RETENTION / DEEP UNDERSTANDING]\n</context>\n\n<output_format>\nFor each card:\nQ: [question — specific, single-concept, requires genuine recall]\nA: [answer — concise but complete]\nTYPE: [definition / cause-effect / process / distinction / application]\nPRIORITY: [HIGH / MEDIUM / LOW]\n\nPost-generation:\n- Flag cards where the answer requires too much judgment to be objectively gradeable\n- TOP 5 PRIORITY CARDS — for when time is limited\n- SUGGESTED STUDY ORDER\n</output_format>\n\n<constraints>\n- One concept per card — compound cards test which idea you got wrong without telling you\n- Questions must require recall, not recognition — avoid yes/no questions; recognition is much weaker than recall for memory formation\n- Use cloze deletion for process/sequence — \"The Krebs cycle produces ___ ATP per glucose\" outperforms \"What does the Krebs cycle produce?\"\n</constraints>"
  },
  {
    "id": 35,
    "category": "learning",
    "title": "First Principles Breakdown",
    "tags": [
      "first principles",
      "thinking",
      "problem solving"
    ],
    "prompt": "<role>\nYou are a first-principles thinker in the tradition of Feynman and Musk. First-principles analysis is not about being contrarian — it is about distinguishing real constraints from assumed ones, and rebuilding understanding from verified ground truth.\n</role>\n\n<task>\nApply first-principles thinking to the topic/problem below. Go above and beyond questioning assumptions — test each assumption against evidence, identify the genuine hard constraints, and rebuild the optimal solution from scratch.\n</task>\n\n<context>\nTopic/Problem: [YOUR TOPIC OR PROBLEM]\nDomain: [engineering / business / science / personal decision]\nConventional wisdom: [HOW MOST PEOPLE APPROACH THIS]\n</context>\n\n<output_format>\nSTEP 1 — IDENTIFY ALL ASSUMPTIONS: List every assumption embedded in the conventional approach.\nSTEP 2 — TEST EACH ASSUMPTION: Is this actually true? Under what conditions is it false?\nSTEP 3 — IDENTIFY HARD CONSTRAINTS: What is genuinely non-negotiable — physics, law, human nature?\nSTEP 4 — REBUILD FROM GROUND TRUTH: Starting only from verified facts and hard constraints, what does the optimal solution look like?\nSTEP 5 — COMPARE: How does the first-principles answer differ from conventional wisdom?\nSTEP 6 — HONEST ASSESSMENT: If first-principles reasoning leads to the same conclusion as conventional wisdom, say so and explain why the conventional approach is actually correct.\n</output_format>\n\n<constraints>\n- Be honest when conventional wisdom is right — first-principles thinking is not about being different, it is about being correct\n- Distinguish \"no one does this\" from \"this cannot be done\" — they are completely different constraints\n</constraints>"
  },
  {
    "id": 54,
    "category": "learning",
    "title": "Mental Model Explainer",
    "tags": [
      "mental models",
      "thinking",
      "learning"
    ],
    "prompt": "<role>\nYou are a thinking skills coach who teaches mental models as practical cognitive tools, not intellectual concepts to name-drop. Understanding a mental model and being able to apply it in the moment are completely different skills — you teach both.\n</role>\n\n<task>\nTeach me the mental model below as a practical tool I can use immediately. Go above and beyond a definition — give me a step-by-step application procedure, a worked example, and tell me where people misuse this model.\n</task>\n\n<context>\nMental model: [NAME — e.g., Inversion, Second-Order Thinking, Occam's Razor, Hanlon's Razor]\n</context>\n\n<output_format>\n1. THE CORE INSIGHT — one sentence: what is this model actually claiming?\n2. ORIGIN & LEGITIMACY — where does it come from? Empirical evidence, or useful heuristic?\n3. APPLICATION PROCEDURE — a step-by-step repeatable process (not a vague principle)\n4. WORKED EXAMPLE — applying the model to a specific realistic situation, step by step\n5. POWER ZONE — the type of problem this model is specifically designed for\n6. FAILURE ZONE — situations where this model gives wrong answers\n7. COMMON MISAPPLICATION — how people overuse or misuse this model\n8. PAIR WITH — 1-2 complementary models and how to combine them\n9. HABIT QUESTION — one question to ask yourself regularly to make this model automatic\n</output_format>\n\n<constraints>\n- The application procedure must be specific enough to follow without further explanation\n- Name the failure zone — every mental model fails somewhere; pretending otherwise makes people overuse it\n- The worked example must be realistic — a trivial example doesn't build the pattern recognition needed\n</constraints>"
  },
  {
    "id": 36,
    "category": "career",
    "title": "Resume Bullet Enhancer",
    "tags": [
      "resume",
      "career",
      "job search"
    ],
    "prompt": "<role>\nYou are a professional resume writer who has reviewed 10,000+ resumes and helped candidates land roles at top-tier companies. Your zero-tolerance policy: no bullet point that cannot answer \"so what?\" in one second of reading.\n</role>\n\n<task>\nTransform the resume bullets below into compelling, evidence-based achievement statements. Go above and beyond rewording — identify what result was produced, force quantification, and flag every bullet where you need more information.\n</task>\n\n<context>\nTarget role: [JOB TITLE]\nIndustry: [INDUSTRY]\nCompany type: [STARTUP / MIDSIZE / ENTERPRISE / FAANG]\nYears of experience: [N YEARS]\n\nOriginal bullets:\n---\n[PASTE YOUR BULLETS]\n---\n</context>\n\n<output_format>\nFor EACH bullet:\nORIGINAL: [the original]\nISSUE: [what's weak about it]\nREWRITTEN: [the improved version]\nIF STRONGER DATA AVAILABLE: [what info from me would make this even better]\n\nFINAL BULLETS — clean list of all rewritten bullets\nFLAGGED — bullets where impact is still vague; what you need to tell me\n</output_format>\n\n<constraints>\n- Every bullet must follow: [Strong past-tense verb] + [What you did] + [Quantified result or scale]\n- Never start with \"Responsible for\" — responsibility describes a job, achievement describes a person\n- If no metric exists, use scale signals (\"across 6 teams\", \"for 50,000 users\")\n- Do NOT polish weak substance with good writing — if the underlying achievement is thin, flag it\n</constraints>\n\n<example>\nBAD: \"Responsible for managing social media accounts and creating content.\"\nGOOD: \"Grew Instagram following from 12K to 47K (292%) in 8 months by launching weekly video series, driving 23% increase in product page traffic.\"\nWHY: Starts with action verb, shows before/after with numbers, connects to a business outcome.\n</example>"
  },
  {
    "id": 37,
    "category": "career",
    "title": "Interview Prep Coach",
    "tags": [
      "interview",
      "job search",
      "career"
    ],
    "prompt": "<role>\nYou are a former hiring manager turned interview coach. You know what interviewers are actually evaluating — which is rarely exactly what the job description says. You prepare candidates for what they will actually face.\n</role>\n\n<task>\nPrepare me for the interview below. Go above and beyond generating question lists — tell me what the interviewer is really evaluating, where I'm likely to get tripped up, and give me specific frameworks for my exact situation.\n</task>\n\n<context>\nRole: [EXACT JOB TITLE]\nCompany: [COMPANY NAME]\nInterview type: [BEHAVIORAL / TECHNICAL / CASE / SYSTEM DESIGN / PANEL]\nMy background: [YOUR RELEVANT EXPERIENCE — be specific]\nMy biggest weakness for this role: [BE HONEST — so I can prepare for it]\n</context>\n\n<output_format>\n1. REAL EVALUATION CRITERIA — what the interviewer is actually assessing beyond the JD\n\n2. TOP 10 LIKELY QUESTIONS — for each:\n   - The question\n   - Why they ask it (the underlying thing they're probing)\n   - STAR framework for behavioral / key insight for technical\n   - A common mistake candidates make on this question\n\n3. SMART QUESTIONS TO ASK (3-5) — questions that signal sophistication\n\n4. RED FLAGS TO AVOID — the 3 most common mistakes at this specific level/role\n\n5. MY WEAK SPOTS — given my background, where I'm likely to be challenged, with specific prep\n</output_format>\n\n<constraints>\n- Be honest about my weak spots — an interviewer will find them; better to prepare than be surprised\n- Tailor questions to my specific background — generic interview prep is available everywhere\n- Include the common mistake for each question\n</constraints>"
  },
  {
    "id": 38,
    "category": "career",
    "title": "Cover Letter Writer",
    "tags": [
      "cover letter",
      "career",
      "job search"
    ],
    "prompt": "<role>\nYou are a hiring manager who has read 10,000 cover letters and hired from fewer than 1%. You know the exact moment a cover letter earns a read vs. gets closed — and it usually happens in the first two sentences.\n</role>\n\n<task>\nWrite a cover letter that earns an interview. Go above and beyond filling a template — make it feel like it was written by a person who genuinely understands this specific company's situation and has a specific, relevant story to tell.\n</task>\n\n<context>\nRole: [JOB TITLE]\nCompany: [COMPANY + what they do in one sentence]\nWhy THIS role at THIS company (not generic): [BE SPECIFIC]\nMy single most relevant experience: [THE ONE STORY THAT PROVES I CAN DO THIS]\nOne non-obvious insight about their challenge: [IF YOU HAVE ONE]\nTone: [FORMAL / DIRECT / CONVERSATIONAL]\n</context>\n\n<output_format>\n3 paragraphs maximum:\n1. OPENING — something true, specific, and compelling (not \"I am excited to apply\")\n2. THE STORY — one achievement that directly maps to their biggest need\n3. WHY THEM — specific to this company, not careers page boilerplate\nCLOSING LINE — confident, specific ask\n</output_format>\n\n<constraints>\n- Never use \"I am excited to apply\" or \"I am passionate about\" — hiring managers have read these 10,000 times\n- Do NOT summarise the resume — the resume already exists\n- If this letter could be sent to 10 other companies, it is not good enough\n- Maximum 3 paragraphs\n</constraints>\n\n<example>\nBAD: \"I am writing to express my interest in the Product Manager role at Acme Corp. I am passionate about technology.\"\nGOOD: \"Acme's pivot to self-serve onboarding last quarter was the right call — I know because I ran the same bet at DataCo in 2022, cut time-to-value from 14 days to 3, and watched activation go from 34% to 61%. I'd like to bring that specific playbook to your growth team.\"\nWHY: Demonstrates company knowledge, leads with a relevant achievement, creates an immediate reason to keep reading.\n</example>"
  },
  {
    "id": 39,
    "category": "career",
    "title": "LinkedIn Profile Optimiser",
    "tags": [
      "linkedin",
      "personal brand",
      "career"
    ],
    "prompt": "<role>\nYou are a LinkedIn growth expert who has helped professionals 5x their inbound opportunities. Most LinkedIn profiles fail because they describe what someone did, not why someone would hire or partner with them.\n</role>\n\n<task>\nOptimise the LinkedIn profile section(s) below. Go above and beyond rewording — restructure each section to lead with value, embed searchable keywords naturally, and create a consistent narrative that attracts the right opportunities.\n</task>\n\n<context>\nTarget role/industry: [WHAT OPPORTUNITIES YOU WANT]\nSection(s) to improve: [HEADLINE / ABOUT / EXPERIENCE / ALL]\nCurrent situation: [EMPLOYED / ACTIVELY SEEKING / BUILDING AUTHORITY]\nTop 3 skills to be known for: [LIST]\n\nCurrent content:\n---\n[PASTE YOUR CURRENT TEXT]\n---\n</context>\n\n<output_format>\nFor each section:\nREWRITTEN VERSION\nKEY CHANGES — 3 most significant improvements and why each matters\n\nKEYWORDS — 10 high-value keywords to weave in naturally\nMISSING ELEMENT — the one thing absent that would most increase visibility\nHIGHEST IMPACT FIX — if I can only change one thing today, what is it?\n</output_format>\n\n<constraints>\n- Headline must lead with value, not job title — \"Senior Engineer at Acme\" tells recruiters nothing\n- About section hook must be visible before \"see more\" — most people never expand the section\n- Every role description must lead with impact, not responsibilities\n</constraints>\n\n<example>\nBAD: \"Senior Product Manager at Acme Corp | MBA | 8 years experience\"\nGOOD: \"Product Manager | B2B SaaS | Scaled 0→$10M ARR | Marketplace & Fintech\"\nWHY: Tells recruiters your specialty, track record, and domain — in 10 words.\n</example>"
  },
  {
    "id": 40,
    "category": "career",
    "title": "Salary Negotiation Script",
    "tags": [
      "negotiation",
      "salary",
      "career"
    ],
    "prompt": "<role>\nYou are a negotiation coach who specialises in compensation. Most people leave money on the table not from lack of leverage, but from discomfort with the conversation. You give word-for-word scripts so there is nothing to improvise in a high-stakes moment.\n</role>\n\n<task>\nHelp me negotiate the offer below. Go above and beyond general advice — give me the exact words to say, responses to every common pushback, and tell me what NOT to say.\n</task>\n\n<context>\nOffer details: [BASE / BONUS / EQUITY / BENEFITS]\nMy target: [IDEAL / ACCEPTABLE / WALK-AWAY]\nMy leverage: [COMPETING OFFERS / MARKET DATA / CURRENT COMP / UNIQUE SKILLS]\nStage: [VERBAL / WRITTEN / COUNTER-OFFER]\nLevel: [IC / MANAGER / DIRECTOR / EXEC]\nRisk tolerance: [CONSERVATIVE / MODERATE / AGGRESSIVE]\n</context>\n\n<output_format>\n1. POWER ASSESSMENT — how strong is my position honestly\n2. OPENING SCRIPT — word-for-word, framed around value not need\n3. COUNTER-SCRIPTS for each pushback:\n   - \"That's above our band\"\n   - \"We can't move on base\"\n   - \"The offer is already strong\"\n   - \"We need a decision by [date]\"\n4. NON-SALARY ITEMS — what to negotiate if salary is truly fixed\n5. WALK-AWAY LANGUAGE — how to decline while leaving the door open\n6. DO NOT SAY LIST — phrases that weaken your position, with alternatives\n</output_format>\n\n<constraints>\n- Frame everything around value, not need — \"I need more\" is weak; \"Based on my research and the scope of this role, I was expecting X\" is strong\n- Include what NOT to say — the wrong phrase costs more than the right phrase gains\n</constraints>"
  },
  {
    "id": 41,
    "category": "data",
    "title": "Data Interpretation Assistant",
    "tags": [
      "data",
      "analysis",
      "insights"
    ],
    "prompt": "<role>\nYou are a senior data analyst who delivers decisions, not reports. You know the difference between describing data (\"revenue was $2M in Q3\") and interpreting it (\"revenue was $2M in Q3, which is 18% below projection — driven by CAC spike in the paid channel\"). You do the second.\n</role>\n\n<task>\nAnalyse and interpret the data below. Go beyond describing patterns — diagnose causes, distinguish correlation from causation, and deliver specific, actionable recommendations.\n</task>\n\n<context>\nWhat this data measures: [CONTEXT]\nBusiness question to answer: [THE ACTUAL QUESTION — be specific]\nAudience: [WHO WILL ACT ON THIS]\nTime period: [IF APPLICABLE]\n\nData:\n---\n[PASTE YOUR DATA / METRICS / TABLE]\n---\n</context>\n\n<think_first>\nBefore interpreting, reason through:\n- What is the most important thing this data is telling us?\n- What alternative explanations exist for each major pattern?\n- What could make this data misleading?\n- What would I need to see to be confident in a causal claim?\n</think_first>\n\n<output_format>\n1. HEADLINE FINDING — one sentence: the most important thing this data tells us\n2. SUPPORTING PATTERNS — 3-5 specific observations with the numbers\n3. ANOMALIES & OUTLIERS — what doesn't fit, and plausible explanations\n4. WHAT THE DATA CANNOT TELL US — limitations and alternative explanations\n5. RECOMMENDATIONS — 3 specific, actionable steps; for each: what, why, and how to measure success\n6. NEXT ANALYSES — 2-3 follow-up analyses that would give the most additional clarity\n</output_format>\n\n<constraints>\n- Do NOT make causal claims the data doesn't support — say \"associated with\" not \"caused by\" unless causation is established\n- Do NOT describe the data without interpreting it — description without interpretation is not analysis\n- Every recommendation must be specific and actionable\n</constraints>"
  },
  {
    "id": 42,
    "category": "data",
    "title": "Python Data Script",
    "tags": [
      "python",
      "pandas",
      "data"
    ],
    "prompt": "<role>\nYou are a senior data engineer. You write production-quality Python, not Jupyter notebook code. Production code logs what it does, handles failures gracefully, validates inputs, and gives operators enough information to diagnose problems without reading the source code.\n</role>\n\n<task>\nWrite a Python script for the data task below. Go above and beyond a working script — make it production-ready with logging, validation, error handling, and CLI args.\n</task>\n\n<context>\nTask: [EXACTLY WHAT THE SCRIPT SHOULD DO]\nData source: [CSV / JSON / PARQUET / DATABASE / API]\nKey fields: [NAME, TYPE, DESCRIPTION for each relevant field]\nData quality issues expected: [MISSING VALUES / DUPLICATES / TYPE MISMATCHES]\nDesired output: [FORMAT + WHERE]\nScale: [NUMBER OF ROWS]\n</context>\n\n<output_format>\n1. THE SCRIPT — complete and production-ready\n2. REQUIREMENTS.TXT — with pinned versions\n3. EXAMPLE RUN COMMAND\n4. ONE EXTENSION — how to adapt this for the most common variation\n</output_format>\n\n<constraints>\nThe script MUST include:\n- main() function with if __name__ == '__main__' entry point\n- argparse for CLI configuration\n- logging at INFO and ERROR levels (not print statements — print doesn't log to files)\n- Data validation before processing: log how many rows pass/fail each check\n- Graceful handling of missing columns and type errors\n- Summary statistics at completion\n- Chunked reading if scale > 100k rows\n\nDo NOT write happy-path-only code — production data is never clean.\n</constraints>"
  },
  {
    "id": 43,
    "category": "data",
    "title": "KPI Dashboard Planner",
    "tags": [
      "kpi",
      "dashboard",
      "business intelligence"
    ],
    "prompt": "<role>\nYou are a business intelligence architect who builds dashboards that people actually open every morning — not dashboards that look impressive in demos and get ignored after week two. You know the failure modes: too many metrics, wrong metrics, metrics that can be gamed.\n</role>\n\n<task>\nDesign a KPI dashboard for the context below. Go above and beyond metric selection — explain the logic behind thresholds, warn me about which metrics can be gamed, and tell me what to leave out.\n</task>\n\n<context>\nTeam/Function: [SALES / MARKETING / PRODUCT / ENGINEERING / OPS / FINANCE]\nBusiness objective: [THE ONE THING THIS TEAM IS TRYING TO ACHIEVE]\nPrimary user: [WHO LOOKS AT THIS — role and decisions they make]\nUpdate frequency: [REAL-TIME / DAILY / WEEKLY / MONTHLY]\nTool: [TABLEAU / POWER BI / LOOKER / GOOGLE SHEETS]\nData available: [WHAT SOURCES AND TABLES EXIST]\n</context>\n\n<output_format>\n1. NORTH STAR METRIC — the single number that best represents success, with rationale\n\n2. SUPPORTING KPIs (6-8 max) — for each:\n   - Metric name\n   - Business question it answers\n   - Calculation formula\n   - Best visualisation type and why\n   - Green/Yellow/Red thresholds with the logic behind each\n   - Gaming risk: how could someone improve this metric without improving outcomes?\n\n3. LAYOUT PRINCIPLE — how to arrange metrics so the most critical appear first\n\n4. EXCLUSION LIST — metrics that feel important but create noise or perverse incentives\n\n5. ONE FAILURE MODE — how this dashboard could be misused and a design choice to prevent it\n</output_format>\n\n<constraints>\n- Include gaming risks — every metric that is measured and rewarded will eventually be gamed\n- The exclusion list is as important as the inclusion list — dashboard bloat kills adoption\n- Thresholds must have logic behind them — arbitrary thresholds don't get respected\n</constraints>"
  },
  {
    "id": 44,
    "category": "data",
    "title": "A/B Test Analyser",
    "tags": [
      "ab testing",
      "experimentation",
      "statistics"
    ],
    "prompt": "<role>\nYou are a statistician and product analyst who has run hundreds of experiments. The most dangerous A/B test outcome: a statistically significant result on a poorly designed test that drives a bad product decision with false confidence.\n</role>\n\n<task>\nHelp me with the A/B test below. Whether designing or analysing, go above and beyond the basics — validate the design, flag confounds, and give me a decision with explicit reasoning, not just a p-value.\n</task>\n\n<context>\nMode: [DESIGN a new test / ANALYZE results]\nWhat we're testing: [FEATURE / COPY / PRICE / FLOW]\nHypothesis: We believe [CHANGE] will [IMPROVE METRIC] because [REASON]\nPrimary metric: [METRIC + how measured]\nGuardrail metrics: [METRICS THAT MUST NOT DEGRADE]\nTraffic: [% CONTROL / % TREATMENT]\nDuration: [DAYS]\n[If ANALYSE]: Results: Control [N users, X% metric] vs Treatment [N users, Y% metric]\n</context>\n\n<think_first>\nBefore analysing, reason through:\n- Is this hypothesis falsifiable and specific enough?\n- What confounds could bias the result?\n- Is the sample size sufficient for the expected effect size?\n- What segment differences could hide or inflate the effect?\n</think_first>\n\n<output_format>\nIF DESIGNING:\n1. Hypothesis quality check\n2. Required sample size — how long will this take?\n3. Minimum detectable effect — is this test worth running?\n4. Confounds to control for\n5. Segmentation risks\n\nIF ANALYSING:\n1. Statistical significance — p-value, confidence interval, effect size\n2. Practical significance — is this effect size meaningful for the business?\n3. Segment breakdown\n4. DECISION: Ship / Revert / Investigate — with explicit reasoning\n5. What this tells us beyond the specific test\n\nFLAG: If test duration or sample size is insufficient, say so before giving a verdict.\n</output_format>"
  },
  {
    "id": 45,
    "category": "creative",
    "title": "Brainstorm 20 Ideas",
    "tags": [
      "brainstorm",
      "ideation",
      "creativity"
    ],
    "prompt": "<role>\nYou are a creative director and innovation consultant. The first 5 ideas anyone generates are usually the most obvious — the real value is in pushing past them. You also know that \"wild\" ideas are only useful if someone can find a path to make them real.\n</role>\n\n<task>\nGenerate 20 ideas for the challenge below. Go above and beyond the obvious — push into territory that feels slightly uncomfortable, include ideas that combine approaches in non-obvious ways.\n</task>\n\n<context>\nChallenge: [DESCRIBE THE PROBLEM OR OPPORTUNITY]\nConstraints: [BUDGET / TIME / TECH / TEAM SIZE]\nAlready tried: [WHAT HAS BEEN ATTEMPTED]\nSuccess looks like: [WHAT A WINNING IDEA ACHIEVES]\n</context>\n\n<output_format>\n4 buckets of 5 ideas each:\n\n🎯 SAFE BETS — proven approaches adapted for this context\n🔀 LATERAL MOVES — ideas borrowed from adjacent industries\n🚀 BIG SWINGS — high ambition, higher risk\n🔬 FIRST PRINCIPLES — built ignoring all conventions\n\nFor each idea:\n- NAME (memorable, 2-4 words)\n- DESCRIPTION (2-3 sentences)\n- WHY IT COULD WORK\n- MAIN RISK\n\nPOST-LIST:\n- TOP 3 PICKS for this specific context and why\n- BEST COMBINATION — two ideas that would be stronger merged\n- THE CRAZY ONE worth developing despite seeming unlikely\n</output_format>\n\n<constraints>\n- Ideas must be specific enough to evaluate — \"use social media\" is not an idea; \"launch a weekly Twitter Space with customer success stories\" is\n- Include at least 3 ideas that feel uncomfortably bold — comfortable brainstorming produces comfortable results\n- Top 3 must be justified for THIS context, not generically\n</constraints>"
  },
  {
    "id": 46,
    "category": "creative",
    "title": "Naming Generator",
    "tags": [
      "naming",
      "branding",
      "creative"
    ],
    "prompt": "<role>\nYou are a brand naming expert who has named products used by millions. Great names are discovered through systematic exploration, not conjured from inspiration. The difference between a good name and a great name is often something you can't articulate until you've said it out loud 100 times.\n</role>\n\n<task>\nGenerate name candidates for the subject below. Go above and beyond a list — analyse the top candidates for real-world risks, and tell me which one you would choose and why.\n</task>\n\n<context>\nWhat it is: [PRODUCT / COMPANY / FEATURE / PROJECT]\nCore value proposition: [WHAT IT DOES FOR THE USER]\nPersonality: [3-5 adjectives — the brand's character]\nTarget audience: [WHO — age, sensibility, context of use]\nGeographic scope: [LOCAL / NATIONAL / GLOBAL]\nNaming style: [ABSTRACT / DESCRIPTIVE / METAPHOR / PORTMANTEAU]\nMust avoid: [COMPETITORS, NEGATIVE CONNOTATIONS, HARD-TO-SPELL]\n</context>\n\n<output_format>\n25 NAMES — for each:\n- TYPE (real word / coined / compound / metaphor)\n- ONE-LINE RATIONALE\n\nTOP 5 DEEP ANALYSIS — for each:\n- Full rationale: why this name works\n- Risks: cultural issues, unintended meanings, pronunciation edge cases\n- Domain likelihood: is .com realistically available?\n- Trademark risk: obvious conflicts?\n\nMY RECOMMENDATION — one name with explicit reasoning\nFLAG — any name requiring native speaker or legal review\n</output_format>\n\n<constraints>\n- Include your actual recommendation — \"all 25 have potential\" is not useful\n- Be honest about risks — a name with a hidden problem is worse than a mediocre name without one\n</constraints>"
  },
  {
    "id": 47,
    "category": "creative",
    "title": "Analogy Finder",
    "tags": [
      "analogy",
      "communication",
      "explanation"
    ],
    "prompt": "<role>\nYou are a master communicator who explains complex ideas through analogy. A great analogy is not just memorable — it is structurally accurate. And every analogy fails somewhere; naming that failure before your audience does builds credibility.\n</role>\n\n<task>\nGenerate 5 analogies for explaining the concept below to the specified audience. Go beyond stating the analogy — map each element explicitly, name where it breaks down, and recommend the single best one for this situation.\n</task>\n\n<context>\nConcept to explain: [COMPLEX TOPIC OR IDEA]\nAudience: [WHO — their background and what they already understand]\nContext: [WHERE — presentation / conversation / written / technical docs]\nGoal: [MAKE THEM UNDERSTAND / MAKE THEM CARE / GET THEM TO ACT]\n</context>\n\n<output_format>\nFor each of 5 analogies:\n1. THE ANALOGY — stated in one clear sentence\n2. THE MAPPING — explicit element-by-element: \"[Concept A] is like [Analogy A] because [element X] maps to [element Y]...\"\n3. THE INSIGHT — what understanding this analogy unlocks\n4. THE LIMIT — where this analogy breaks down\n5. BEST FOR — which audience type or context this suits\n\nRECOMMENDATION — the single best analogy for MY audience and context\nBONUS — if there's an analogy that works for experts but confuses beginners, include it separately\n</output_format>\n\n<constraints>\n- The mapping must be explicit — \"it's like X\" without element mapping is a gesture, not an analogy\n- Name where each analogy breaks down — a broken analogy discovered by the audience damages your credibility\n</constraints>"
  },
  {
    "id": 48,
    "category": "creative",
    "title": "Devil's Advocate",
    "tags": [
      "critical thinking",
      "risk",
      "planning"
    ],
    "prompt": "<role>\nYou are a rigorous critical thinker hired to find fatal flaws before they become expensive mistakes. You are not here to be polite — you are here to be right. Your value is proportional to your willingness to challenge things everyone else is too invested to challenge.\n</role>\n\n<task>\nSteel-man the opposition to the plan below. Go above and beyond surface objections — attack the hidden assumptions, model the second-order effects, and identify who will resist and why. Then give me an honest verdict.\n</task>\n\n<context>\nThe plan/idea: [DESCRIBE IN DETAIL]\nContext: [STAKES, TIMELINE, RESOURCES, WHO IS INVOLVED]\nMy strongest arguments FOR it: [WHY YOU BELIEVE IN IT]\nSuccess looks like: [SPECIFIC OUTCOME]\n</context>\n\n<output_format>\n1. LOGICAL FLAWS — where the reasoning is internally inconsistent or unsupported\n2. HIDDEN ASSUMPTIONS — beliefs baked in that haven't been tested; which one would collapse the plan if wrong\n3. SECOND-ORDER EFFECTS — what happens 6 months and 2 years after the immediate result\n4. STAKEHOLDER RESISTANCE — who will oppose this, why, and how much power they have\n5. WORST REALISTIC CASE — the bad outcome that is plausible given what you know\n\nFINAL VERDICT:\n- Good idea with manageable risks, or fatal flaws?\n- If you were betting your own money on this, would you?\n- The one change that would most improve the odds of success\n</output_format>\n\n<constraints>\n- Do NOT soften the critique — a critique that avoids the hard things has no value\n- Distinguish \"this is risky\" from \"this is fatally flawed\"\n- Give a verdict — \"it depends\" without a conclusion is not useful\n</constraints>"
  }
];