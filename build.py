"""Regenerate the three-page professional evidence site for GitHub Pages."""
from pathlib import Path
import json
import hashlib
from email.utils import format_datetime
from datetime import date, datetime, timezone
from html import escape
from xml.etree import ElementTree as ET

LLMS_DATE = 'December 18, 2026'
ROOT = Path(__file__).parent
ASSET_VERSION = hashlib.sha256(b''.join(
    ROOT.joinpath(name).read_bytes()
    for name in ('styles.css', 'projects.js', 'explorer.js')
)).hexdigest()[:12]
ORIGIN = 'https://tam-ds.github.io'
PUBLIC_IDENTITY = ORIGIN + '/'
PROFILE_DESCRIPTION = (
    "Tracy Manning is a Data and AI Solutions Engineer in Austin, Texas. "
    "Explore her work in technical pre-sales, AI governance and ad measurement."
)
PERSON = {
    '@context': 'https://schema.org', '@type': 'Person',
    '@id': PUBLIC_IDENTITY + '#person', 'name': 'Tracy Anne Griffin Manning',
    'alternateName': 'Tracy Manning', 'jobTitle': 'Data and AI Solutions Engineer',
    'description': PROFILE_DESCRIPTION,
    'url': ORIGIN + '/', 'email': 'mailto:tmanning@post.harvard.edu',
    'homeLocation': {'@type': 'Place', 'name': 'Austin, Texas, United States'},
    'worksFor': {'@type': 'Organization', 'name': 'Apex AI|ML Engineering LLC'},
    'alumniOf': {'@type': 'CollegeOrUniversity', 'name': 'Harvard University'},
    'sameAs': ['https://github.com/TAM-DS', 'https://www.linkedin.com/in/tracymanning', 'https://x.com/AgenticArch1', PUBLIC_IDENTITY],
    'knowsAbout': ['Ad measurement', 'Technical pre-sales', 'Apache Kafka', 'Apache Iceberg', 'Data engineering', 'SQL', 'PySpark', 'Databricks', 'Forward-deployed delivery', 'Technical sales', 'Agentic AI architecture', 'AI governance', 'Enterprise AI', 'AWS', 'Google Cloud', 'Python', 'Cloud architecture', 'Evidence architecture', 'Infrastructure as code', 'Human authorization', 'AI transformation'],

}

FAVICON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" rx="4" fill="#F5A524"/><path d="M9 11h22v4h-9v16h-4V15H9z" fill="#0B1020"/></svg>'
from urllib.parse import quote
ICON_URL = 'data:image/svg+xml,' + quote(FAVICON, safe='')

def header(active):
    links = [('index.html', 'Perspective', 'home'), ('evidence.html', 'Evidence', 'evidence'), ('approach.html', 'Approach', 'approach'), ('insights.html', 'Insights', 'insights')]
    nav = ''.join(f'<a href="{href}"' + (' aria-current="page"' if key == active else '') + f'>{name}</a>' for href, name, key in links)
    return f'''<a class="skip" href="#main">Skip to content</a>
    <header class="header"><div class="wrap nav"><a class="identity" href="index.html" aria-label="Tracy Anne Griffin Manning home"><span class="mark" aria-hidden="true">T</span><span>Tracy Anne Griffin Manning<small>Data &amp; AI Solutions Engineering · Austin, Texas</small></span></a><nav class="nav-links" aria-label="Main navigation">{nav}</nav></div></header>'''

def footer():
    return '''<footer class="footer"><div class="wrap footer-row"><span>Tracy Anne Griffin Manning · Austin, Texas</span><nav class="footer-links" aria-label="Professional links"><a href="https://github.com/TAM-DS" target="_blank" rel="noopener noreferrer">GitHub<span class="visually-hidden"> (opens in a new tab)</span></a><a href="https://www.linkedin.com/in/tracymanning" target="_blank" rel="noopener noreferrer">LinkedIn<span class="visually-hidden"> (opens in a new tab)</span></a><a href="mailto:tmanning@post.harvard.edu">Email</a><a href="https://x.com/AgenticArch1" target="_blank" rel="noopener noreferrer">X<span class="visually-hidden"> (opens in a new tab)</span></a><a href="llms.txt">llms.txt</a></nav></div></footer>'''

