import Foundation
import EchoStack

/// React Native bridge to the native EchoStack iOS SDK.
@objc(EchoStackModule)
class EchoStackModule: NSObject {

    @objc static func requiresMainQueueSetup() -> Bool {
        return false
    }

    @objc func configure(_ apiKey: String, serverURL: String, logLevel: String) {
        let level: EchoStackLogLevel
        switch logLevel {
        case "debug": level = .debug
        case "warning": level = .warning
        case "error": level = .error
        default: level = .none
        }

        EchoStack.shared.configure(apiKey: apiKey, serverURL: serverURL, logLevel: level)
    }

    @objc func enableAppleAdsAttribution(
        _ resolve: @escaping RCTPromiseResolveBlock,
        rejecter reject: @escaping RCTPromiseRejectBlock
    ) {
        // Apple Ads attribution is enabled during configure on iOS
        resolve(true)
    }

    @objc func getEchoStackId(
        _ resolve: @escaping RCTPromiseResolveBlock,
        rejecter reject: @escaping RCTPromiseRejectBlock
    ) {
        resolve(EchoStack.shared.getEchoStackId())
    }

    @objc func getAttributionParams(
        _ resolve: @escaping RCTPromiseResolveBlock,
        rejecter reject: @escaping RCTPromiseRejectBlock
    ) {
        resolve(EchoStack.shared.getAttributionParams())
    }

    @objc func isSdkDisabled(
        _ resolve: @escaping RCTPromiseResolveBlock,
        rejecter reject: @escaping RCTPromiseRejectBlock
    ) {
        resolve(EchoStack.shared.isSdkDisabled())
    }

    @objc func sendEvent(
        _ eventType: String,
        params: NSDictionary,
        resolver resolve: @escaping RCTPromiseResolveBlock,
        rejecter reject: @escaping RCTPromiseRejectBlock
    ) {
        let parameters = params as? [String: Any]
        EchoStack.shared.sendEvent(eventType, parameters: parameters)
        resolve(nil)
    }
}
