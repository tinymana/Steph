# STEPHON Home Screen widget

**Status:** code written (`native/widget/`), parked until the Apple Developer membership is approved,
because the app and the widget share data through an **App Group**, which needs a paid team.

## What it shows
- **Small:** Stephon's face for today's mood on the LCD green, and today's steps.
- **Medium:** face, mood name, steps, "X to <next mood>", and his latest line.
- Steps refresh about every 20 minutes (and every time the app updates them). When the phone is
  unlocked the widget also reads today's steps from Apple Health itself; otherwise it shows the
  app's last value. A new day starts at 0 with "New day. Same expectations." until the app runs.

## How it works
- `src/game/widget.ts` sends `{ steps, goal, tier, mood, toNext, line }` (and the 8 mood faces once)
  whenever steps sync or he says something. Until the widget exists, it does nothing.
- `native/widget/StephonWidgetBridge.swift` (Capacitor plugin `StephonWidget`) writes that into the App
  Group `group.com.tinymana.stephon` and asks WidgetKit to redraw.
- `native/widget/StephonWidget.swift` is the widget itself (SwiftUI + WidgetKit, iOS 17+).

## Turning it on (done 2026-12-01)

Status: widget target added, paid team + App Groups on App and StephonWidgetExtension, bridge moved into the plugin. Steps kept for reference.

### Steps
In Xcode, with `ios/App/App.xcodeproj` open:
1. **File → New → Target… → Widget Extension.** Product name `StephonWidget`. Untick "Include Live
   Activity" and "Include Configuration App Intent". Finish → **Don't Activate** the new scheme.
2. Delete the Swift files Xcode generated in the `StephonWidget` folder and drag in
   `native/widget/StephonWidget.swift` (tick only the StephonWidget target).
3. **App target → Signing & Capabilities → + Capability → App Groups → +** `group.com.tinymana.stephon`.
   Do the same for the **StephonWidget** target. Optional: add **HealthKit** to the widget target too
   (live steps while unlocked).
4. Tell Claude "widget's added" — the bridge file gets moved into the plugin and synced
   (`native/widget/StephonWidgetBridge.swift` → `native/stephon-healthkit/ios/Sources/StephonHealthKitPlugin/`),
   then `npm run build && npx cap sync ios` and ▶.
5. On the phone: long-press the Home Screen → **+** → search "Stephon" → add Small or Medium.
