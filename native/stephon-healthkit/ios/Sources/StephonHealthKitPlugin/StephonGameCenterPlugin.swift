import Foundation
import Capacitor
import GameKit

/// STEPHON's Game Center bridge (docs/GAME_CENTER.md, A-28).
///
/// One recurring leaderboard, "stephon.weekly.steps" (resets every Monday, set up in
/// App Store Connect). The app submits this week's step total; the Ranks tab shows
/// your Game Center friends. Needs the Game Center capability (paid Apple team);
/// until then authenticate() simply reports false and everything else no-ops.
@objc(StephonGameCenterPlugin)
public class StephonGameCenterPlugin: CAPPlugin, CAPBridgedPlugin, GKGameCenterControllerDelegate {
    public let identifier = "StephonGameCenterPlugin"
    public let jsName = "StephonGameCenter"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "authenticate", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "submitWeekly", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "friendsWeekly", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "showLeaderboard", returnType: CAPPluginReturnPromise),
    ]

    static let weeklyID = "stephon.weekly.steps"

    /// authenticate({ interactive }) → { authenticated, name }.
    /// interactive=false never shows UI (app start); true shows Apple's sign-in sheet if needed.
    @objc func authenticate(_ call: CAPPluginCall) {
        let interactive = call.getBool("interactive") ?? false
        let local = GKLocalPlayer.local
        if local.isAuthenticated {
            call.resolve(["authenticated": true, "name": local.displayName])
            return
        }
        var done = false
        local.authenticateHandler = { [weak self] vc, error in
            if let vc = vc {
                if interactive, let host = self?.bridge?.viewController {
                    DispatchQueue.main.async { host.present(vc, animated: true) }
                    return // called again once the sheet is finished
                }
                if !done { done = true; call.resolve(["authenticated": false, "name": ""]) }
                return
            }
            if done { return }
            done = true
            call.resolve([
                "authenticated": local.isAuthenticated,
                "name": local.isAuthenticated ? local.displayName : "",
                "error": error?.localizedDescription ?? "",
            ])
        }
    }

    /// submitWeekly({ score }) → { submitted }. Game Center keeps your best score for the week.
    @objc func submitWeekly(_ call: CAPPluginCall) {
        guard GKLocalPlayer.local.isAuthenticated else { call.resolve(["submitted": false]); return }
        let score = call.getInt("score") ?? 0
        GKLeaderboard.submitScore(score, context: 0, player: GKLocalPlayer.local, leaderboardIDs: [Self.weeklyID]) { error in
            call.resolve(["submitted": error == nil, "error": error?.localizedDescription ?? ""])
        }
    }

    /// friendsWeekly() → { entries: [{ name, score, rank, me }] } for this week's board, friends only.
    @objc func friendsWeekly(_ call: CAPPluginCall) {
        guard GKLocalPlayer.local.isAuthenticated else { call.resolve(["entries": []]); return }
        GKLeaderboard.loadLeaderboards(IDs: [Self.weeklyID]) { boards, error in
            guard let board = boards?.first else {
                call.resolve(["entries": [], "error": error?.localizedDescription ?? "leaderboard not set up"])
                return
            }
            board.loadEntries(for: .friendsOnly, timeScope: .allTime, range: NSRange(location: 1, length: 50)) { local, entries, _, error in
                let meID = local?.player.gamePlayerID
                var out: [[String: Any]] = (entries ?? []).map {
                    ["name": $0.player.displayName, "score": $0.score, "rank": $0.rank, "me": $0.player.gamePlayerID == meID]
                }
                if let l = local, !(entries ?? []).contains(where: { $0.player.gamePlayerID == l.player.gamePlayerID }) {
                    out.append(["name": l.player.displayName, "score": l.score, "rank": l.rank, "me": true])
                }
                call.resolve(["entries": out, "error": error?.localizedDescription ?? ""])
            }
        }
    }

    /// Apple's own Game Center leaderboard screen (friends, this week).
    @objc func showLeaderboard(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            let vc = GKGameCenterViewController(leaderboardID: Self.weeklyID, playerScope: .friendsOnly, timeScope: .allTime)
            vc.gameCenterDelegate = self
            self.bridge?.viewController?.present(vc, animated: true)
            call.resolve()
        }
    }

    public func gameCenterViewControllerDidFinish(_ gameCenterViewController: GKGameCenterViewController) {
        gameCenterViewController.dismiss(animated: true)
    }
}
