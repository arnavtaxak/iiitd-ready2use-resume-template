
# IIITD Resume Builder — Version 2.1

[![Create Your Resume](https://img.shields.io/badge/Create_Your_Resume-3FADA8?style=for-the-badge)](https://arnavtaxak.github.io/iiitd-ready2use-resume-template/)

[![License: MIT](https://img.shields.io/badge/License-MIT-3FADA8.svg)](LICENSE)

An unofficial, client-side resume builder inspired by IIIT Delhi's teal and grey visual identity. No account, backend or installation is required for the hosted version.

## Use

Open the GitHub Pages website, fill in the editor, and watch the A4 preview update.

Expand sections to add, remove or reorder entries. Empty sections are hidden.

Enter full `https://` URLs for profile and project links. Use one line per bullet point.

- **Save as PDF:** Select A4, portrait, default margins, 100% scale, disable headers and footers and enable background graphics. Check the actual print preview for page count.
- **Export data:** Download a JSON backup of your details.
- **Import data:** Restore a previously exported JSON file.
- **Reset all data:** Clear the editor back to its starting values.

Data is saved in localStorage on the current browser and origin. It is not sent to a backend.

Clearing browser data removes the saved copy; keep a JSON backup.

JSON exports contain personal information and should not be committed to a public repository.

## Development

Open the folder with VS Code and use Live Server (or another local static server).

The project uses HTML, CSS and vanilla JavaScript.

## Project Structure

```text
iiitd-ready2use-resume-template/
├── index.html
├── style.css
├── script.js
├── README.md
├── .gitignore
└── assets/
    └── logo.webp
```

- `index.html` — Editor and preview structure.
- `style.css` — IIITD colours, layout and A4 print styling.
- `script.js` — State, forms, live rendering and local storage.
- `assets/logo.webp` — College logo.

## Deploy

Upload the files to your GitHub repository.

In Settings > Pages, select Deploy from a branch, main, / (root), then Save.

The website requires no build step.

## Branding and Acknowledgements



This project is not endorsed by IIIT Delhi. The logo belongs to its respective rights holder.

Verify logo usage permission and placement-cell resume requirements before public distribution or submission.

## What's New in Version 2.1

- Visible and clickable GitHub and LinkedIn profile URLs.
- Automatic HTTPS prefix for profile and project URLs.
- Two-column technical skills layout.
- Separate grade labels and grade values.
- Support for CGPA, GPA, grades, percentages and marks.
- Unlimited practical customization through user-defined sections.
- Custom sections with bullet points or detailed entries.
- Add, remove and reorder custom sections.
- Custom section data included in auto-save and JSON backups.
- Backward compatibility with Version 2.0 resume data.
