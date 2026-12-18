# Stranger Cadets

Anonymous one-to-one text chat for BNCC cadets. Cadets get a random callsign (e.g. "Cadet Falcon-42").

## Run on your computer
    npm install
    ACCESS_CODE=bncc2027 ADMIN_TOKEN=choose-a-long-secret npm start
Open http://localhost:3000 in two browser tabs.

## Put it online (Render, free plan, about 10 minutes)
1. Create a free GitHub account, make a new repository, and upload all files from this folder.
2. Sign up at render.com, choose New > Web Service, and connect that repository.
3. Build command: `npm install`  Start command: `node server.js`
4. Under Environment add `ACCESS_CODE` (a code you share only with cadets) and `ADMIN_TOKEN` (a long secret).
5. Deploy. Render gives you a link like https://your-app.onrender.com. Share that link plus the code.
Railway and Fly.io work the same way. The free Render plan sleeps after 15 minutes idle, so the first visit may take about 30 seconds.

## Moderation
- Reports save the last 30 messages. View them at /admin/reports?token=YOUR_ADMIN_TOKEN
- A cadet reported 3 times is blocked for 24 hours. The file and blocks reset when the free server restarts.
- Links and phone numbers are blocked in chat.

## Safety, please read
BNCC cadets are often under 18. Under-18s are only matched with under-18s, but the age choice is self-declared, so it is not proof. Keep the access code limited to cadets, check reports regularly, and have a teacher or ANO supervise. Tell your own unit and school before launching. Reports store IP addresses, so mention this in your privacy notice.
"# strangercadets" 
