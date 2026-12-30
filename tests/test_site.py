import json
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]

class SiteTests(unittest.TestCase):
    def test_llms_txt_follows_the_format_without_duplicates(self):
        import re
        text = (ROOT/'llms.txt').read_text()
        self.assertTrue(text.startswith('# Tracy Anne Griffin Manning\n\n> '))
        headings = re.findall(r'^## (.+)$', text, re.M)
        self.assertEqual(headings[-1], 'Optional')
        self.assertEqual(len(headings), len(set(headings)))
        entries = re.findall(r'^- \[[^\]]+\]\((https://github\.com/TAM-DS/[^)#]+)\)', text, re.M)
        self.assertEqual(len(entries), len(set(entries)), 'a repository is listed twice')
        self.assertIn('> Build for the 1%. Every number has to reconcile.', text)

    def test_location_is_city_and_state_only(self):
        self.assertIn('<p class="h-meta">Austin, Texas</p>', (ROOT/'index.html').read_text())
        self.assertIn('<dt>Location</dt><dd>Austin, Texas</dd>', (ROOT/'approach.html').read_text())
        self.assertIn('- Location: Austin, Texas', (ROOT/'llms.txt').read_text().splitlines())

    def test_homepage_uses_canonical_message_and_demo(self):
        html = (ROOT/'index.html').read_text()
        self.assertIn('<h1>Build for the 1%.<br><em>Every number has to reconcile.</em></h1>', html)
        for name in ('README.md', 'demo.html'):
            with self.subTest(name=name):
                self.assertIn('Build for the 1%. Every number has to reconcile.', (ROOT / name).read_text(encoding='utf-8'))
        self.assertNotIn('Build the intelligence.', html)
        self.assertIn('href="demo.html"', html)
        self.assertNotIn('{{ASSET_VERSION}}', html)

    def test_every_demo_action_has_consistent_outcomes(self):
        data = json.loads((ROOT/'demo-fixtures.json').read_text())
        self.assertEqual(data['mode'], 'synthetic-precomputed')
        self.assertEqual(len(data['scenarios']), 4)
        for scenario in data['scenarios']:
            ids = [a['id'] for a in scenario['actions']]
            self.assertEqual(len(ids), len(set(ids)))
            for action in scenario['actions']:
                if action['requires_approval']:
                    self.assertTrue(action['without_approval'].startswith('DENIED:'))
                    self.assertTrue(action['with_approval'].startswith('[SIMULATED]'))

    def test_demo_assets_exist_and_scope_is_visible(self):
        for name in ['demo.html','demo.js','demo.css','demo-fixtures.json']:
            self.assertTrue((ROOT/name).is_file())
        html = (ROOT/'demo.html').read_text()
        self.assertIn('precomputed', html)
        self.assertIn('not authenticated authority', html)

    def test_rebuild_preserves_ai_tooling_and_selected_projects(self):
        html = (ROOT / 'index.html').read_text(encoding='utf-8')
        self.assertEqual(html.count('id="ai-tooling"'), 1)
        section = html.split('id="ai-tooling"', 1)[1].split('</section>', 1)[0]
        self.assertIn('OpenAI · Codex · ChatGPT · Dot', section)
        for repo in ('idempotent-data-engineering', 'signaldesk-acquisition-intelligence',
                     'capital-markets-research-desk', 'aegis-analyst'):
            with self.subTest(repo=repo):
                self.assertIn(f'href="https://github.com/TAM-DS/{repo}"', section)
        self.assertIn("Let's discuss the business problem.", html)
        self.assertNotIn("I'm looking for forward-deployed", html)

    def test_bingebook_dashboard_is_available_from_both_entry_points(self):
        html = (ROOT / 'index.html').read_text(encoding='utf-8')
        data = (ROOT / 'projects.js').read_text(encoding='utf-8')
        projects = json.loads(data.split('=', 1)[1].strip().rstrip(';'))
        book = next(p for p in projects if p['id'] == 'bingebook')
        self.assertEqual(book['evidence'], 'https://tam-ds.github.io/bingebook/')
        card = html.split('<h3>BingeBook</h3>', 1)[1].split('</article>', 1)[0]
        for url in (book['evidence'], book['repo']):
            self.assertIn(f'href="{url}"', card)

    def test_glasshouse_is_playable_from_homepage_and_evidence(self):
        html = (ROOT / 'index.html').read_text(encoding='utf-8')
        hero = html.split('<section class="h-hero">', 1)[1].split('</section>', 1)[0]
        tools = html.split('id="ai-tooling"', 1)[1].split('</section>', 1)[0]
        self.assertIn('Click to play GlassHouse', hero)
        self.assertIn('href="glasshouse/"', hero)
        self.assertNotIn('firstsync/', hero)
        self.assertIn('href="firstsync/"', html)
        self.assertLess(tools.index('id="glasshouse"'), tools.index('class="h-cards"'))
        self.assertIn('href="glasshouse/"', tools)
        self.assertIn('href="evidence.html#glasshouse"', tools)
        for asset in ['index.html', 'mark.svg', 'engine.js', 'audit.js', 'app.js', 'lab.css']:
            self.assertTrue((ROOT / 'glasshouse' / asset).is_file(), asset)
        data = (ROOT / 'projects.js').read_text(encoding='utf-8')
        projects = json.loads(data.split('=', 1)[1].strip().rstrip(';'))
        self.assertEqual(len(projects), len({p['id'] for p in projects}))
        self.assertIn(f'Explore {len(projects)} projects', html)
        lab = next(p for p in projects if p['id'] == 'glasshouse')
        self.assertEqual(lab['evidence'], 'https://tam-ds.github.io/glasshouse/')
        self.assertEqual(lab['repo'], 'https://github.com/TAM-DS/glasshouse')
        self.assertIn(f'href="{lab["repo"]}"', tools)
        llms = (ROOT / 'llms.txt').read_text(encoding='utf-8')
        self.assertIn(lab['repo'], llms.split('## Optional')[0])
        self.assertIn(lab['evidence'], llms)

    def test_sitemap_matches_canonical_pages(self):
        from xml.etree import ElementTree
        origin = 'https://tam-ds.github.io/'
        robots = (ROOT/'robots.txt').read_text()
        self.assertIn('User-agent: *\nAllow: /', robots)
        self.assertIn('Sitemap: ' + origin + 'sitemap.xml', robots)
        urls = ElementTree.parse(ROOT/'sitemap.xml').findall(
            's:url/s:loc', {'s': 'http://www.sitemaps.org/schemas/sitemap/0.9'})
        routes = ['', 'approach.html', 'evidence.html', 'demo.html', 'glasshouse/', 'insights.html', 'ad-impressions.html', 'ad-slot.html', 'agent-authority.html']
        self.assertCountEqual([el.text for el in urls], [origin + route for route in routes])
        for route in routes:
            file = route + 'index.html' if not route or route.endswith('/') else route
            self.assertIn(f'rel="canonical" href="{origin}{route}"', (ROOT/file).read_text())

    def test_profile_and_project_metadata_match_sources(self):
        import re
        projects = json.loads((ROOT/'projects.js').read_text().split('=', 1)[1].strip().rstrip(';'))
        profile = (ROOT/'llms.txt').read_text()
        self.assertIn('resolved 99% of high-stakes problem trades', profile)
        self.assertNotIn('99% settlement success', profile)
        for filename in ('index.html', 'approach.html', 'evidence.html'):
            html = (ROOT/filename).read_text()
            self.assertNotIn('{{', html)
            person = json.loads(re.search(r'<script type="application/ld\+json">(.*?)</script>', html)[1])
            self.assertTrue(profile.startswith('# ' + person['name'] + '\n'))
            self.assertIn(person['description'], profile)
            self.assertEqual([item['codeRepository'] for item in person['subjectOf']],
                             [p['repo'] for p in projects[:11]])
            for item in person['subjectOf']:
                self.assertIn(item['codeRepository'], profile)
                self.assertTrue(item['description'])

    def test_insights_feed_metadata_and_navigation(self):
        import re
        from xml.etree import ElementTree as ET
        feed = ET.parse(ROOT / 'feed.xml')
        items = feed.findall('channel/item')
        pages = ['agent-authority', 'ad-slot', 'ad-impressions']
        self.assertEqual(len(items), len(pages))
        for page in ['index', 'approach', 'evidence', 'insights'] + pages:
            html = (ROOT / (page + '.html')).read_text()
            self.assertIn('href="insights.html"', html)
            self.assertIn('type="application/rss+xml"', html)
            self.assertNotIn('{{', html)
            if page in ('insights', 'index'):
                for slug in pages:
                    self.assertIn(f'href="{slug}.html"', html)
        for slug, item in zip(pages, items):
            url = 'https://tam-ds.github.io/' + slug + '.html'
            self.assertEqual(item.findtext('link'), url)
            self.assertEqual(item.findtext('guid'), url)
            self.assertIn(url, (ROOT / 'llms.txt').read_text())
            html = (ROOT / (slug + '.html')).read_text()
            metadata = [json.loads(s) for s in re.findall(
                r'<script type="application/ld\+json">(.*?)</script>', html)]
            article = next(m for m in metadata if m['@type'] == 'TechArticle')
            self.assertEqual(article['author']['@id'], metadata[0]['@id'])
            self.assertEqual(article['headline'], item.findtext('title'))
            self.assertEqual(article['url'], url)
            self.assertIn(article['citation'], html.split('</head>')[1])

    def test_booking_assets(self):
        import hashlib
        html = (ROOT/'ad-slot.html').read_text()
        for asset in ('ad-slot.css', 'ad-slot.js'):
            version = hashlib.sha256((ROOT/asset).read_bytes()).hexdigest()[:12]
            self.assertIn(f'{asset}?v={version}', html)
        self.assertNotIn('ad-slot.js', (ROOT/'ad-impressions.html').read_text())

    def test_approval_policy(self):
        import hashlib
        import subprocess
        html = (ROOT/'agent-authority.html').read_text()
        for asset in ('credit.css', 'credit-policy.js', 'credit-ui.js'):
            version = hashlib.sha256((ROOT/asset).read_bytes()).hexdigest()[:12]
            self.assertIn(f'{asset}?v={version}', html)
        self.assertLess(html.index('credit-policy.js'), html.index('credit-ui.js'))
        subprocess.run(['node', '--test', 'tests/credit.test.js'], cwd=ROOT, check=True)

    def test_invoice_dates_and_totals(self):
        import re
        html = (ROOT/'ad-impressions.html').read_text()
        for basis, billed, errors in [('arrival', [3474, 3614, 124], [-131, 7, 124]),
                                      ('air', [3605, 3607, 0], [0, 0, 0])]:
            values = [int(s.replace(',', '')) for s in re.findall(
                f'<span class="{basis}">([^<]+)</span>', html)]
            self.assertEqual(values[::2], billed)
            self.assertEqual(values[1::2], errors)
            self.assertEqual(sum(billed), 7212)
            self.assertEqual(sum(errors), 0)
        self.assertIn('255 impressions', html)
