# Morrow Café — freelance portfolio demo

A responsive, fictional specialty café website: menu filters; story; photo gallery and lightbox; sample reviews and local review submission; visit information; demo table reservations.

## Preview locally

Extract this ZIP and open index.html in a browser, or run `python -m http.server 8000` in the project folder and visit http://localhost:8000.

## Deploy on Vercel

**Fastest option:** visit https://vercel.com/drop and drop the ZIP or extracted project folder. Sign in or claim the temporary deployment to keep it live.

**GitHub option:**

1. Extract the ZIP. Upload the CONTENTS of the morrow-cafe directory (index.html, styles.css, app.js, assets, vercel.json) into a new GitHub repository, keeping their structure.
2. Sign in to Vercel, choose **Add New → Project**, and import the GitHub repository.
3. Choose Framework Preset **Other**. Keep the root directory at the folder containing index.html. No install/build command is needed; use the project root as output.
4. Click **Deploy** and open your generated Vercel URL.

Alternative: with Node.js installed, run `npx vercel` from the extracted project directory, sign into your Vercel account, answer the setup prompts, and use `npx vercel --prod` when ready.

## Before a real client launch

Replace the fictional name, images, menu, prices, hours, address, and example reviews with the café's approved materials. Add its real phone/email/WhatsApp links. The feedback and reservation features only store records in that browser's localStorage; they are not sent to a server or another person. For real reservations and public reviews, add a backend, validation, moderation and appropriate privacy information.
