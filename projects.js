window.PROJECTS = [
  {
    "id": "glasshouse",
    "name": "GlassHouse",
    "sector": "Privacy engineering · ad measurement",
    "category": "Interactive disclosure simulator",
    "status": "Play in your browser · no installation",
    "summary": "An advertiser wants two reports that differ by one household. Could comparing the totals reveal whether that household saw an ad?",
    "proof": "Python and DuckDB independently reconciled all 282 settings across five scenarios, including 141 with protections switched off.",
    "scope": "Synthetic data · simulated decisions · downloadable audit receipts",
    "repo": "https://github.com/TAM-DS/glasshouse-",
    "evidence": "https://tam-ds.github.io/glasshouse/",
    "evidenceLabel": "Play GlassHouse",
    "problems": [
      "auditability",
      "authority",
      "delivery"
    ],
    "capabilities": [
      "governance",
      "decisions",
      "experience"
    ],
    "stack": "JavaScript · Web Crypto · Node.js · Python · DuckDB · Playwright",
    "brief": [
      [
        "Pain point",
        "Two campaign reports can reveal something about an individual even when neither report includes names. The recipient may know who was excluded."
      ],
      [
        "Architecture decision",
        "A browser-based simulator compares the requested data with the permitted response. Try overlapping reports, AI assistant permissions, advertiser isolation, deletion requests and exports."
      ],
      [
        "Trade-off",
        "The simulator uses a fixed synthetic audience and a known set of previous reports. That makes each decision reproducible and keeps the demo independent of live customer systems."
      ],
      [
        "Failure / risk",
        "An earlier report can change a release decision. Two large groups of 110 and 109 households can differ by a single known household."
      ],
      [
        "Control",
        "Check the distinct groups created by the releases. In this example, withhold a new report if any group has fewer than ten households. Hold requests for review when history is missing."
      ],
      [
        "Evidence",
        "The independent check matched 41 releases, 9 restricted responses, 44 blocks and 47 reviews with controls on. Another 141 cases simulated bypasses. Saved audit receipts can be replayed and checked against a trusted final SHA-256 digest."
      ],
      [
        "Business consequence",
        "An analyst can explain why a report was withheld and test an alternative before sharing it with an advertiser."
      ]
    ],
    "limit": "The examples use synthetic data and illustrative rules. They provide no guarantee of anonymity and do not represent any company’s internal systems."
  },
  {
    "id": "ads-measurement-lakehouse",
    "name": "Ads Measurement Lakehouse",
    "sector": "Data engineering · ad-supported streaming",
    "category": "Kafka to Apache Iceberg",
    "status": "Runs with pip · CI on Kafka, S3 and Spark",
    "summary": "Bill advertisers for what aired, through late, duplicate and out-of-order beacons, and prove an erasure on disk.",
    "proof": "7,212 impressions billed, 7,212 aired, through a simulated connected-TV outage and a consumer killed mid-batch.",
    "scope": "Synthetic beacons · every claim checked in CI",
    "repo": "https://github.com/TAM-DS/ads-measurement-lakehouse",
    "evidence": "https://github.com/TAM-DS/ads-measurement-lakehouse#readme",
    "evidenceLabel": "Read the phase-by-phase results",
    "problems": [
      "auditability",
      "resilience",
      "operations"
    ],
    "capabilities": [
      "reliability",
      "governance",
      "cloud"
    ],
    "stack": "Python · PyIceberg · DuckDB · Apache Iceberg · Kafka (Redpanda) · Avro schema registry · Iceberg REST catalog · S3 · Spark 3.5",
    "brief": [
      [
        "Pain point",
        "Connected TVs send beacons late, twice and out of order. Bill by arrival time and invoices go wrong; delete a viewer and the rows stay in old files."
      ],
      [
        "Architecture decision",
        "Partition by when the ad aired, publish through write-audit-publish branches, store Kafka offsets in Iceberg after the data, and close each day's invoice on the event-time watermark."
      ],
      [
        "Trade-off",
        "A Python pipeline anyone can run without a JVM, with Spark brought in on the same tables for merge-on-read deletes and native maintenance."
      ],
      [
        "Failure / risk",
        "A bad batch reaching billing; a crash double-counting; a late beacon editing a sent invoice; an erasure that only hides rows."
      ],
      [
        "Control",
        "SQL audits on a branch before publish; idempotent loads; immutable invoices with adjustments for late data; erasure proven by reading every Parquet file and manifest on disk."
      ],
      [
        "Evidence",
        "A corrupted batch never reached main. After a mid-batch crash, every beacon landed once and invoices matched what aired, with the same numbers against real Kafka. A merge-on-read delete left a viewer in 9 data files until Spark's maintenance removed every trace."
      ],
      [
        "Business consequence",
        "Billing an advertiser can trust, and a privacy erasure a regulator can be shown, built on the open table format that began at Netflix."
      ]
    ],
    "limit": "Synthetic beacon data. Kafka, the REST catalog, S3 and Spark run in CI; object storage there is an S3 emulator, not AWS S3. One consumer process. Pacing is a signal, not an ad server."
  },
  {
    "id": "bingebook",
    "name": "BingeBook",
    "sector": "Ad yield · live events",
    "category": "Internal prediction market",
    "status": "Interactive dashboard · no install · Python 3.11–3.13 tested",
    "summary": "Pool what sales, ad ops, marketing and a forecast agent know about tonight's audience, and flag a CPM-floor review before the last ad breaks sell too cheaply.",
    "proof": "300 of 300 settlements reconciled to the share; a 70% alert threshold kept 94% precision with a 12-minute median warning.",
    "scope": "Synthetic events · play money · every number reproducible from a seed",
    "repo": "https://github.com/TAM-DS/bingebook",
    "evidence": "https://tam-ds.github.io/bingebook/",
    "evidenceLabel": "Open the live dashboard",
    "problems": [
      "auditability",
      "operations",
      "authority"
    ],
    "capabilities": [
      "decisions",
      "governance",
      "reliability"
    ],
    "stack": "Python · LMSR market maker · DuckDB · Kafka (Redpanda) · hash-chained ledger · GitHub Actions",
    "brief": [
      [
        "Pain point",
        "A live event can draw a bigger audience than forecast, and the remaining ad breaks sell at yesterday's price."
      ],
      [
        "Architecture decision",
        "An LMSR market maker always quotes a price, so a thin internal market still works; the price becomes the forecast."
      ],
      [
        "Control",
        "Alerts are recommendations that stay pending until a named reviewer approves. Every trade, alert, approval and settlement lands in a hash-chained ledger."
      ],
      [
        "Evidence",
        "All 300 settlements reconciled and all 300 ledgers verified. Market forecast error was 13% below the average participant’s. At two minutes per review, replaying the 70% threshold yielded 63 timely reviews versus 22 at 80%, with four extra false alarms."
      ],
      [
        "Business consequence",
        "Ad operations can weigh the value of 41 extra timely reviews against the cost of four false alarms. A simulated reviewer retains authority over any price change."
      ]
    ],
    "limit": "Synthetic viewership and simulated participants. Play money only, simulated approval, no production storage or authentication."
  },
  {
    "id": "mandate",
    "name": "Mandate",
    "sector": "Ad sales · live sports · commercial clearance",
    "category": "Clearance engine for live-broadcast ad placements",
    "status": "60 tests · 40 evaluated requests · 12 originally held out",
    "summary": "Before a sponsor's spot runs in a live international broadcast, check it against contract exclusivity, regional ad rules, impression caps and brand-safety clauses, and answer CLEAR, BLOCK or REFUSE with the reason.",
    "proof": "40 of 40 correct, 0 false clears, 7 of 7 refusals when evidence was missing or conflicting. Vector-only RAG over the same facts: 24 of 40, with 14 false clears and no refusals.",
    "scope": "Fictional brands, contracts and rules · 40 hand-labeled requests plus one separate regression case",
    "repo": "https://github.com/TAM-DS/mandate",
    "evidence": "https://github.com/TAM-DS/mandate#results",
    "evidenceLabel": "Review results and limitations",
    "problems": [
      "authority",
      "auditability",
      "operations"
    ],
    "capabilities": [
      "governance",
      "decisions",
      "reliability"
    ],
    "stack": "Python · DuckDB · Ladybug graph (Cypher) · local vector search · MCP · hash-chained receipts · GitHub Actions",
    "brief": [
      [
        "Pain point",
        "Before a spot airs, legal, finance and ad ops have to confirm exclusivity, regional rules, caps and brand safety. The answers sit in contracts, rules tables and transcripts, and the contract names a region, not the city the match is in."
      ],
      [
        "Architecture decision",
        "Each question goes to the store that answers it exactly: SQL for caps and rule times, a Cypher graph for exclusivity across territories and parent companies, vector search for clause text. A fixed router picks the store; no model chooses the route."
      ],
      [
        "Control",
        "Missing or conflicting evidence triggers a refusal unless a rule already blocks the spot. A separate count and final hash let the server detect a missing receipt and stop new clearances."
      ],
      [
        "Evidence",
        "40 of 40 on hand-labeled requests, 12 of 12 held out. Plain RAG over the same facts scored 24 of 40 with 14 false clears, and 30 of 40 even when reading half the corpus. It could never refuse."
      ],
      [
        "Business consequence",
        "Ad operations can trace each decision to its evidence and route unresolved cases to a person. All checks run locally without model calls."
      ]
    ],
    "limit": "One author created the fictional data, labels and engine. The original scuffle case now blocks the spot and stays outside the 40 scored requests. Brand safety still depends on vocabulary and may miss unfamiliar wording. Receipt verification assumes a trusted checkpoint."
  },
  {
    "id": "firstsync",
    "name": "FirstSync",
    "sector": "Enterprise onboarding",
    "category": "Enterprise onboarding",
    "status": "Static demo · CI-tested",
    "summary": "Bring customer data into a B2B product through reviewed mappings, dry-runs and controlled migration.",
    "proof": "Baseline and model evaluations; hash-bound approvals; idempotent migration and sync.",
    "scope": "Synthetic orgs · real engine output",
    "repo": "https://github.com/TAM-DS/firstsync",
    "evidence": "https://tam-ds.github.io/firstsync/",
    "evidenceLabel": "Try the demo",
    "problems": [
      "delivery",
      "authority",
      "resilience"
    ],
    "capabilities": [
      "experience",
      "governance",
      "reliability"
    ],
    "stack": "Python · Claude · MCP · FastAPI · SQLite · Fly.io",
    "brief": [
      [
        "Pain point",
        "Enterprise onboarding stalls on data mapping, access gaps and approval coordination."
      ],
      [
        "Architecture decision",
        "Let Claude inspect and propose; use deterministic validation and human approval before migration."
      ],
      [
        "Control",
        "Bind approval to proposal hashes. Repeated migrations upsert rather than duplicate records."
      ],
      [
        "Evidence",
        "Committed model evaluations compare against a name-matching baseline. The portal exposes the review-to-migration flow."
      ],
      [
        "Business consequence",
        "Make onboarding blockers visible before data moves."
      ]
    ],
    "limit": "No customers. Hosted demo uses synthetic orgs and precomputed model proposals; downstream engines run server-side. Salesforce REST validation is mocked, not a live-org proof."
  },
  {
    "id": "arbiter-mcp",
    "name": "Arbiter-MCP",
    "sector": "AI cost control · coding agents",
    "category": "MCP sub-task router",
    "status": "80 offline tests · two live runs on a laptop",
    "summary": "Hand routine coding subtasks to a free local model, keep hard ones with the frontier agent, and return only output that passes static checks.",
    "proof": "Routing rules: 95% correct vs. a 40% size-only baseline. Live on qwen2.5-coder:7b: 23 of 28 local outputs passed, all 5 rejections justified, about 2 seconds each at $0 API spend.",
    "scope": "Hand-labeled eval set · every live output reviewed by hand",
    "repo": "https://github.com/TAM-DS/arbiter-MCP",
    "evidence": "https://github.com/TAM-DS/arbiter-MCP#results",
    "evidenceLabel": "Read the results, misses included",
    "problems": [
      "operations",
      "authority",
      "auditability"
    ],
    "capabilities": [
      "governance",
      "decisions",
      "reliability"
    ],
    "stack": "Python · MCP · Ollama · Rust (PyO3) policy gate · hash-chained receipts · GitHub Actions",
    "brief": [
      [
        "Pain point",
        "Coding agents spend frontier tokens on boilerplate: unit tests, docstrings, renames."
      ],
      [
        "Architecture decision",
        "An MCP tool classifies each subtask with explainable rules and sends only routine work to a model on the same machine. It never calls a paid API."
      ],
      [
        "Control",
        "A policy gate flags secrets and personal data, and static checks reject output that changes behavior, copies the code under test or leaks a secret. Model output is never executed."
      ],
      [
        "Evidence",
        "The first live run scored 28 of 28 and was hollow. A hand review found 8 problems; checks built from them gave 23 of 28 on the next run, with every rejection justified."
      ],
      [
        "Business consequence",
        "Lower token spend where the input is short and the output is long, with a receipt for every routing decision. Savings are counted net of the tokens the host spends handing work off."
      ]
    ],
    "limit": "A 40-task eval set labeled by the builder. Static checks can't catch a wrong expected value in a generated test. Large inline payloads cost more to hand off than they save, until file-path handoff lands. Savings stay unpriced until current rates are configured."
  },
  {
    "id": "jackline",
    "name": "Jackline",
    "sector": "Agent runtime governance",
    "category": "Authority at the tool-call boundary",
    "status": "Self-hosted runtime reference",
    "summary": "Check scoped authority, policy, review and budgets before an integrated agent tool call executes.",
    "proof": "Ed25519 reviewer approvals, durable execution intent and a signed ledger; implemented DEALForce release integration and DeadBolt CI scanning.",
    "scope": "Single-host runtime · local release integration",
    "repo": "https://github.com/TAM-DS/jackline",
    "evidence": "https://github.com/TAM-DS/jackline/blob/main/docs/enforcement.md",
    "evidenceLabel": "Read the enforcement contract",
    "problems": [
      "authority",
      "auditability",
      "resilience"
    ],
    "capabilities": [
      "governance",
      "reliability"
    ],
    "stack": "Python · TOML policy · MCP stdio proxy · Ed25519 approvals · HMAC ledger",
    "brief": [
      [
        "Pain point",
        "Agent capability can exceed task authority, while retries, weak approval identity and missing execution evidence compound the risk."
      ],
      [
        "Architecture decision",
        "Route tool and bounded model calls through a governed session with scoped grants, deterministic rules, approvals, budgets and a signed decision ledger."
      ],
      [
        "Trade-off",
        "Single-host local storage supports inspectable coordination; distributed operation and SSO / KMS integrations remain roadmap work."
      ],
      [
        "Failure / risk",
        "A crash after invocation can leave the business outcome unknown. Direct calls can bypass the integration boundary."
      ],
      [
        "Control",
        "Persist intent before invocation, return uncertain outcomes without automatic retry, verify separately signed reviewer decisions and recheck authority after review."
      ],
      [
        "Evidence",
        "The standalone scripted demo records denied calls, throttling and budget halt. DEALForce integrates separately signed reviewer decisions for exact-document release, with screenshots of expiry denial, successful revision 2 release and stale revision 1. Jackline’s CI runs the published DeadBolt Action."
      ],
      [
        "Business consequence",
        "Give an operator an inspectable decision boundary while preserving the difference between an attempted call and a verified business outcome."
      ]
    ],
    "limit": "Only integrated calls are governed; this is not an OS sandbox. Model spend bounds require accurate prices and provider-enforced request bounds. The offline demo model and approvals are scripted. Destination idempotency is required for exactly-once business effects; external anchors are needed for tail-truncation detection."
  },
  {
    "id": "clearline",
    "name": "Clearline",
    "sector": "Financial services & governed retrieval",
    "category": "Advisor knowledge layer with per-advisor access",
    "status": "Synthetic reference implementation of a delivered client build",
    "summary": "Turn advisors' texts, voicemails and documents into cited pre-call briefs without exposing one client's records to another advisor.",
    "proof": "0 records from other advisors' clients and 0 personal data in the index, against 9 and 5 for a naive single index, with the same 15 / 15 expected records found; 21 tests in CI.",
    "scope": "Synthetic advisors, clients, texts and voicemails · offline stand-ins for the models",
    "repo": "https://github.com/TAM-DS/clearline",
    "evidence": "https://github.com/TAM-DS/clearline#results",
    "evidenceLabel": "Inspect governed vs. naive",
    "problems": [
      "authority",
      "auditability",
      "delivery"
    ],
    "capabilities": [
      "governance",
      "decisions"
    ],
    "stack": "Python · pre-filtered vector retrieval (Pinecone in production) · AWS ingestion, GCP orchestration · OpenAI extraction, Claude synthesis · zero runtime dependencies",
    "brief": [
      [
        "Pain point",
        "Client context sat in text threads, voicemails and approved documents no one could search, so advisors spent hours preparing for calls and missed follow-ups."
      ],
      [
        "Architecture decision",
        "Legal approves each record before ingestion, personal data is scrubbed before embedding, records are tagged by client, advisor and compliance tier, and retrieval is filtered by the advisor's entitlements before anything is scored."
      ],
      [
        "Trade-off",
        "A smaller corpus, limited to what legal approved, in exchange for a system holding only what the firm is willing to defend. Fast extraction and long-context drafting go to different models."
      ],
      [
        "Failure / risk",
        "One advisor seeing another's clients, personal data inside embeddings, garbled voicemail transcripts, prompt injection in a client text, and drafts that state things no record supports."
      ],
      [
        "Control",
        "Default-deny ingestion, a transcript-confidence threshold, an entitlement filter built from the advisor's client list rather than the question, citations checked against retrieved records, and no send step: only the advisor can approve a brief."
      ],
      [
        "Evidence",
        "The offline demo shows a legal exclusion, a dropped voicemail, five redactions, a flagged injection, a refused cross-client request and a restricted record visible only to compliance. The eval compares it with a naive single index."
      ],
      [
        "Business consequence",
        "Advisors prepare for calls from one cited brief, and compliance can see exactly what the system holds and who retrieved what."
      ]
    ],
    "limit": "Synthetic data, 22 records. Retrieval and models are offline stand-ins, so the eval shows the controls work, not retrieval quality at a firm's scale. It rebuilds the architecture of a client engagement and contains none of that client's code or data."
  },
  {
    "id": "cordon",
    "name": "Cordon",
    "sector": "AI security & incident response",
    "category": "Autonomous containment for hijacked agents",
    "status": "Synthetic reference implementation",
    "summary": "When an AI agent is hijacked, decide who may stop it and how fast: five agents investigate, a deterministic gate decides.",
    "proof": "11 / 11 required actions and 0 false containments across five offline scenarios, against 6 / 11 and 3 false for a single SIEM threshold rule; 34 tests in CI.",
    "scope": "Synthetic telemetry · simulated estate · offline and live Claude modes",
    "repo": "https://github.com/TAM-DS/cordon",
    "evidence": "https://github.com/TAM-DS/cordon#what-stops-it-from-going-wrong",
    "evidenceLabel": "Inspect the containment controls",
    "problems": [
      "authority",
      "auditability",
      "resilience"
    ],
    "capabilities": [
      "governance",
      "reliability"
    ],
    "stack": "Python · Claude Messages API tool loop · Haiku / Sonnet / Opus 5.5 · HMAC ledger · zero runtime dependencies",
    "brief": [
      [
        "Pain point",
        "A hijacked agent acts at machine speed with real credentials; waiting for a human to notice is too slow, and letting a model contain on its own is too risky."
      ],
      [
        "Architecture decision",
        "Triage, then forensics, identity and deception agents in parallel, then a lead, coordinating through a blackboard of cited findings. A deterministic policy gate, not a model, decides every action."
      ],
      [
        "Trade-off",
        "Reversible actions contain immediately but expire in 30 minutes unless confirmed; host isolation and account disablement wait for two named approvers, trading speed for safety where mistakes are costly."
      ],
      [
        "Failure / risk",
        "Instructions hidden in telemetry, hallucinated evidence, an agent or API failing mid-incident, and over-reaction to loud but legitimate activity."
      ],
      [
        "Control",
        "Untrusted text is redacted and enveloped and can never justify an action alone; citations must exist; forbidden actions are always denied; failed live agents fall back to the offline brain; every step is hash-chained and signed."
      ],
      [
        "Evidence",
        "The offline demo runs five scenarios with no API key, including a decoy and a ticket that tells Cordon to delete its own logs. Tampering with one ledger entry fails verification."
      ],
      [
        "Business consequence",
        "Contain a compromised agent in seconds without handing irreversible authority to a model, and leave a record an auditor can verify."
      ]
    ],
    "limit": "Synthetic telemetry and a simulated estate. The offline brain's rules were written alongside the scenarios, so its score shows the harness works, not judgment. Live Claude results are not yet published. Demo reviewer approvals are simulated."
  },
  {
    "id": "deadbolt",
    "name": "DeadBolt",
    "sector": "Developer security & AI agents",
    "category": "Secret and agent-authority scanning",
    "status": "Published GitHub Action",
    "summary": "Find leaked credentials and risky agent configurations before commit or build, with remediation kept under human control.",
    "proof": "Marketplace Action v0.1.0; 60 tests; 30 synthetic findings; used in Jackline’s CI.",
    "scope": "Offline core · Mac/Linux CLI · Linux CI",
    "repo": "https://github.com/TAM-DS/deadbolt",
    "evidence": "https://github.com/marketplace/actions/deadbolt-secret-agent-authority-scan",
    "evidenceLabel": "View Marketplace Action",
    "problems": [
      "authority",
      "auditability",
      "delivery"
    ],
    "capabilities": [
      "governance",
      "reliability"
    ],
    "stack": "Python · Git · MCP config auditing · SARIF · GitHub Actions",
    "brief": [
      [
        "Pain point",
        "Credentials and excessive agent permissions can leak through configs, deleted Git history, container layers and AI context files."
      ],
      [
        "Architecture decision",
        "Scan local artifacts offline, combine credential detection with MCP and agent checks, and estimate potential authority using deterministic rules."
      ],
      [
        "Trade-off",
        "Offline inspection keeps discovered credentials local, but cannot verify their validity or effective permissions against live services."
      ],
      [
        "Failure / risk",
        "An unreadable artifact can hide a secret; report metadata can leak one; a local approval chain can be rewritten."
      ],
      [
        "Control",
        "Report supported incomplete scans as errors, sanitize report metadata, hash remediation proposals, serialize approval writes and support a separately trusted ledger checkpoint. Never execute remediation."
      ],
      [
        "Evidence",
        "Published v0.1.0 Marketplace Action, 60 automated tests, Python 3.10–3.13 Linux CI and a synthetic demo with 30 findings. Text, JSON and SARIF outputs support local and CI review. Jackline’s CI invokes TAM-DS/deadbolt@v0.1.0 with fail-on: low."
      ],
      [
        "Business consequence",
        "Give engineers reviewable findings before code ships while keeping credential rotation and permission changes with a human operator."
      ]
    ],
    "limit": "Rule coverage is finite. Authority scores are estimates; effective access is unknown. Approver labels are not authenticated identity, and a local hash chain needs an independently retained head to detect full rewriting. Optional local-model HTTP behavior is tested with a synthetic server; actual model inference remains unverified."
  },
  {
    "id": "dealforce",
    "name": "DEALForce",
    "sector": "Capital markets & Texas energy",
    "category": "Evidence-linked ERCOT research",
    "status": "Research demo + governed local release",
    "summary": "Ask what could change an investment conclusion, recalculate the economics and require a fresh human review.",
    "proof": "Nine JavaScript model tests and 17 Python integration tests; recorded expired-approval denial and revision-bound release.",
    "scope": "Synthetic project economics · scripted roles",
    "repo": "https://github.com/TAM-DS/DEALForce",
    "evidence": "https://github.com/TAM-DS/DEALForce/blob/main/docs/visual-walkthrough.md",
    "evidenceLabel": "Explore the visual walkthrough",
    "problems": [
      "auditability",
      "operations",
      "delivery"
    ],
    "capabilities": [
      "decisions",
      "governance",
      "experience"
    ],
    "stack": "JavaScript · deterministic NPV / IRR · SHA-256 evidence records · static web UI · optional Python service · Jackline · Ed25519 reviewer signatures",
    "brief": [
      [
        "Pain point",
        "A polished investment narrative can hide which assumptions drive the conclusion and which evidence is still missing."
      ],
      [
        "Architecture decision",
        "Separate deterministic economics and evidence context from release authority. The optional local service freezes the brief and binds a reviewer signature to its exact hash and server revision."
      ],
      [
        "Trade-off",
        "Keep a keyless static demo for exploration; optional governed release needs a local Python service and separate reviewer keys. Live research agents, source ingestion and enterprise identity remain outside scope."
      ],
      [
        "Failure / risk",
        "A changed scenario can make an earlier sign-off stale; a source about market design can be mistaken for proof of project revenue."
      ],
      [
        "Control",
        "Verify evidence-record hashes, expose claim limits and require a fresh signed decision after revision changes. Jackline checks current authority and approval expiry before the release tool executes."
      ],
      [
        "Evidence",
        "Bluebonnet changes from $6.83m NPV / 12.3% IRR to −$5.14m / 8.5% under 35% realization and a 12-month delay. Nine model tests and 17 Python integration tests cover the modes. Recorded screenshots show an expired approval denied and revision 2 released while revision 1 is stale."
      ],
      [
        "Business consequence",
        "Let a reviewer see why the thesis changes and which commercial evidence is required before advancing diligence."
      ]
    ],
    "limit": "All projects and economics are synthetic; research roles are scripted. The keyless static demo retains unauthenticated browser-local review. Optional local governed mode uses separate reviewer keys and server revisions to authorize exact research-document release. No investment or trading authority, enterprise SSO or production deployment is claimed."
  },
  {
    "id": "signaldesk-acquisition-intelligence",
    "name": "SignalDesk",
    "sector": "Commercial AI & CRM",
    "category": "Commercial AI & CRM",
    "status": "Developer-org proof",
    "summary": "Turn OpenAI-powered company research into evidence-linked, human-reviewed decisions with bounded Salesforce access.",
    "proof": "Documented developer-org validation: two synthetic Leads, one blocked and one requiring review.",
    "scope": "Developer-org proof",
    "repo": "https://github.com/TAM-DS/signaldesk-acquisition-intelligence",
    "evidence": "https://github.com/TAM-DS/signaldesk-acquisition-intelligence/blob/main/docs/SALESFORCE_DEV_ORG_VALIDATION.md",
    "evidenceLabel": "Review Salesforce validation",
    "problems": [
      "delivery",
      "authority"
    ],
    "capabilities": [
      "experience",
      "governance"
    ],
    "stack": "Python · OpenAI Responses API · FastAPI · SQLAlchemy · SQLite · Salesforce REST · HTML/CSS/JavaScript",
    "brief": [
      [
        "Pain point",
        "Sales teams need useful company research without treating uncertain identity, weak evidence or CRM access as permission to contact someone."
      ],
      [
        "Architecture decision",
        "Separate company discovery, human review, lead creation and draft approval. Keep the Salesforce preview bounded and GET-only."
      ],
      [
        "Control",
        "Bind approval to the exact draft; revoke it after edits or new research. Persist Do Not Contact suppression and limit live research attempts."
      ],
      [
        "Evidence",
        "Developer-org validation assessed two synthetic Leads: one blocked and one requiring review. A separately documented acquisition-to-SDR handoff remained on evidence hold when contact identity could not be verified."
      ],
      [
        "Business consequence",
        "Make opportunities reviewable while preserving the ability to stop when evidence or authority is missing."
      ]
    ],
    "limit": "Local single-user reference application without authentication. Salesforce proof is a limited developer-operated run on synthetic Leads; automated provider tests are mocked. Citation provenance does not prove claim accuracy. Delivery is simulated; no autonomous CRM writes, production deployment or measured customer ROI."
  },
  {
    "id": "agent-foundry",
    "name": "Agent Foundry",
    "sector": "Enterprise AI",
    "category": "Governed agents on AWS",
    "status": "Live AWS DEV proof",
    "summary": "An agent can become more capable without quietly becoming more powerful.",
    "proof": "399 tests passed in the documented AWS DEV workflow.",
    "scope": "Verified AWS DEV lifecycle",
    "repo": "https://github.com/TAM-DS/agent-foundry",
    "evidence": "https://github.com/TAM-DS/agent-foundry/actions/runs/35525913401",
    "evidenceLabel": "Review the AWS proof",
    "problems": [
      "authority",
      "auditability",
      "delivery"
    ],
    "capabilities": [
      "governance",
      "cloud",
      "reliability"
    ],
    "stack": "Python 3.13 · AWS IAM / S3 · GitHub OIDC · Terraform · SQLite",
    "brief": [
      [
        "Pain point",
        "Agent evaluation, deployment, and tool access can accidentally become permission to operate."
      ],
      [
        "Architecture decision",
        "Separate capability, identity, deployment evidence, runtime grants, and tool authorization into deterministic boundaries."
      ],
      [
        "Trade-off",
        "A deliberately narrow AWS footprint proves the control model without hiding it inside a large platform."
      ],
      [
        "Failure / risk",
        "A successful API call can misrepresent deployment; policy-permitted tools can acquire authority that was never granted."
      ],
      [
        "Control",
        "Bind approval to the exact artifact. Independently retrieve evidence. Verify S3 bytes before issuing bounded runtime authority."
      ],
      [
        "Evidence",
        "The recorded CI workflow passed 399 tests, completed the AWS DEV lifecycle, allowed files/read, and denied ungranted search/query."
      ],
      [
        "Business consequence",
        "Creates a reviewable path for increasing agent capability while keeping consequential permissions explicit."
      ]
    ],
    "limit": "AWS DEV proof, not a customer-production system. TEST and PROD identities remain permissionless; approver authentication is external to v1."
  },
  {
    "id": "databricks-ai-ready-lakehouse",
    "name": "Databricks AI-Ready Lakehouse",
    "sector": "Data engineering",
    "category": "Data engineering",
    "status": "Databricks reference run",
    "summary": "Turn raw shipment data into traceable Gold data products with explicit quality gates.",
    "proof": "Documented serverless job: 1,260 synthetic records; 60 quarantined; Unity Catalog lineage observed.",
    "scope": "Databricks reference run",
    "repo": "https://github.com/TAM-DS/databricks-ai-ready-lakehouse",
    "evidence": "https://github.com/TAM-DS/databricks-ai-ready-lakehouse#readme",
    "evidenceLabel": "Inspect the evidence",
    "problems": [
      "delivery",
      "auditability",
      "operations"
    ],
    "capabilities": [
      "cloud",
      "reliability",
      "decisions"
    ],
    "stack": "Python · Spark SQL · PySpark · Delta Lake · Unity Catalog · Gradio · MCP",
    "brief": [
      [
        "Pain point",
        "AI answers depend on data with known quality, meaning and lineage."
      ],
      [
        "Architecture decision",
        "Separate Bronze, Silver and Gold; quarantine invalid records with reasons."
      ],
      [
        "Evidence",
        "Successful serverless job, table-level lineage screenshots and read-only MCP smoke-test evidence."
      ],
      [
        "Business consequence",
        "Expose quality issues before downstream users rely on the data."
      ]
    ],
    "limit": "Synthetic data; one documented managed job. Local interfaces read CSV exports, not a live Databricks connection. Fine-grained access enforcement was not tested."
  },
  {
    "id": "ai-infra-command-tower-finops",
    "name": "AI Infrastructure Intelligence",
    "sector": "Infrastructure economics",
    "category": "Infrastructure economics",
    "status": "Modeled FinOps reference",
    "summary": "Connect cloud spend, GPU usage and AI cost assumptions to executive decisions.",
    "proof": "Reproducible synthetic metrics with separate historical and operational evidence windows.",
    "scope": "Modeled FinOps reference",
    "repo": "https://github.com/TAM-DS/ai-infra-command-tower-finops",
    "evidence": "https://github.com/TAM-DS/ai-infra-command-tower-finops#readme",
    "evidenceLabel": "Inspect the evidence",
    "problems": [
      "operations",
      "auditability"
    ],
    "capabilities": [
      "cloud",
      "decisions"
    ],
    "stack": "Python · Streamlit · Plotly · AWS / GCP cost models",
    "brief": [
      [
        "Pain point",
        "Leaders need to distinguish measured costs from assumptions and potential savings."
      ],
      [
        "Architecture decision",
        "Reconcile spend and isolate token-cost scenarios from historical cloud billing."
      ],
      [
        "Control",
        "Preserve metric lineage, assumptions and separate time windows."
      ],
      [
        "Business consequence",
        "Support informed infrastructure investment and optimization decisions."
      ]
    ],
    "limit": "Fully synthetic data. Budget variance is not realized savings; token costs are what-if inputs. No cloud remediation or purchasing actions."
  },
  {
    "id": "agentic-rag-voice-intelligence-platform",
    "name": "Agentic RAG & Voice Intelligence",
    "sector": "Knowledge & voice workflows",
    "category": "Knowledge & voice workflows",
    "status": "Low-code architecture case",
    "summary": "Connect maintained business knowledge to retrieval, conversation and voice through managed services.",
    "proof": "Architecture documentation for n8n, OpenAI, Supabase and ElevenLabs integration.",
    "scope": "Low-code architecture case",
    "repo": "https://github.com/TAM-DS/agentic-rag-voice-intelligence-platform",
    "evidence": "https://github.com/TAM-DS/agentic-rag-voice-intelligence-platform#readme",
    "evidenceLabel": "Inspect the evidence",
    "problems": [
      "delivery",
      "operations"
    ],
    "capabilities": [
      "experience",
      "decisions"
    ],
    "stack": "n8n · OpenAI · Supabase / pgvector · ElevenLabs · Google Drive",
    "brief": [
      [
        "Pain point",
        "Organizational knowledge is difficult to keep current and make accessible."
      ],
      [
        "Architecture decision",
        "Compose managed services; separate knowledge ingestion, retrieval, reasoning and voice."
      ],
      [
        "Trade-off",
        "Managed services reduce custom implementation while introducing vendor and integration dependencies."
      ],
      [
        "Business consequence",
        "Help domain experts maintain knowledge in familiar tools and make it accessible conversationally."
      ]
    ],
    "limit": "Architecture documentation, not a standalone custom-code application. Client outcome claims require their own measurement context; this repository does not independently establish causality."
  },
  {
    "id": "monster-heavy",
    "name": "Monster Heavy",
    "sector": "Capital Markets",
    "category": "Durable execution boundary",
    "status": "Paper-only reference",
    "summary": "Human authority survives retries, policy drift, concurrency, and worker failure.",
    "proof": "Release acceptance evidence covers AC-01 through AC-30.",
    "scope": "PostgreSQL-backed paper execution",
    "repo": "https://github.com/TAM-DS/monster-heavy",
    "evidence": "https://github.com/TAM-DS/monster-heavy/blob/main/docs/PHASE5_RELEASE.md",
    "evidenceLabel": "Inspect failure behavior",
    "problems": [
      "authority",
      "resilience"
    ],
    "capabilities": [
      "governance",
      "reliability"
    ],
    "stack": "Python · PostgreSQL · FastAPI · Docker · GitHub Actions",
    "brief": [
      [
        "Pain point",
        "An approved proposal can become unsafe when evidence ages, policy changes, or execution is retried."
      ],
      [
        "Architecture decision",
        "Put current policy, fresh evidence, locks, the paper consequence, and durable evidence inside one authoritative execution boundary."
      ],
      [
        "Trade-off",
        "PostgreSQL transactions and leases add operational complexity to make recovery and replay explicit."
      ],
      [
        "Failure / risk",
        "A worker dies around commit, two requests race, or a compensation erases the original decision."
      ],
      [
        "Control",
        "Atomically commit or durably reject. Reclaim expired leases. Return the prior result on replay. Treat compensation as a new approved action."
      ],
      [
        "Evidence",
        "Release validation includes independent database connections, real process-death tests, concurrency, compensation, metrics, and Docker-backed CI."
      ],
      [
        "Business consequence",
        "Demonstrates how a consequential workflow can recover without duplicate execution or rewriting history."
      ]
    ],
    "limit": "Paper trading only. There is no broker integration or real-money path. Specified failure-case tests do not establish a production SLA; production identity remains outside v1 scope."
  },
  {
    "id": "ai-ready-data-platform",
    "name": "AI-Ready Data Platform",
    "sector": "Retail Analytics",
    "category": "Governed parallel collaboration",
    "status": "Live SDK path validated",
    "summary": "Parallel AI specialists contribute evidence without turning agreement into authority.",
    "proof": "35 tests passed; three live specialists; saved decisions replayed.",
    "scope": "Synthetic warehouse · bounded collaboration",
    "repo": "https://github.com/TAM-DS/ai-ready-data-platform",
    "evidence": "https://github.com/TAM-DS/ai-ready-data-platform/blob/main/docs/COLLABORATION.md#validation-scope",
    "evidenceLabel": "Inspect validation and scope",
    "problems": [
      "authority",
      "auditability",
      "operations",
      "resilience"
    ],
    "capabilities": [
      "governance",
      "reliability",
      "decisions"
    ],
    "stack": "Python · OpenAI Agents SDK · DuckDB · typed claims · deterministic controls",
    "brief": [
      [
        "Pain point",
        "A technically valid query or confident model claim can become the wrong financial truth when grain, time, meaning, or authority changes."
      ],
      [
        "Architecture decision",
        "Run Regional Sales, Customer Analytics, and Store Operations in parallel over scoped warehouse facts. Independently assess claims before constructing the review package."
      ],
      [
        "Trade-off",
        "Bounded application coordination keeps concurrency and authority inspectable. Specialists cannot recruit peers, execute arbitrary SQL, or authorize spending."
      ],
      [
        "Failure / risk",
        "An inflated revenue claim survives a join, current customer or region attributes become historical truth, or specialist agreement hides a conflict."
      ],
      [
        "Control",
        "Check values, grain, time, capability, and restrictions against approved facts. Withhold conflicting claims, bound retries, preserve failures, and replay decisions from captured evidence."
      ],
      [
        "Evidence",
        "35 tests passed on the M5 and in Ubuntu/macOS CI. Invalid fixtures block the $300 proposal with equivalent sequential and parallel decisions. One clean live SDK run used three concurrent specialists; local replay reported four accepted claims and zero blocked claims or conflicts."
      ],
      [
        "Business consequence",
        "Supported findings remain useful when another claim fails. Leaders can inspect which claims deserve reliance and where the decision must stop."
      ]
    ],
    "limit": "Synthetic warehouse evidence. The live result is one user-recorded clean run; the full artifact remains on the workstation. The demo stops at review with no spending authority. Fixture timings do not establish a live-model speedup, and a checksum is not an authenticated signature."
  },
  {
    "id": "capital-markets-research-desk",
    "name": "Capital Markets Research Desk",
    "sector": "Capital Markets & Energy",
    "category": "Streamlit research and holdout evaluation",
    "status": "Historical market research",
    "summary": "Connect bounded CrewAI research to historical evidence and a fixed-rule chronological holdout.",
    "proof": "45 tests; screenshots of the Massive-backed dashboard and CrewAI review.",
    "scope": "Historical evidence · fixed-rule evaluation",
    "repo": "https://github.com/TAM-DS/capital-markets-research-desk",
    "evidence": "https://github.com/TAM-DS/capital-markets-research-desk#application-screenshots",
    "evidenceLabel": "View application screenshots",
    "problems": [
      "authority",
      "auditability"
    ],
    "capabilities": [
      "governance",
      "decisions",
      "experience"
    ],
    "stack": "Python · Streamlit · Massive REST API · CrewAI · pandas · pytest",
    "brief": [
      [
        "Pain point",
        "A persuasive market thesis can hide weak provenance, unchecked claims, or a strategy that fails outside its development period."
      ],
      [
        "Architecture decision",
        "Separate historical market evidence and Python metrics from CrewAI interpretation. Evaluate a fixed SMA20 long/cash rule on the final chronological holdout with benchmark and modeled costs."
      ],
      [
        "Trade-off",
        "A transparent fixed rule makes evaluation inspectable; it is not an optimized strategy or proof of a profitable trading edge."
      ],
      [
        "Failure / risk",
        "Invalid prices, invented values, incorrect rankings, or omitted costs can mislead a reviewer."
      ],
      [
        "Control",
        "Validate market rows and identify Massive/cache/demo sources. Resolve short model references to exact evidence hashes; check structured values and rankings. Withhold failed reviews after a bounded correction attempt."
      ],
      [
        "Evidence",
        "45 automated tests with model kickoff mocked. User-recorded screenshots separately show Massive data and CrewAI research. The documented XLE holdout underperformed its benchmark after modeled costs."
      ],
      [
        "Business consequence",
        "Supports research with visible assumptions and contrary evidence before anyone considers execution."
      ]
    ],
    "limit": "Historical daily prices; price returns exclude dividends. Energy equities and ETFs are proxies, not ERCOT power or Henry Hub spot feeds. Structured checks do not establish narrative correctness or investment suitability. No broker or real-money execution. Evaluation omits financing, market impact, and point-in-time universe construction."
  },
  {
    "id": "investment-gems",
    "name": "Investment Gems",
    "sector": "Equities & Energy Exposure",
    "category": "Streamlit screening and research",
    "status": "Transparent historical screen",
    "summary": "Apply explicit momentum, volatility, and liquidity hurdles before asking CrewAI to challenge the evidence.",
    "proof": "43 tests; screenshots of screening rules and bounded CrewAI review.",
    "scope": "Selected equity/ETF universe · research only",
    "repo": "https://github.com/TAM-DS/energy-equity-investment-gems",
    "evidence": "https://github.com/TAM-DS/energy-equity-investment-gems#application-screenshots",
    "evidenceLabel": "View application screenshots",
    "problems": [
      "operations",
      "auditability"
    ],
    "capabilities": [
      "governance",
      "decisions",
      "experience"
    ],
    "stack": "Python · Streamlit · Massive REST API · CrewAI · pandas · pytest",
    "brief": [
      [
        "Pain point",
        "An attractive investment narrative can conceal the screening criteria and the reasons to reject it."
      ],
      [
        "Architecture decision",
        "Calculate historical metrics in Python and expose configurable screening hurdles. Keep CrewAI interpretation separate from the deterministic screen."
      ],
      [
        "Trade-off",
        "A small selected equity/ETF universe and visible rules support inspection; they do not provide comprehensive investment discovery or suitability assessment."
      ],
      [
        "Failure / risk",
        "The model invents a metric, misranks securities, changes an evidence identifier, or treats price return as total return."
      ],
      [
        "Control",
        "Retain provenance and evidence hashes, resolve short references through an exact map, and independently validate structured values and rankings. Failed drafts remain withheld; narrative meaning requires human review."
      ],
      [
        "Evidence",
        "43 automated tests cover market validation, screening, review checks, and UI behavior with model kickoff mocked. User-recorded screenshots separately show Massive data, screening outcomes, and CrewAI review."
      ],
      [
        "Business consequence",
        "Makes a research shortlist and its rejection reasons explainable."
      ]
    ],
    "limit": "Historical daily prices; price returns exclude dividends. Energy equities and ETFs are proxies, not ERCOT power or Henry Hub spot feeds. Structured checks do not establish narrative correctness or investment suitability. No broker or real-money execution. REVIEW is a research status, not a buy recommendation."
  },
  {
    "id": "paper-trading-floor",
    "name": "Paper Trading Floor",
    "sector": "Energy & Capital Markets",
    "category": "Streamlit governed paper ledger",
    "status": "Persistent local paper simulation",
    "summary": "Separate AI research from local human confirmation, independent account checks, and persistent simulated fills.",
    "proof": "57 tests; screenshots show simulated cash and positions retained across restarts.",
    "scope": "SQLite paper ledger · historical-price fills",
    "repo": "https://github.com/TAM-DS/paper-trading-floor",
    "evidence": "https://github.com/TAM-DS/paper-trading-floor#application-screenshots",
    "evidenceLabel": "View application screenshots",
    "problems": [
      "authority",
      "operations"
    ],
    "capabilities": [
      "governance",
      "decisions",
      "experience"
    ],
    "stack": "Python · Streamlit · Massive REST API · CrewAI · SQLite · legacy stdio MCP fixtures",
    "brief": [
      [
        "Pain point",
        "Research must not quietly become execution authority, and repeated submissions must not duplicate a simulated fill."
      ],
      [
        "Architecture decision",
        "Keep CrewAI agents without order tools. Bind a paper ticket to its terms and require explicit local confirmation before the SQLite book records a fill."
      ],
      [
        "Trade-off",
        "Historical closing prices and a local ledger make simulation inspectable; they are not executable venue quotes or authenticated enterprise approval."
      ],
      [
        "Failure / risk",
        "Ticket terms change, account limits are bypassed, a duplicate is submitted, or a restart loses the book."
      ],
      [
        "Control",
        "Independently check the ticket digest, evidence, symbol, quantity, cash, positions, and limits. A unique ticket ID and SQLite transaction reject duplicate fills."
      ],
      [
        "Evidence",
        "57 automated tests cover market, research, dashboard, book, and retained legacy behavior with model kickoff mocked. User-recorded screenshots separately show Massive data and the persistent simulated ledger."
      ],
      [
        "Business consequence",
        "Makes authorization and account consequences visible while keeping research separated from real trading venues."
      ]
    ],
    "limit": "Historical daily prices; price returns exclude dividends. Energy equities and ETFs are proxies, not ERCOT power or Henry Hub spot feeds. Structured checks do not establish narrative correctness or investment suitability. No broker or real-money execution. Reviewer labels are not authenticated identity. The local ledger is not immutable enterprise audit storage. Separate stdio MCP examples remain synthetic legacy fixtures."
  },
  {
    "id": "ballast",
    "name": "BALLAST",
    "sector": "Supply Chain",
    "category": "Governed operations decisions",
    "status": "Synthetic prototype",
    "summary": "Compare energy and semiconductor supply-chain risks while keeping operational decisions with people.",
    "proof": "Unapproved disruptive actions are denied by the policy gate.",
    "scope": "Synthetic lanes and simulated actions",
    "repo": "https://github.com/TAM-DS/ballast",
    "evidence": "https://github.com/TAM-DS/ballast#the-decision-boundary",
    "evidenceLabel": "Inspect the decision boundary",
    "problems": [
      "operations",
      "authority"
    ],
    "capabilities": [
      "decisions",
      "governance",
      "experience"
    ],
    "stack": "Python · Gradio · SQLite · deterministic risk scoring · pytest",
    "brief": [
      [
        "Pain point",
        "A supply-chain risk score can be mistaken for permission to change bookings, sourcing, or contracts."
      ],
      [
        "Architecture decision",
        "Separate explainable risk scoring, what-if scenarios, mitigation proposals, explicit approval, and simulated execution."
      ],
      [
        "Trade-off",
        "Deterministic scoring exposes risk drivers clearly; it does not claim trained predictive accuracy."
      ],
      [
        "Failure / risk",
        "A hypothetical disruption is treated as observed reality, or an unapproved reroute becomes an operational change."
      ],
      [
        "Control",
        "Label scenarios and results as synthetic or simulated. Require approval for disruptive actions and preserve local audit events."
      ],
      [
        "Evidence",
        "Repository scenarios demonstrate denied unapproved reroutes and dual-source actions; approved actions return explicitly simulated queueing results."
      ],
      [
        "Business consequence",
        "Gives operations leaders a way to compare responses while keeping operational commitments under human control."
      ]
    ],
    "limit": "No production bookings or contracts change. Approval is a demo Boolean, not identity-verified authorization; tenant-scoped retrieval is not production tenant-security isolation."
  },
  {
    "id": "aegis-evidence",
    "name": "AEGIS Evidence",
    "sector": "Cybersecurity Assurance",
    "category": "Inspectable AI assurance",
    "status": "Replayable workpaper",
    "summary": "Governance claims become evidence you can inspect, challenge, and replay.",
    "proof": "Deterministic evidence ZIP with an independent SHA-256 checksum.",
    "scope": "Indicative assurance demonstration",
    "repo": "https://github.com/TAM-DS/aegis-evidence",
    "evidence": "https://github.com/TAM-DS/aegis-evidence#what-you-get",
    "evidenceLabel": "Inspect the evidence pack",
    "problems": [
      "auditability"
    ],
    "capabilities": [
      "governance",
      "decisions"
    ],
    "stack": "Python · Streamlit · YAML control catalog · pytest",
    "brief": [
      [
        "Pain point",
        "A governance declaration can sound complete while important control gaps remain unresolved."
      ],
      [
        "Architecture decision",
        "Separate deterministic classification, control statuses, challenge findings, human acceptance, and the complete frozen evidence archive."
      ],
      [
        "Trade-off",
        "A bounded catalog makes one simulated SOC workflow inspectable; mappings remain indicative diligence aids."
      ],
      [
        "Failure / risk",
        "Human acceptance falsely closes a partial control, or a stable decision digest is mistaken for the checksum of the full archive."
      ],
      [
        "Control",
        "Only eligible declarations can be accepted. Partial and missing controls remain open. Hash the full ZIP separately from the decision state."
      ],
      [
        "Evidence",
        "The default fixture retains classification and deployer-monitoring gaps. Identical inputs and acceptance state produce byte-identical ZIPs."
      ],
      [
        "Business consequence",
        "Supports a defensible review conversation by preserving both accepted evidence and unresolved risk."
      ]
    ],
    "limit": "A demonstration workpaper, not an audit certification or a determination of legal compliance. Declared capabilities are not independently verified enterprise controls."
  },
  {
    "id": "guardrails-mcp",
    "name": "GuardRails-MCP",
    "sector": "Published MCP tooling",
    "category": "Published MCP tooling",
    "status": "Published local prototype",
    "summary": "Compare prompt changes against labeled cases and retain release-review evidence.",
    "proof": "PyPI v0.1.1 and an official MCP Registry record linked from the repository.",
    "scope": "Published local prototype",
    "repo": "https://github.com/TAM-DS/guardrails-mcp",
    "evidence": "https://github.com/TAM-DS/guardrails-mcp#readme",
    "evidenceLabel": "Inspect the evidence",
    "problems": [
      "auditability",
      "delivery"
    ],
    "capabilities": [
      "governance",
      "reliability"
    ],
    "stack": "Python · MCP · OpenAI · prompt regression evaluation",
    "brief": [
      [
        "Pain point",
        "Prompt changes can ship without reproducible regression evidence."
      ],
      [
        "Control",
        "Bounded runs, prompt and suite hashes, deterministic checks and separate provider-error reporting."
      ],
      [
        "Business consequence",
        "Give a human reviewer evidence for a release decision."
      ]
    ],
    "limit": "Six fictional cases; local records are editable. Registry listing is not security certification. No deployment authority or automated email."
  }
];
