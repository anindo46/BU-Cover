# BU Cover Page Maker
A4 cover pages for University of Barishal assignments, lab reports, term papers and projects.
Made by Anindo Paul Sourav.

## Deploy on GitHub Pages
1. Create a repo, upload everything in this folder (index.html, data.js, assets/).
2. Settings > Pages > Deploy from branch > main / root.
3. Open the link GitHub gives you.

## Edit teachers
Open `data.js`. Each teacher is one line: `["Name", "Designation"]`. Add `, 1` at the end for study leave.
Teacher data was collected from bu.ac.bd/faculty-directory in Dec 2026; students can also type any teacher manually.

## Show "made by Anindo" on every cover
In index.html set `SHOW_CREDIT_ON_COVER_DEFAULT = true`.
