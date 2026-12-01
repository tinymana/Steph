# Running STEPHON on your iPhone

You need: a Mac with Xcode, an iPhone with a USB cable, Node.js 22+ and the
code from GitHub (branch `stephon`).

## One-time setup

1. **Get the code.** In GitHub Desktop: File → Clone Repository → `tinymana/Steph`.
   Then switch the current branch to **`stephon`**.
2. **Open Terminal** in that folder (GitHub Desktop: Repository → Open in Terminal) and run:
   ```bash
   node -v          # must print v22 or higher
   npm install
   npm run ios      # builds the app and opens it in Xcode
   ```
   Xcode takes a minute the first time to download Capacitor (Swift packages).
3. **Sign the app in Xcode.**
   - In the left sidebar click **App** (the blue icon), then the **App** target.
   - Open **Signing & Capabilities**.
   - **Team:** pick your paid Apple Developer team (not the one marked "Personal Team").
   - If Xcode says the bundle identifier is taken, change
     `com.tinymana.stephon` to something unique, like `com.yourname.stephon`.
   - **HealthKit** should already be listed under capabilities.
4. **Prepare the iPhone.**
   - Plug it in and tap **Trust This Computer** on the phone.
   - Turn on **Settings → Privacy & Security → Developer Mode**, and restart when asked.
5. **Run it.** In Xcode's top bar choose your iPhone as the destination and press **▶ Run**.
6. **First launch only:** if iOS blocks the app, go to **Settings → General →
   VPN & Device Management**, tap your Apple ID and choose **Trust**.

## In the app

Press Start, pick a name, then tap **Connect Apple Health** and allow **Steps**.
Stephon imports up to a year of history and reacts to today's steps. Walk around
with the app open and he updates about once a minute.

## After code changes

```bash
git pull
npm run ios
```
Then press ▶ Run in Xcode again.

## Good to know

- **Free Apple ID vs paid membership.** A free Apple ID (Personal Team) can
  install on your own phone, but the app stops opening after 7 days until you
  run it from Xcode again. If Xcode refuses the HealthKit capability on a
  Personal Team, a paid Apple Developer membership is required. Push
  notifications, TestFlight and HealthKit background delivery need the paid
  membership in any case.
- **Background updates** are on (HealthKit background delivery, needs the paid
  membership's team selected in Signing). iOS wakes the app at most about hourly.
- **Saves** live on the phone. Deleting the app deletes the save until online
  accounts are switched on.
