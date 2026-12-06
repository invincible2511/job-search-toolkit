---
title: ATS-friendly resume template (HTML to PDF)
description: How to edit the single-column, ATS-friendly HTML resume template, choose the fresher, standard or experienced variant, and export it to a clean A4 PDF.
---

# ATS-friendly resume template

The template is plain HTML and CSS: one column, real text, standard fonts and A4 print styles. You edit the text in any editor and print it to PDF from Chrome, Edge or another Chromium browser. The sample is filled in for Alex Rao, a fictional engineer; every company, project and number in it is made up.

Preview the samples:
[standard](https://invincible2511.github.io/job-search-toolkit/resume-template/resume.html),
[fresher](https://invincible2511.github.io/job-search-toolkit/resume-template/fresher.html),
[experienced](https://invincible2511.github.io/job-search-toolkit/resume-template/experienced.html).
Source: [resume-template/ on GitHub](https://github.com/invincible2511/job-search-toolkit/tree/main/resume-template).

## Which variant

| File | For | Order |
| --- | --- | --- |
| `fresher.html` | Students and graduates without full-time work | Education, experience (internships), projects, skills, achievements |
| `resume.html` | About one to six years of experience | Experience, projects, skills, education |
| `experienced.html` | Six or more years, or leading teams | Summary, experience, skills, education |

## Edit it

1. Download or clone the repository and copy the variant you want.
2. Open it in a text editor and replace the sample text. Keep the structure: `entry` blocks for each role, `bullets` lists for achievements.
3. Open the file in your browser to see the result. Refresh after each edit.

The rules the template follows, so keep them when you edit:

- Your name typed in normal case ("Alex Rao"); the stylesheet shows it in small caps, and parsers still read normal text.
- Contact details on one line, as plain text with real links. Show the address as the link text so it survives if the link is lost.
- No photo, no icons, no tables for layout, no columns.
- Impact-first bullets (see [Writing impact bullets](impact-bullets.md)).
- Standard section headings.

## Export to PDF

**From the browser:** open the HTML file in Chrome or Edge, press Ctrl+P (Cmd+P on a Mac), choose "Save as PDF", paper size A4, margins "Default", and turn off "Headers and footers".

**Headless, all variants at once** (Node 18 or newer, no packages to install):

```sh
node scripts/render-pdfs.mjs            # all variants
node scripts/render-pdfs.mjs fresher    # one variant
```

PDFs are written to `resume-template/pdf/`. The script finds Chrome, Edge, Chromium or Brave in the usual install locations; set `CHROME_PATH` to point at another browser.

Or call the browser directly:

```sh
chrome --headless=new --no-pdf-header-footer --print-to-pdf=resume.pdf resume-template/resume.html
```

## Check the PDF text

```sh
pip install pypdf
python scripts/check-pdf-text.py resume-template/pdf/*.pdf
```

The checker prints the extracted text and flags missing text, icon or ligature characters, missing headings and unusual page sizes. It is a rough self-check, not a replica of any employer's system.

## Checklist

- [ ] Picked the variant that matches my experience.
- [ ] Replaced all sample text; nothing about Alex Rao remains.
- [ ] Fresher resume fits on one page; experienced resume on at most two.
- [ ] Exported with A4, default margins, no browser headers or footers.
- [ ] Extracted text reads cleanly and in order.
- [ ] Saved as `Firstname-Lastname-Resume.pdf`.
