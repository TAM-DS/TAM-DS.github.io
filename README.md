# Tracy Anne Griffin Manning — Data & AI Solutions Engineer | Pre-Sales & Advisory | Enterprise Delivery & Governance | AWS · GCP · Databricks | AI Ambition → Reconciled, Auditable Systems
Public portfolio: https://tam-ds.github.io/

**Build for the 1%. Every number has to reconcile.**

Try the [interactive BALLAST walkthrough](https://tam-ds.github.io/demo.html). It replays four synthetic scenarios exported by the actual Python engine. No credentials are required. It is a static browser demonstration, not a hosted Python backend or live operational system.

## Build source and drift check

- `templates/index.html`: curated homepage source. Edit this file, not generated `index.html`.
- `build.py`: generates the homepage from that template plus Approach, Evidence, robots.txt, sitemap.xml and llms.txt.
- `projects.js`, `explorer.js`, `styles.css`: evidence explorer data and presentation.
- `demo.html`, `demo.js`, `demo.css`: standalone interactive walkthrough.
- `demo-fixtures.json`: exported Python results with source-file hashes. Regenerate from the BALLAST repository using `python scripts/export_demo.py /path/to/this/repo/demo-fixtures.json`.

```bash
python build.py
python -m unittest discover -s tests -v
git diff --exit-code -- index.html approach.html evidence.html robots.txt sitemap.xml llms.txt insights.html ad-impressions.html feed.xml
```

CI performs this build-drift check on every push and pull request. GitHub Pages serves `main` at the repository root; retain `.nojekyll`.

## Publishing an Insight

Add an entry to STORIES in build.py, newest first. Use a unique filename, publication date, project ID and full evidence commit SHA. Put the article body in templates/ under the same filename. Run the build and tests above. Commit the sources and generated pages, feed and sitemap together. Update the canonical route test for the new page.

## Ad slot concurrency lab

Build the site, serve the repository with `python -m http.server 8000 --bind 127.0.0.1` and open http://127.0.0.1:8000/ad-slot.html in a browser with IndexedDB enabled. Run the comparison, change the first writer, and repeat. Expect two confirmations vs. one and an excess commitment of one spot price vs. zero. Download the JSON before changing inputs. Data is fictional and local. Each run creates an isolated database and requests deletion when finished.

The independent test uses two SQLite connections and a thread barrier. Run `python -m unittest discover -s tests -p test_reservations.py -v`. The default suite also checks publication metadata. Browser behavior and database tests cover different implementations of the same constraint.

## Agent authority case study

Use Node.js 20+ alongside Python for the full suite. Run `node --test tests/credit.test.js` to check the credit policy in isolation. The 12 possible proposals are checked against all 12 approvals. The browser uses a single fictional case with whole-dollar USD amounts. No remote authorization or payments are involved. Open `agent-authority.html` after building and try issuing, reapproving, issuing again and retrying.
