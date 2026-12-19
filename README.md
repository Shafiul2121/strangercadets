# Stranger Cadets

Anonymous one-to-one text chat, open to everyone. No signup and no access code. Nobody sees a name, only "a stranger".

## Run on your computer
    npm install
    ADMIN_TOKEN=choose-a-long-secret npm start
Open http://localhost:3000 in two browser tabs.

## Put it online (Render, free plan, about 10 minutes)
1. Create a free GitHub account, make a new repository, and upload all files from this folder (keep `index.html` inside the `public` folder).
2. Sign up at render.com, choose New > Web Service, and connect that repository.
3. Build command: `npm install`  Start command: `node server.js`
4. Under Environment add `ADMIN_TOKEN` (a long secret).
5. Deploy. Render gives you a link like https://your-app.onrender.com. Share that link with anyone.
The free Render plan sleeps after 15 minutes idle, so the first visit may take about 30 seconds.

## Moderation
- Reports save the last 30 messages. View them at /admin/reports?token=YOUR_ADMIN_TOKEN
- A user reported 3 times is blocked for 24 hours. The file and blocks reset when the free server restarts.
- Links and phone numbers are blocked in chat.

## Safety, please read
Users must tick a box confirming they are an adult. This is self-declared and not proof of age, so please keep it in place. Check reports regularly, do not promote the site to schools or young people, and mention in your privacy notice that reports store IP addresses.
