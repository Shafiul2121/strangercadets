# Stranger Cadets

Anonymous one-to-one text chat, open to anyone aged 18 or older. Everyone gets a random callsign (e.g. "Cadet Falcon-42"). No signup and no access code.

## Run on your computer
    npm install
    ADMIN_TOKEN=choose-a-long-secret npm start
Open http://localhost:3000 in two browser tabs.

## Put it online (Render, free plan, about 10 minutes)
1. Create a free GitHub account, make a new repository, and upload all files from this folder (keep `index.html` inside the `public` folder).
2. Sign up at render.com, choose New > Web Service, and connect that repository.
3. Build command: `npm install`  Start command: `node server.js`
4. Under Environment add `ADMIN_TOKEN` (a long secret). You no longer need `ACCESS_CODE`.
5. Deploy. Render gives you a link like https://your-app.onrender.com. Share that link with anyone.
Railway and Fly.io work the same way. The free Render plan sleeps after 15 minutes idle, so the first visit may take about 30 seconds.

## Moderation
- Reports save the last 30 messages. View them at /admin/reports?token=YOUR_ADMIN_TOKEN
- A user reported 3 times is blocked for 24 hours. The file and blocks reset when the free server restarts.
- Links and phone numbers are blocked in chat.

## Safety, please read
This site is 18+ only and open to the public. The age check is a tick-box that users confirm themselves, so it is not proof of age. Do not promote it to school students or to cadets under 18. Check reports regularly. Reports store IP addresses, so mention this in your privacy notice.
