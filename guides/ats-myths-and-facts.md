---
title: ATS and resume parsing - myths vs facts
description: What applicant tracking systems and resume parsers actually do, which common claims are myths, and what remains uncertain, with a self-check for your own PDF.
---

# ATS and resume parsing: myths vs facts

An applicant tracking system (ATS) is the software employers use to receive applications, store resumes, move candidates through stages and search their database. Most also parse your resume into fields such as name, contact, employers, titles and dates. That is the part a resume format can help or hurt.

Vendors do not publish how their parsers or ranking features work, and each employer configures them differently. Treat any confident, specific claim about "the ATS" with care, including the ones below where we say so.

## Myths and facts

**Myth: "75% of resumes are rejected by an ATS before a human sees them."**
This figure is widely repeated but has no published study behind it; it traces back to marketing material from a resume-services company. Rejections before human review usually come from knockout questions the employer set up (work authorisation, location, years of experience, notice period), or from recruiters skimming a large pile, not from a parser "failing" a document.

**Myth: "There is an ATS score, and online checkers tell you yours."**
Online resume checkers compute their own match score. It is not what an employer's system sees. Some ATS products do offer AI matching or ranking, but whether it is switched on and how it weighs things varies by employer and is not public. **Uncertain:** how much these rankings influence who gets reviewed first.

**Myth: "ATS cannot read PDFs."**
Modern systems parse text-based PDFs well. Scanned PDFs or resumes exported as images have no text layer, and those do fail. If an application asks for .docx, send .docx.

**Fact: complex layouts can scramble parsing.**
Multiple columns, text boxes, tables used for layout, and content in page headers or footers are handled inconsistently. Some parsers read columns across instead of down, or skip header text, so your phone number may vanish. A single column of plain text avoids the problem.

**Fact: icons and decorative fonts can turn into garbage.**
Icon fonts (for phone, email, location) extract as private-use characters or nothing. Ligatures can turn "fi" into a single odd character. Write "Phone", or just the number, instead of an icon.

**Fact: standard section headings help.**
Parsers map sections by their headings. "Experience", "Education", "Skills" and "Projects" are recognised reliably; "Where I've made an impact" may not be.

**Mostly fact: keywords matter, because people search.**
Recruiters search the ATS and job-portal databases by skill and title. Use the standard name for what you actually know ("PostgreSQL", "Kubernetes"), and where common, both a full term and its abbreviation once. **Uncertain:** how well a given system matches synonyms.

**Myth: "Hide keywords in white text."**
Parsers extract hidden text, and recruiters see it in the parsed view. It reads as an attempt to mislead and can get you rejected outright. Do not do it.

**Myth: "A resume must be one page."**
One page suits freshers and early-career profiles. With several years of relevant work, two pages is normal. Relevance matters more than length.

**Myth: "Applying at midnight or on Mondays beats the algorithm."**
There is no evidence of timing rules inside ATS software. Applying early in a posting's life may help simply because recruiters often review as applications arrive. **Uncertain** and varies by team.

**Fact: job portals are a separate system.**
Naukri, LinkedIn and similar portals have their own recruiter search (for example, Naukri's Resdex). Your profile fields there are searched directly, which is why the profile guides in this toolkit matter as much as the resume.

## Check your own PDF

1. Open the PDF, select all text, copy it and paste it into a plain text editor. Read it top to bottom. Is the order right? Is anything missing or garbled?
2. Or run the checker in this repository: `pip install pypdf`, then `python scripts/check-pdf-text.py your-resume.pdf`. It prints the extracted text and flags missing text, odd characters and missing headings.
3. Check that your name, email and phone number appear in the body text, not only in a page header or an image.

## Checklist

- [ ] Single column, no layout tables, no text boxes.
- [ ] Contact details in the body, as plain text, with no icons.
- [ ] Standard headings: Experience, Education, Skills, Projects.
- [ ] Text-based PDF (or .docx where asked); copied text reads cleanly in order.
- [ ] Skills use standard names for things I genuinely know.
- [ ] No hidden text, no keyword stuffing.
- [ ] I answer knockout questions (location, notice period, authorisation) accurately.
