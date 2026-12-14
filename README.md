
# IIITD Resume Template

A minimal, customizable resume template inspired by the visual identity of Indraprastha Institute of Information Technology, Delhi (IIIT Delhi). Built with HTML and CSS for students preparing for internships and placements.

## Features

- Clean, single-column layout with IIITD-inspired teal and grey colours.
- A4 print layout and built-in **Save as PDF** button.
- Clickable email, phone, GitHub and LinkedIn links.
- Reusable sections for education, technical skills, projects, experience, achievements and positions of responsibility.
- Responsive layout for mobile devices.
- No external libraries, dependencies or installation required.

## Project Structure

```text
iiitd-resume-template/
├── index.html       # Resume content and structure
├── style.css        # Layout, colours and print styling
├── assets/
│   └── logo.webp    # College logo
└── README.md        # Documentation
```

## Getting Started

1. Download this repository using **Code > Download ZIP**, or fork it to your GitHub account.
2. Extract the files if you downloaded the ZIP.
3. Open the project folder in VS Code or any text editor.
4. Open `index.html` in your browser to preview the resume.
5. Edit the placeholder information in `index.html` and refresh the browser.

You can also use the Live Server extension in VS Code for automatic browser refresh while editing.

## Customization

Edit `index.html` to update:

- Personal information
- Contact details and social links
- Education
- Technical skills
- Projects
- Experience
- Achievements
- Positions of responsibility

Duplicate an existing `.entry` block to add another project or experience. Remove sections that do not apply to you.

Edit `style.css` to change fonts, spacing, logo size or colours.

## Colour Palette

The template follows the IIIT Delhi colour scheme. All colours are defined as CSS variables in the `:root` selector of `style.css`.

| Colour | Hex Code |
| --- | --- |
| IIITD Teal | `#3FADA8` |
| Light Grey | `#808080` |
| Medium Grey | `#666666` |
| Dark Grey | `#4D4D4D` |
| Charcoal | `#333333` |
| White | `#FFFFFF` |

## Export as PDF

1. Open `index.html` in Chrome or Edge.
2. Click **Save as PDF** at the bottom of the page, or press `Ctrl + P`.
3. Use the following print settings:

   | Setting | Value |
   | --- | --- |
   | Destination | Save as PDF |
   | Paper size | A4 |
   | Layout | Portrait |
   | Margins | Default |
   | Scale | 100% |
   | Headers and footers | Off |
   | Background graphics | On |

4. Check the print preview and save the PDF.

The print button is automatically hidden in the PDF.

The number of pages depends on the amount of content. Adjust the content and spacing if necessary to maintain a single-page resume.

## Host on GitHub Pages

1. Upload the project files to your GitHub repository.
2. Open the repository's **Settings > Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Select the `main` branch and `/ (root)` folder.
5. Click **Save**.
6. Once deployed, GitHub will display your website URL.

Keep placeholder contact details in the public template if you do not want to publish your personal information.

## Technologies Used

- HTML5
- CSS3
- CSS Flexbox
- CSS Grid
- CSS Custom Properties
- CSS Media Queries

## Contributing

Suggestions, bug reports and improvements are welcome.

If you would like to contribute, feel free to open an issue or submit a pull request.

## Acknowledgements

- IIIT Delhi for the inspiration behind the colour palette and visual identity.

## Disclaimer

This is an unofficial, student-created template and is not affiliated with or endorsed by IIIT Delhi. The institute logo belongs to its respective rights holder.

Check applicable logo usage and placement-cell resume requirements before distributing or submitting the template.

---

Made for the IIIT Delhi student community.

If you find this template useful, consider giving the repository a star!