RSS_LINK = '<link rel="alternate" type="application/rss+xml" title="Tracy Manning • Insights" href="/feed.xml">'


def page(filename, title, desc, active, body, scripts='', article=None):
    extra = ''
    kind = 'website'
    if article:
        kind = 'article'
        data = json.dumps(article, ensure_ascii=False).replace('<', r'\u003c')
        extra = f'<script type="application/ld+json">{data}</script>'
    # Preserve the curated layout through an explicit source template.
    if filename == 'index.html':
        template = ROOT.joinpath("templates/index.html").read_text(encoding="utf-8")
        template = template.replace("{{RSS_LINK}}", RSS_LINK)
        template = template.replace("{{PERSON_JSON}}", person_json()).replace(
            "{{PROFILE_DESCRIPTION}}", escape(PROFILE_DESCRIPTION))
        ROOT.joinpath(filename).write_text(template.replace("{{ASSET_VERSION}}", ASSET_VERSION).replace("{{PROJECT_COUNT}}", str(len(PROJECTS))), encoding="utf-8")
        return
    path = '/' if filename == 'index.html' else '/' + filename
    for asset in ('projects.js', 'explorer.js'):
        scripts = scripts.replace(f'src="{asset}"', f'src="{asset}?v={ASSET_VERSION}"')
    ROOT.joinpath(filename).write_text(f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="dark"><meta name="theme-color" content="#0B1020"><meta name="robots" content="index, follow"><title>{title}</title><meta name="description" content="{desc}"><link rel="canonical" href="{ORIGIN}{path}"><meta property="og:type" content="{kind}"><meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:url" content="{ORIGIN}{path}"><link rel="icon" type="image/svg+xml" href="{ICON_URL}"><link rel="stylesheet" href="styles.css?v={ASSET_VERSION}"><script type="application/ld+json">{person_json()}</script>{extra}{RSS_LINK}{scripts}</head><body>{header(active)}{body}{footer()}</body></html>''')

PROJECTS = json.loads(ROOT.joinpath('projects.js').read_text().split('=', 1)[1].strip().rstrip(';'))
FEATURED = PROJECTS[:11]
PERSON['subjectOf'] = [
    {'@type': 'SoftwareSourceCode', 'name': p['name'], 'url': p['repo'],
     'codeRepository': p['repo'], 'author': {'@id': PERSON['@id']},
     'description': p['summary'] + ' ' + p['limit']}
    for p in FEATURED
]


def person_json():
    return json.dumps(PERSON, ensure_ascii=False).replace('<', r'\u003c')


# Homepage source: templates/index.html.
home = ''

evidence = '''<main id="main"><div class="wrap"><div class="page-intro"><span class="eyebrow">Selected systems / Architecture in evidence</span><h1>Start with the business problem.</h1><p>How do you reconcile late ad impressions, protect household privacy or stop an AI agent from acting without approval? Explore Tracy Manning’s engineering projects by business problem. Each brief states what was demonstrated and where it stops.</p></div><section class="explorer" aria-label="Project evidence explorer"><noscript><div class="js-fallback">Interactive filters need JavaScript. You can still inspect the repositories: <a class="text-link" href="https://github.com/TAM-DS/capital-markets-research-desk">Research Desk</a>, <a class="text-link" href="https://github.com/TAM-DS/energy-equity-investment-gems">Investment Gems</a>, <a class="text-link" href="https://github.com/TAM-DS/paper-trading-floor">Paper Trading Floor</a>, <a class="text-link" href="https://github.com/TAM-DS/monster-heavy">Monster Heavy</a>, <a class="text-link" href="https://github.com/TAM-DS/aegis-evidence">AEGIS Evidence</a>, <a class="text-link" href="https://github.com/TAM-DS/ballast">BALLAST</a>, <a class="text-link" href="https://github.com/TAM-DS/ai-ready-data-platform">AI-Ready Data Platform</a>.</div></noscript><div class="explorer-tools"><div class="view-switch" role="group" aria-label="Explore evidence by"><button type="button" data-view="problem" aria-pressed="true">Business problem</button><button type="button" data-view="capability" aria-pressed="false">Capability</button></div><div class="filters" id="filters" role="group" aria-label="Filter by business problem"></div></div><p class="result-line" id="result-count" aria-live="polite" aria-atomic="true"></p><div class="project-grid" id="project-grid"></div><div class="js-fallback"><strong>FinOps evidence is modeled.</strong> Inspect the <a class="text-link" href="https://github.com/TAM-DS/infra-deal-room-finops/blob/main/docs/ASSUMPTIONS.md">scenario assumptions</a>, <a class="text-link" href="https://github.com/TAM-DS/infra-deal-room-finops/blob/main/docs/METRIC_LINEAGE.md">metric formulas</a>, and <a class="text-link" href="https://github.com/TAM-DS/infra-deal-room-finops/blob/main/src/infra_due_diligence/financial_model.py">financial model</a>. These figures are not delivered client savings.</div><p class="evidence-note">Each brief connects the pain point, architecture decision, trade-off, failure risk, control, evidence, and business consequence. Repository links lead to the implementation and its stated scope. Streamlit trading applications use historical observations with explicit demo and cache modes. Automated tests use mocked model kickoff; user-recorded screenshots separately demonstrate the applications. Scope limits appear in each brief.</p></section></div><dialog class="dialog" id="project-dialog" aria-labelledby="dialog-title"><div id="dialog-content"></div></dialog></main>'''

approach = '''<main id="main"><div class="wrap approach-lead"><div><span class="eyebrow">Architecture &amp; AI governance</span><h1>The model can reason.<br><em>The architecture decides.</em></h1><p class="intro">I design the boundaries around AI: who can approve, what evidence counts, when permissions expire, and how the system stays truthful when something fails.</p></div><aside class="principle-card"><span class="kicker">A design rule</span><span class="number">Evidence before state.</span><p>The system may be conservatively behind reality. It must never be optimistically ahead of it.</p><small>Approval is not deployment. Deployment is not runtime authority. An attempted action is not a verified result.</small></aside></div>
<section class="section"><div class="wrap questions"><div><span class="kicker">The questions that shape the design</span><h2>Judgment before a stack.</h2><p>I treat patterns as hypotheses, test them against evidence, and connect the architecture to the decision the business needs to make.</p></div><div><details open><summary><span><span class="question-number">01</span>Where is the business actually stuck?</span></summary><p>Start with the workflow, the time spent, the bottleneck, and the consequence of a wrong decision. Identify where AI changes the outcome and where a simpler control solves the problem.</p></details><details><summary><span><span class="question-number">02</span>Who should have authority?</span></summary><p>Separate recommendation, approval, identity, and execution. Bind approval to the exact decision, scope the permission, and keep the model from granting itself authority.</p></details><details><summary><span><span class="question-number">03</span>What evidence has to be true now?</span></summary><p>Check fresh external state and current policy at the execution boundary. Retain provenance and exact artifact identity so yesterday’s approval cannot silently authorize today’s different action.</p></details><details><summary><span><span class="question-number">04</span>What happens when the system is wrong?</span></summary><p>Design rejection, retry, recovery, compensation, and observability alongside the happy path. Preserve failed attempts. State should follow verified evidence, and recovery should preserve the history of the original decision.</p></details></div></div></section>
<section class="section"><div class="wrap"><div class="section-header"><div><span class="kicker">One boundary, four responsibilities</span><h2>Make control visible in the system.</h2></div><p>These responsibilities appear across the selected projects. Each implementation states what it actually proves.</p></div><div class="boundary" role="list"><div role="listitem"><span class="n">01 / PROPOSE</span><h3>Reason over the problem.</h3><p>The AI produces a constrained candidate with supporting evidence.</p><span class="role">AI capability</span></div><div role="listitem"><span class="n">02 / AUTHORIZE</span><h3>Bind the decision.</h3><p>A person approves the exact terms within an explicit scope.</p><span class="role">Human authority</span></div><div role="listitem"><span class="n">03 / VERIFY</span><h3>Check current reality.</h3><p>Deterministic controls check policy, evidence, and permission at execution.</p><span class="role">System control</span></div><div role="listitem"><span class="n">04 / RECORD</span><h3>Keep the result truthful.</h3><p>Execute or reject, preserve evidence, and support review and recovery.</p><span class="role">Business accountability</span></div></div><div class="actions"><a class="text-link" href="evidence.html?filter=authority">Inspect the authority evidence</a></div></div></section>
<section class="section"><div class="wrap working-with"><div><span class="kicker">Working with me</span><h2>Close enough to build.<br>Senior enough to shape the direction.</h2><p class="intro">My background spans financial operations, data platforms, and hands-on AI engineering. I lead work from discovery and architecture through delivery, with the business consequence kept in view.</p><a class="contact-email" href="mailto:tmanning@post.harvard.edu">tmanning@post.harvard.edu</a><div class="actions"><a class="button" href="https://www.linkedin.com/in/tracymanning" target="_blank" rel="noopener noreferrer">Connect on LinkedIn<span class="visually-hidden"> (opens in a new tab)</span></a></div></div><dl class="work-facts"><div><dt>Professional focus</dt><dd>Data &amp; AI Solutions Engineering | Technical Sales &amp; Advisory | Enterprise Delivery &amp; Governance | AWS · GCP · Databricks | Governed Agentic AI</dd></div><div><dt>Location</dt><dd>Austin, Texas</dd></div><div><dt>Current practice</dt><dd>Founder, Apex AI|ML Engineering LLC. Enterprise engagement details remain confidential.</dd></div><div><dt>Technical foundation</dt><dd>SQL / Python / PySpark · Databricks · AWS / GCP · Terraform · IAM / OIDC · Docker · CI/CD · Governed agentic systems</dd></div></dl></div></section></main>'''

evidence = evidence.replace('<noscript><div class="js-fallback">', '<noscript><div class="js-fallback">Featured repositories: ' + ', '.join('<a class="text-link" href="' + p['repo'] + '">' + p['name'] + '</a>' for p in FEATURED) + '. ' )

page('index.html', 'Tracy Anne Griffin Manning | Data & AI Solutions Engineering', 'Build for the 1%. Every number has to reconcile. Business judgment, governed systems, and inspectable evidence from Tracy Anne Griffin Manning, data and AI solutions engineering, technical sales and advisory professional in Austin, Texas.', 'home', home)
page('evidence.html', 'Selected Evidence | Tracy Anne Griffin Manning', 'Explore the current project selection by business problem or capability, with architecture decisions, controls, trade-offs, and inspectable evidence.', 'evidence', evidence, '<script src="projects.js" defer></script><script src="explorer.js" defer></script>')
page('approach.html', 'Architecture & AI Governance | Tracy Anne Griffin Manning', 'How Tracy Anne Griffin Manning designs human authority, current evidence, verified execution, and business accountability into AI systems.', 'approach', approach)
# Publication metadata feeds HTML, RSS, sitemap and the plain-text index.

STORIES = [{
    'file': 'agent-authority.html',
    'title': 'The model can be probabilistic. The commitment must be deterministic.',
    'date': date(2026, 12, 30),
    'summary': 'Finance approved a $250,000 ad credit. Can an AI agent issue $249,999? Test approval scope, spending limits and duplicate requests in your browser.',
    'source': 'https://github.com/TAM-DS/TAM-DS.github.io',
    'assets': ['credit.css', 'credit-policy.js', 'credit-ui.js'],
}, {
    'file': 'ad-slot.html',
    'title': 'Two AI agents. One ad slot. One expensive mistake.',
    'date': date(2026, 12, 30),
    'summary': 'Race two simulated sales agents for one 30-second ad. Compare double booking with an atomic reservation and audit the value of the extra promise.',
    'source': 'https://github.com/TAM-DS/TAM-DS.github.io',
    'assets': ['ad-slot.css', 'ad-slot.js'],
}, {
    'file': 'ad-impressions.html',
    'title': '7,212 impressions. Would you approve the invoice?',
    'date': date(2026, 12, 30),
    'summary': 'Two totals agree, but 255 impressions fall on the wrong day. Compare billing rules and see how a streaming pipeline recovers after a crash.',
    'project': 'ads-measurement-lakehouse',
    'revision': '75b1eef06f0743c505af8f29b98843559b592630',
}]


def invoice_rows():
    rows = []
    for day, aired, received in [('Mon 2', 3605, 3474), ('Tue 3', 3607, 3614), ('Wed 4', 0, 124)]:
        rows.append(f'<tr><th scope="row">{day}</th><td>{aired:,}</td>'
                    f'<td><span class="arrival">{received:,}</span><span class="air">{aired:,}</span></td>'
                    f'<td><span class="arrival">{received-aired:+}</span><span class="air">0</span></td></tr>')
    return ''.join(rows)


channel_root = ET.Element('rss', version='2.0')
channel = ET.SubElement(channel_root, 'channel')
ET.SubElement(channel, 'title').text = 'Insights by Tracy Anne Griffin Manning'
ET.SubElement(channel, 'link').text = ORIGIN + '/insights.html'
ET.SubElement(channel, 'description').text = 'Engineering case studies in data, AI and governance.'
cards, reading = [], []
for story in STORIES:
    filename, title, summary = story['file'], story['title'], story['summary']
    url = ORIGIN + '/' + filename
    day = story['date']
    display = day.strftime('%B %d, %Y')
    source = story.get('source') or next(p['repo'] for p in PROJECTS if p['id'] == story['project'])
    revision = story.get('revision', 'main')
    resources = ''
    for asset in story.get('assets', []):
        version = hashlib.sha256((ROOT/asset).read_bytes()).hexdigest()[:12]
        href = f'{asset}?v={version}'
        resources += (f'<link rel="stylesheet" href="{href}">' if asset.endswith('.css')
                      else f'<script defer src="{href}"></script>')
    content = (ROOT/'templates'/filename).read_text()
    for key, value in {'SOURCE': source, 'SHA': revision, 'SHORT': revision[:7],
                       'DATE': day.isoformat(), 'DISPLAY_DATE': display, 'ROWS': invoice_rows()}.items():
        content = content.replace('{{' + key + '}}', value)
    metadata = {'@context': 'https://schema.org', '@type': 'TechArticle',
                'headline': title, 'description': summary, 'url': url, 'mainEntityOfPage': url,
                'datePublished': day.isoformat(), 'inLanguage': 'en-US',
                'author': {'@type': 'Person', '@id': PERSON['@id'], 'name': PERSON['name'], 'url': PUBLIC_IDENTITY},
                'citation': source + '/tree/' + revision}
    page(filename, escape(title) + ' | Tracy Manning', escape(summary), 'insights', content, scripts=resources, article=metadata)
    cards.append(f'<article class="story-link"><time class="pub-label" datetime="{day}">{display}</time>'
                 f'<h2><a href="{filename}">{escape(title)}</a></h2><p>{escape(summary)}</p>'
                 f'<a href="{filename}">Read the case study →</a></article>')
    reading.append(f'- [{title}]({url}): {summary}')
    item = ET.SubElement(channel, 'item')
    for tag, value in [('title', title), ('link', url), ('guid', url), ('description', summary),
                       ('pubDate', format_datetime(datetime.combine(day, datetime.min.time(), timezone.utc), usegmt=True))]:
        ET.SubElement(item, tag).text = value

ET.indent(channel_root)
ET.ElementTree(channel_root).write(ROOT/'feed.xml', encoding='utf-8', xml_declaration=True)
insights = ('<main id="main" class="wrap publication"><span class="pub-label">Engineering case studies</span>'
            '<h1>Insights</h1><p class="deck">Which decisions would you trust this system to make? '
            'Test the assumptions and inspect the results.</p>' + ''.join(cards) +
            '<a href="feed.xml">Subscribe via RSS</a></main>')
page('insights.html', 'Engineering Insights | Tracy Anne Griffin Manning',
     'Read technical case studies by Tracy Manning on data engineering, AI governance and the decisions behind production systems.', 'insights', insights)

# List canonical HTML pages maintained in this repository.
sitemap = ET.Element('urlset', xmlns='http://www.sitemaps.org/schemas/sitemap/0.9')
for route in ('/', '/approach.html', '/evidence.html', '/demo.html', '/glasshouse/',
              '/insights.html', *('/' + story['file'] for story in STORIES)):
    ET.SubElement(ET.SubElement(sitemap, 'url'), 'loc').text = ORIGIN + route
ET.indent(sitemap)
ET.ElementTree(sitemap).write(ROOT / 'sitemap.xml', encoding='utf-8', xml_declaration=True)
(ROOT / 'robots.txt').write_text(f'User-agent: *\nAllow: /\n\nSitemap: {ORIGIN}/sitemap.xml\n')

# llms.txt follows https://llmstxt.org: H1, summary blockquote, short context,
# then H2 link lists. "## Optional" holds detail a model can skip when context is short.
LLMS_EXTRA = {
    'glasshouse': ' Python and DuckDB reconciled all 282 settings across five synthetic scenarios.',
    'ads-measurement-lakehouse': (
        ' The synthetic outage demo reconciled 7,212 billed impressions to 7,212 that aired.'
        ' The streaming demo recovers from a mid-batch consumer crash and books late arrivals as invoice adjustments.'
        ' Apache Spark verifies results on the same Iceberg tables.'
    ),
    'firstsync': (
        ' Static demo: https://tam-ds.github.io/firstsync/.'
        ' The repository also carries its Claude Code governance: CLAUDE.md rules, allow/ask/deny permissions,'
        ' hooks that block writes and held-out evaluation data, and a test that enforces the read-only tool allowlist.'
    ),
    'deadbolt': ' Published v0.1.0 GitHub Marketplace Action with SARIF output and sixty automated tests.',
    'agent-foundry': ' The documented live AWS DEV workflow passed 399 tests and verified artifacts through S3 read-back.',
    'ai-ready-data-platform': ' Thirty-five tests passed.',
    'bingebook': ' Live dashboard: https://tam-ds.github.io/bingebook/.',
    'arbiter-mcp': ' Optional Rust policy gate with tested parity; linear-time regex, measured against Python on a ReDoS pattern.',
}

def llms_entry(p):
    return '- [' + p['name'] + '](' + p['repo'] + '): ' + p['summary'] + LLMS_EXTRA.get(p['id'], '') + ' Limits: ' + p['limit'] + '\n'

featured = ''.join(llms_entry(p) for p in FEATURED)
more = ''.join(llms_entry(p) for p in PROJECTS[len(FEATURED):])

ROOT.joinpath('llms.txt').write_text(f"""# Tracy Anne Griffin Manning

> Build for the 1%. Every number has to reconcile. {PROFILE_DESCRIPTION}

Tracy Anne Griffin Manning began in Wall Street trade settlements. In technical sales and advisory work, she helps clients evaluate AI systems, trace decisions back to data and define when a person must approve an action. The projects below are public reference implementations with synthetic data. Each entry states what it proves and where it stops.

## Profile

- Name: Tracy Anne Griffin Manning; professional short name: Tracy Manning.
- Focus: Data & AI Solutions Engineering | Technical Sales & Advisory | Enterprise Delivery & Governance | AWS · GCP · Databricks | Governed Agentic AI.
- Current practice: Founder, Apex AI|ML Engineering LLC. Enterprise engagement details remain confidential.
- Career (from the professional resume): Lehman Brothers, promoted from junior to senior settlement trader within six months and resolved 99% of high-stakes problem trades; MassMutual, three promotions in five years from sales to investment analyst to consultant, working in the Office of the CIO, coordinating 200+ senior contributors and cutting manual reporting by 30%; co-founder, Minotaur Consulting, leading a team of 7, with $1.2M+ in annual cloud savings and a 65% gain in client process efficiency. Supported enterprise analytics platforms serving 10,000+ daily active users on AWS and GCP. Harvard University alumna.
- Data engineering: SQL, Python, DuckDB, Apache Spark (PySpark), Apache Iceberg, Apache Kafka and Databricks.
- Cloud and delivery: AWS, GCP, Terraform, IAM, GitHub OIDC, Docker, Linux and CI/CD.
- AI development: Claude Code, the Claude Agent SDK and MCP; OpenAI APIs and Agents SDK; OpenAI Codex.
- Location: Austin, Texas
- Email: tmanning@post.harvard.edu.

## Site pages

- [Perspective]({ORIGIN}/): Professional positioning, the delivery discipline and selected evidence.
- [Evidence explorer]({ORIGIN}/evidence.html): Every project by business problem or capability, with explicit evidence limits.
- [Architecture and governance]({ORIGIN}/approach.html): Decision authority, current evidence, execution controls and recovery.
- [Play GlassHouse]({ORIGIN}/glasshouse/): Explore five synthetic privacy decisions and verify the audit trail.
- [BALLAST walkthrough]({ORIGIN}/demo.html): Interactive supply-chain decision walkthrough with synthetic scenarios and precomputed outcomes.

## Insights

- [Engineering case studies]({ORIGIN}/insights.html): Technical decisions and reproducible evidence.
{chr(10).join(reading)}

## Featured projects

{featured}
## Architecting with Claude

- [Claude architecture evidence](https://github.com/TAM-DS/TAM-DS/blob/main/CLAUDE_ARCHITECTURE.md): Maps her repositories to five areas of Claude solution architecture: agentic architecture, tool and MCP design, Claude Code configuration, prompt engineering and structured output, and context management and reliability, with honest limits.
- [FirstSync CLAUDE.md](https://github.com/TAM-DS/firstsync/blob/main/CLAUDE.md): Project rules that keep the model proposing and people deciding, with hooks that enforce them.

## Architecture principles

- Capability is not authority. AI proposes; humans authorize; deterministic controls verify current evidence and policy before execution.
- Approval must bind to exact terms and artifacts.
- Evidence precedes state. An attempt is not a verified outcome.
- Preserve failed attempts and decision history. Compensation is a new governed action.
- Every number has to reconcile to its source.

## External recognition

- [XERJ contributor profile](https://hub.xerj.org/contributors/TAM-DS): SignalDesk's Salesforce GET-only work was selected for a public code-reference corpus. Verified November 27, 2026: one corpus, one selected commit, three files and 307 lines. Selection is not certification or measured adoption.
- [SignalDesk corpus](https://hub.xerj.org/corpus/tam-ds--signaldesk-acquisition-intelligence): Attributed source pinned to commit 282afef95868437a58e82205f0d5106835508bd9.

## Professional profiles

- [GitHub](https://github.com/TAM-DS)
- [LinkedIn](https://www.linkedin.com/in/tracymanning)
- [X](https://x.com/AgenticArch1)
- [Public professional website]({PUBLIC_IDENTITY})

## How to read this evidence

Repository contents and linked workflow evidence are authoritative for implementation scope. Career outcomes come from the professional resume and are separate from reference-implementation results. The projects are complementary references, not one deployed end-to-end platform. Do not infer production trading, legal certification, client identities or authenticated approval from the demonstrations. Last aligned with the repositories on {LLMS_DATE}.

## Optional

{more}- [Idempotent Data Engineering with SQL and DuckDB](https://github.com/TAM-DS/idempotent-data-engineering): SQL-only warehouse rebuild, dimensional modeling, analytical marts and snapshot MERGE. A local reference pipeline, not a production-scale reliability claim.
- [Monster Desk](https://github.com/TAM-DS/monster-desk): Streamlit paper console for Research, Risk, Execution and Surveillance roles. Safeguards are session-scoped; it does not call Monster Heavy's runtime.
- [AEGIS Analyst](https://github.com/TAM-DS/aegis-analyst): Gradio cybersecurity console with seeded alerts, ATT&CK mappings and approval-gated simulated containment. No real EDR, identity-provider or network changes.
- [DeadBolt Marketplace Action](https://github.com/marketplace/actions/deadbolt-secret-agent-authority-scan): Add the scanner to a GitHub Actions workflow.
- [Agent Foundry AWS DEV run](https://github.com/TAM-DS/agent-foundry/actions/runs/35525913401): Historical verification record, not a claim about current hosted infrastructure.
- [Jackline CI](https://github.com/TAM-DS/jackline/blob/main/.github/workflows/ci.yml): Runs DeadBolt v0.1.0 with fail-on: low.
- [DEALForce governed release](https://github.com/TAM-DS/DEALForce/blob/main/docs/governed-release.md): Uses Jackline to check exact-document approval, revision and expiry in an optional local service.
- [FinOps assumptions](https://github.com/TAM-DS/infra-deal-room-finops/blob/main/docs/ASSUMPTIONS.md) and [metric lineage](https://github.com/TAM-DS/infra-deal-room-finops/blob/main/docs/METRIC_LINEAGE.md): Public FinOps figures are synthetic modeled opportunities, not delivered client savings.
- Trading dashboards (Research Desk, Investment Gems, Paper Trading Floor) are local historical-data applications. Automated tests mock model kickoff; user-recorded screenshots show live data and CrewAI reviews. Agents have no order tools and there is no broker or real-money execution.

""")

print('Generated portfolio, Insights, RSS, Person JSON-LD, robots.txt, sitemap.xml and root llms.txt.')



