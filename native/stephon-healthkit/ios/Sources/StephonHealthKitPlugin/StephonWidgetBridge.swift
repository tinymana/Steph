import Foundation
import Capacitor
import WidgetKit

/// STEPHON → Home Screen widget bridge (docs/WIDGET.md).
/// The app writes what the widget shows into the shared App Group, then asks
/// WidgetKit to redraw. Active since 2026-12-01 (paid team + App Groups on both targets).
@objc(StephonWidgetPlugin)
public class StephonWidgetPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "StephonWidgetPlugin"
    public let jsName = "StephonWidget"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "update", returnType: CAPPluginReturnPromise),
    ]
    static let group = "group.com.tinymana.stephon"

    /// update({ steps, goal, tier, mood, toNext, line, face (base64 1-bit 64×48), faces: [8 × base64] })
    @objc func update(_ call: CAPPluginCall) {
        guard let d = UserDefaults(suiteName: Self.group) else { call.reject("App Group missing"); return }
        for key in ["steps", "goal", "tier", "toNext"] { if let v = call.getInt(key) { d.set(v, forKey: key) } }
        for key in ["mood", "line", "face"] { if let v = call.getString(key) { d.set(v, forKey: key) } }
        if let faces = call.getArray("faces", String.self) { d.set(faces, forKey: "faces") }
        d.set(Date(), forKey: "updatedAt")
        WidgetCenter.shared.reloadAllTimelines()
        call.resolve()
    }
}
