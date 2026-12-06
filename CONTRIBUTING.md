# Contributing

Thanks for helping. This project stays useful by staying accurate, short and honest.

## Good contributions

- Corrections where a platform changed (a Naukri or LinkedIn field, limit or setting). Include where you saw it and when.
- Clearer wording, shorter guides, better examples.
- Template fixes that improve how PDFs extract or print, with the before and after output of `scripts/check-pdf-text.py`.
- New role examples for the impact bullets guide.

## Ground rules

- **No advice to fabricate** experience, numbers, titles, salaries or offers, and no tricks to deceive screening systems (hidden text, keyword stuffing, fake activity).
- **Separate fact from observation.** If something is observed behaviour rather than documented, say so. If it is uncertain, say that.
- **Plain tone.** No hype, emoji or badge collections. Sentence case headings.
- **Keep guides concise** and end each with a checklist.
- **Fictional samples only.** Do not add real people's resumes or personal data.
- Keep the template dependency-free: plain HTML and CSS, single column, standard fonts.

## Before opening a pull request

```sh
pip install -r requirements-docs.txt
mkdocs build --strict
```

If you changed the template:

```sh
node scripts/render-pdfs.mjs
pip install pypdf
python scripts/check-pdf-text.py resume-template/pdf/*.pdf
```

Both should finish without errors or flagged problems.

## License of contributions

By contributing, you agree that changes to guides are licensed under CC BY 4.0 and changes to the template, scripts and configuration under MIT, as described in the README.
