# Audit report source

This README follows ASD-STE100.

These files make `../website-audit-2026-11.docx`. Do not edit the .docx by hand. Edit the source, then build the report again.

| File | Contents |
|---|---|
| `report.json` | The text, scores and findings of the report. |
| `report.js` | The script that makes the .docx from `report.json`. |
| `package.json` | The one dependency of the script: `docx`. |
| `render.swift` | A macOS script that makes one PNG image from each page of a PDF. |

## Build the report

1. Open a terminal in this folder.
2. Run `npm install`. Do this one time only.
3. Edit `report.json`.
4. Run this command:

   ```bash
   node report.js report.json ../website-audit-2026-11.docx
   ```

## Check the layout

Use Microsoft Word to make a PDF. Word cannot write to most folders on macOS, so save the PDF to Downloads.

1. Close the report in Word if it is open. The command closes the document without a save.
2. Run this command from this folder:

   ```bash
   osascript -e 'tell application "Microsoft Word"
   open POSIX file "'"$PWD"'/../website-audit-2026-11.docx"
   set d to active document
   save as d file name "'"$HOME"'/Downloads/audit-check.pdf" file format format PDF
   close d saving no
   end tell'
   ```

3. Make one image for each page:

   ```bash
   rm -rf /tmp/audit-pages && mkdir -p /tmp/audit-pages && swift render.swift ~/Downloads/audit-check.pdf /tmp/audit-pages
   ```

4. Look at each image. Make sure that no table row breaks across two pages.
5. Delete `~/Downloads/audit-check.pdf`.

## Rules for the text

- Write the report in ASD-STE100.
- Use issue numbers, for example `#103`, when you refer to a change.
- Use these words in the middle column of a findings table: `Pass`, `Fixed` or `To confirm`. The script gives each word its colour.
