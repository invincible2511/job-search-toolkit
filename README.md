# ATS-friendly resume template and job search checklists for Naukri, LinkedIn and product company applications

A free, single-column resume template you edit as HTML and export to a clean A4 PDF, plus short, checklist-style guides for Naukri and LinkedIn profiles, GitHub, impact bullets and applying to product companies. Written for job seekers in India, and useful anywhere.

The aim is to help you present real experience clearly and get shortlisted. Nothing here asks you to invent experience or numbers, or to trick screening software.

Site: https://invincible2511.github.io/job-search-toolkit/

## Contents

**Resume template** ([`resume-template/`](resume-template/))

| File | For |
| --- | --- |
| [`fresher.html`](resume-template/fresher.html) | Students and graduates: education first, one page |
| [`resume.html`](resume-template/resume.html) | One to six years: experience first |
| [`experienced.html`](resume-template/experienced.html) | Six or more years or leading teams: short summary, then experience |

All three are filled in for Alex Rao, a fictional engineer. Every person, company, project and number in the samples is made up.

**Guides** ([`guides/`](guides/))

- [Using the resume template](guides/resume-template.md)
- [Writing impact bullets](guides/impact-bullets.md), with examples for backend, frontend, QA, data, product and non-technical roles
- [ATS and resume parsing: myths vs facts](guides/ats-myths-and-facts.md)
- [Naukri profile checklist](guides/naukri-profile-checklist.md)
- [LinkedIn profile checklist](guides/linkedin-profile-checklist.md)
- [Applying to product companies vs services companies](guides/product-vs-services-companies.md)
- [GitHub profile for job seekers](guides/github-profile.md)
- [One-page printable checklist](guides/printable-checklist.md)

**Scripts** ([`scripts/`](scripts/))

- `render-pdfs.mjs`: renders every template to PDF with headless Chrome or Edge. Node 18+, no packages.
- `check-pdf-text.py`: prints the text a parser would extract from a PDF and flags common problems. Needs `pypdf`.

## Use the template

1. Clone or download this repository.
2. Copy the variant that fits you and replace the sample text in any text editor. Open the file in a browser to see the result.
3. Export to PDF, either from the browser (Ctrl+P, Save as PDF, A4, default margins, headers and footers off) or headlessly:

   ```sh
   node scripts/render-pdfs.mjs            # all variants -> resume-template/pdf/
   node scripts/render-pdfs.mjs fresher    # one variant
   ```

   The script looks for Chrome, Edge, Chromium or Brave in the usual locations. Set `CHROME_PATH` to use another.
4. Check the extracted text:

   ```sh
   pip install pypdf
   python scripts/check-pdf-text.py resume-template/pdf/*.pdf
   ```

What the template does for you: one column of real text, no tables, images or icon fonts; your name typed in normal case and shown in small caps; contact details on one line with visible link addresses; standard section headings; ligatures turned off so "fi" and "fl" extract as normal letters.

## Build the site locally

```sh
pip install -r requirements-docs.txt
mkdocs serve            # preview at http://127.0.0.1:8000
mkdocs build --strict   # what CI runs
```

The site deploys to GitHub Pages from `main` through [`.github/workflows/deploy-docs.yml`](.github/workflows/deploy-docs.yml). Enable Pages with "GitHub Actions" as the source in the repository settings.

## Contributing

Corrections are especially welcome where Naukri, LinkedIn or hiring practice has changed. Read [CONTRIBUTING.md](CONTRIBUTING.md) first.

## License

- Resume template, scripts, stylesheets and configuration: [MIT](LICENSE).
- Guides (the Markdown under `guides/`, and the prose in this README and CONTRIBUTING.md): [CC BY 4.0](LICENSE-GUIDES). You may share and adapt them, including commercially, with attribution.

You do not need to credit this project on a resume you make with the template.
