import WidgetKit
import SwiftUI
import HealthKit

// STEPHON Home Screen widget (docs/WIDGET.md). Small: Stephon's face + steps.
// Medium: face, steps, mood, steps to the next mood and his latest line.
// Data comes from the app via the App Group; steps are refreshed here from
// HealthKit when the phone is unlocked (falls back to the app's last value).

let GROUP = "group.com.tinymana.stephon"
let TIERS = [0, 1_000, 2_500, 5_000, 7_500, 10_000, 15_000, 20_000]
let MOODS = ["Disgusted", "Angry", "Unimpressed", "Skeptical", "Amused", "Smug", "Superior", "Ascended Chad"]
let LCD_BG = Color(red: 0.639, green: 0.725, blue: 0.541)
let LCD_INK = Color(red: 0.114, green: 0.165, blue: 0.090)

struct Entry: TimelineEntry {
    let date: Date
    let steps: Int
    let goal: Int
    let line: String
    let faces: [String]
    var tier: Int { TIERS.lastIndex(where: { steps >= $0 }) ?? 0 }
    var toNext: Int? { tier < 7 ? TIERS[tier + 1] - steps : nil }
}

struct Provider: TimelineProvider {
    let health = HKHealthStore()

    func placeholder(in context: Context) -> Entry { Entry(date: .now, steps: 7_421, goal: 10_000, line: "Was that a warm-up?", faces: []) }

    func getSnapshot(in context: Context, completion: @escaping (Entry) -> Void) { completion(stored()) }

    func getTimeline(in context: Context, completion: @escaping (Timeline<Entry>) -> Void) {
        let base = stored()
        todaySteps { live in
            let e = Entry(date: .now, steps: max(live ?? base.steps, base.steps), goal: base.goal, line: base.line, faces: base.faces)
            completion(Timeline(entries: [e], policy: .after(.now.addingTimeInterval(20 * 60))))
        }
    }

    func stored() -> Entry {
        let d = UserDefaults(suiteName: GROUP)
        let updated = d?.object(forKey: "updatedAt") as? Date ?? .distantPast
        let sameDay = Calendar.current.isDateInToday(updated)
        return Entry(date: .now, steps: sameDay ? (d?.integer(forKey: "steps") ?? 0) : 0,
                     goal: max(1_000, d?.integer(forKey: "goal") ?? 10_000),
                     line: sameDay ? (d?.string(forKey: "line") ?? "") : "New day. Same expectations.",
                     faces: d?.stringArray(forKey: "faces") ?? [])
    }

    /// Today's steps from HealthKit (nil if locked, unauthorised or unavailable).
    func todaySteps(_ done: @escaping (Int?) -> Void) {
        guard HKHealthStore.isHealthDataAvailable(), let type = HKQuantityType.quantityType(forIdentifier: .stepCount) else { return done(nil) }
        let start = Calendar.current.startOfDay(for: .now)
        let pred = HKQuery.predicateForSamples(withStart: start, end: .now)
        let q = HKStatisticsQuery(quantityType: type, quantitySamplePredicate: pred, options: .cumulativeSum) { _, stats, _ in
            done(stats?.sumQuantity().map { Int($0.doubleValue(for: .count())) })
        }
        health.execute(q)
    }
}

/// 64×48 1-bit LCD face drawn from the base64 bits the app saved for each mood.
struct LCDFace: View {
    let bits: Data?
    var body: some View {
        Canvas { ctx, size in
            ctx.fill(Path(CGRect(origin: .zero, size: size)), with: .color(LCD_BG))
            guard let bits else { return }
            let px = min(size.width / 64, size.height / 48)
            let ox = (size.width - px * 64) / 2, oy = (size.height - px * 48) / 2
            for i in 0..<(64 * 48) where bits.count == 384 && (bits[i >> 3] >> (7 - UInt8(i & 7))) & 1 == 1 {
                ctx.fill(Path(CGRect(x: ox + CGFloat(i % 64) * px, y: oy + CGFloat(i / 64) * px, width: px, height: px)), with: .color(LCD_INK))
            }
        }
    }
}

struct StephonWidgetView: View {
    @Environment(\.widgetFamily) var family
    let e: Entry
    var face: Data? { e.faces.indices.contains(e.tier) ? Data(base64Encoded: e.faces[e.tier]) : nil }
    var body: some View {
        if family == .systemSmall {
            VStack(spacing: 4) {
                LCDFace(bits: face).clipShape(RoundedRectangle(cornerRadius: 6))
                Text(e.steps.formatted()).font(.system(size: 20, weight: .black, design: .monospaced)).foregroundStyle(LCD_INK)
            }
            .containerBackground(LCD_BG, for: .widget)
        } else {
            HStack(spacing: 10) {
                LCDFace(bits: face).frame(maxWidth: .infinity).clipShape(RoundedRectangle(cornerRadius: 6))
                VStack(alignment: .leading, spacing: 4) {
                    Text(MOODS[e.tier].uppercased()).font(.system(size: 12, weight: .heavy, design: .monospaced))
                    Text(e.steps.formatted()).font(.system(size: 28, weight: .black, design: .monospaced))
                    Text(e.toNext.map { "\($0.formatted()) to \(MOODS[e.tier + 1])" } ?? "Maxed. Show-off.").font(.system(size: 11, design: .monospaced))
                    if !e.line.isEmpty { Text("“\(e.line)”").font(.system(size: 11, weight: .semibold)).lineLimit(3) }
                }
                .foregroundStyle(LCD_INK)
            }
            .containerBackground(LCD_BG, for: .widget)
        }
    }
}

@main
struct StephonWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "StephonWidget", provider: Provider()) { StephonWidgetView(e: $0) }
            .configurationDisplayName("Stephon")
            .description("He’s watching. Today’s steps and his opinion of them.")
            .supportedFamilies([.systemSmall, .systemMedium])
    }
}
