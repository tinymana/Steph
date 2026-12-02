import Foundation
import Capacitor
import HealthKit

/// STEPHON's HealthKit bridge (docs/HEALTHKIT_INTEGRATION.md).
///
/// Read-only, step count only. Returns DAILY TOTALS from an
/// HKStatisticsCollectionQuery (cumulative sum, local-midnight buckets), which
/// merges iPhone + Apple Watch samples so steps are never double counted.
/// A day with no samples is omitted, so the app shows it as missing, not zero.
@objc(StephonHealthKitPlugin)
public class StephonHealthKitPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "StephonHealthKitPlugin"
    public let jsName = "StephonHealthKit"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "isAvailable", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "requestAuthorization", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "queryDailySteps", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "enableBackgroundUpdates", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "setSiriLines", returnType: CAPPluginReturnPromise),
    ]

    private let store = HKHealthStore()
    private let stepType = HKQuantityType.quantityType(forIdentifier: .stepCount)!
    private var observer: HKObserverQuery?

    private static let dayFormatter: DateFormatter = {
        let f = DateFormatter()
        f.calendar = Calendar(identifier: .gregorian)
        f.locale = Locale(identifier: "en_US_POSIX")
        f.timeZone = TimeZone.current
        f.dateFormat = "yyyy-MM-dd"
        return f
    }()

    @objc func isAvailable(_ call: CAPPluginCall) {
        call.resolve(["available": HKHealthStore.isHealthDataAvailable()])
    }

    /// Shows Apple's permission sheet once. iOS never reveals whether READ
    /// access was denied, so "requested" only means the sheet was handled.
    @objc func requestAuthorization(_ call: CAPPluginCall) {
        guard HKHealthStore.isHealthDataAvailable() else {
            call.resolve(["requested": false])
            return
        }
        store.requestAuthorization(toShare: nil, read: [stepType]) { success, error in
            if let error = error {
                call.reject(error.localizedDescription)
                return
            }
            call.resolve(["requested": success])
        }
    }

    /// queryDailySteps({ from: "YYYY-MM-DD", to: "YYYY-MM-DD" }) → { days: [{ date, steps }], queriedAt }
    @objc func queryDailySteps(_ call: CAPPluginCall) {
        guard let fromStr = call.getString("from"), let toStr = call.getString("to"),
              let fromDay = Self.dayFormatter.date(from: fromStr),
              let toDay = Self.dayFormatter.date(from: toStr) else {
            call.reject("from and to must be YYYY-MM-DD")
            return
        }
        let cal = Calendar.current
        let start = cal.startOfDay(for: fromDay)
        guard let end = cal.date(byAdding: .day, value: 1, to: cal.startOfDay(for: toDay)) else {
            call.reject("bad date range")
            return
        }
        let predicate = HKQuery.predicateForSamples(withStart: start, end: end, options: .strictStartDate)
        let query = HKStatisticsCollectionQuery(
            quantityType: stepType,
            quantitySamplePredicate: predicate,
            options: .cumulativeSum,
            anchorDate: start,
            intervalComponents: DateComponents(day: 1)
        )
        query.initialResultsHandler = { _, results, error in
            if let error = error {
                // e.g. the Health database is locked while the phone is locked.
                call.reject(error.localizedDescription, "HEALTH_QUERY_FAILED")
                return
            }
            var days: [[String: Any]] = []
            results?.enumerateStatistics(from: start, to: end.addingTimeInterval(-1)) { stats, _ in
                if let sum = stats.sumQuantity() {
                    days.append([
                        "date": Self.dayFormatter.string(from: stats.startDate),
                        "steps": Int(sum.doubleValue(for: .count()).rounded()),
                    ])
                }
            }
            call.resolve([
                "days": days,
                "queriedAt": ISO8601DateFormatter().string(from: Date()),
            ])
        }
        store.execute(query)
    }

    /// Wakes the app when new step samples land (iOS delivers at most ~hourly
    /// for step count). Emits "stepsChanged" to JS so the app re-syncs.
    @objc func enableBackgroundUpdates(_ call: CAPPluginCall) {
        if observer == nil {
            let q = HKObserverQuery(sampleType: stepType, predicate: nil) { [weak self] _, completion, error in
                if error == nil {
                    self?.notifyListeners("stepsChanged", data: [:])
                }
                completion()
            }
            observer = q
            store.execute(q)
        }
        store.enableBackgroundDelivery(for: stepType, frequency: .hourly) { ok, error in
            call.resolve(["enabled": ok, "error": error?.localizedDescription ?? ""])
        }
    }

    /// setSiriLines({ json }) → stores Stephon's mood lines for the Siri shortcut
    /// ("Ask STEPHON how I'm doing", App/StephonIntents.swift), which runs without the web view.
    @objc func setSiriLines(_ call: CAPPluginCall) {
        guard let json = call.getString("json") else { call.reject("json required"); return }
        UserDefaults.standard.set(json, forKey: "stephon.siri")
        call.resolve()
    }
}
