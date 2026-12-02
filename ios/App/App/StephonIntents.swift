import AppIntents
import Foundation
import HealthKit

/// "Hey Siri, ask STEPHON how I'm doing" (A-27).
/// Reads today's steps straight from HealthKit (so it's fresh even if the app hasn't been opened)
/// and answers with one of Stephon's lines for that mood. The lines are written by the app via
/// StephonHealthKit.setSiriLines whenever it starts or the roast intensity changes.
@available(iOS 16.0, *)
struct HowAmIDoingIntent: AppIntent {
    static var title: LocalizedStringResource = "How am I doing?"
    static var description = IntentDescription("Stephon tells you what he thinks of today's steps.")
    static var openAppWhenRun: Bool = false
    static var authenticationPolicy: IntentAuthenticationPolicy = .requiresAuthentication

    func perform() async throws -> some IntentResult & ProvidesDialog {
        let steps = await StephonSiri.todaySteps()
        return .result(dialog: "\(StephonSiri.reply(steps: steps))")
    }
}

@available(iOS 16.0, *)
struct StephonShortcuts: AppShortcutsProvider {
    static var appShortcuts: [AppShortcut] {
        AppShortcut(
            intent: HowAmIDoingIntent(),
            phrases: [
                "Ask \(.applicationName) how I'm doing",
                "How am I doing in \(.applicationName)",
                "\(.applicationName) roast me",
            ],
            shortTitle: "How am I doing?",
            systemImageName: "figure.walk"
        )
    }
}

enum StephonSiri {
    struct Tier: Decodable { let min: Int; let lines: [String] }
    struct Pack: Decodable { let tiers: [Tier]; let goal: Int }
    static let store = HKHealthStore()

    static func todaySteps() async -> Int? {
        guard HKHealthStore.isHealthDataAvailable(),
              let type = HKQuantityType.quantityType(forIdentifier: .stepCount) else { return nil }
        let start = Calendar.current.startOfDay(for: Date())
        let predicate = HKQuery.predicateForSamples(withStart: start, end: Date(), options: .strictStartDate)
        return await withCheckedContinuation { cont in
            let q = HKStatisticsQuery(quantityType: type, quantitySamplePredicate: predicate, options: .cumulativeSum) { _, stats, _ in
                cont.resume(returning: stats?.sumQuantity().map { Int($0.doubleValue(for: .count()).rounded()) })
            }
            store.execute(q)
        }
    }

    static func reply(steps: Int?) -> String {
        guard let json = UserDefaults.standard.string(forKey: "stephon.siri"),
              let data = json.data(using: .utf8),
              let pack = try? JSONDecoder().decode(Pack.self, from: data),
              !pack.tiers.isEmpty else {
            return "Open STEPHON once so I can meet your legs. Then ask me again."
        }
        guard let s = steps, s > 0 else {
            return "Zero steps. Either you're a statue, or I can't see your Health data. Check Settings, Health, Data Access, STEPHON."
        }
        let tier = pack.tiers.last { s >= $0.min } ?? pack.tiers[0]
        let line = tier.lines.randomElement() ?? "Walk."
        let f = NumberFormatter()
        f.numberStyle = .decimal
        let n = f.string(from: NSNumber(value: s)) ?? "\(s)"
        return s >= pack.goal ? "\(n) steps. Goal hit. \(line)" : "\(n) steps. \(line)"
    }
}
