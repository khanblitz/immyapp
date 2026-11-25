# Published data

## story.json (Read my Story)

Emaad updates his story in the app: **Read my Story → ✏️ Update my story** (needs the editor PIN set in `js/config.js`).

1. Changes save on that device right away, so Emaad can preview them.
2. To share them with everyone, tap **Publish → Download story file**. This saves a file called `story.json`.
3. Put that file in this `data` folder (replace the old one) and re-deploy the app.

If there's no `story.json` here, the app shows the built-in story from `js/data/content.js` (English) and `js/i18n/es-data.js` (Spanish).

Once the app has an online server, Publish can save the story directly and these manual steps go away.
