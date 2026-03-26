package com.echostack.reactnative

import com.echostack.sdk.EchoStack
import com.echostack.sdk.LogLevel
import com.facebook.react.bridge.*

/**
 * React Native bridge to the native EchoStack Android SDK.
 */
class EchoStackModule(reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String = "EchoStackModule"

    @ReactMethod
    fun configure(apiKey: String, serverURL: String, logLevel: String) {
        val level = when (logLevel) {
            "debug" -> LogLevel.DEBUG
            "warning" -> LogLevel.WARNING
            "error" -> LogLevel.ERROR
            else -> LogLevel.NONE
        }

        EchoStack.configure(
            context = reactApplicationContext,
            apiKey = apiKey,
            serverURL = serverURL,
            logLevel = level
        )
    }

    @ReactMethod
    fun enableAppleAdsAttribution(promise: Promise) {
        // Not available on Android
        promise.resolve(false)
    }

    @ReactMethod
    fun getEchoStackId(promise: Promise) {
        promise.resolve(EchoStack.getEchoStackId())
    }

    @ReactMethod
    fun getAttributionParams(promise: Promise) {
        val params = EchoStack.getAttributionParams()
        if (params != null) {
            val map = Arguments.createMap()
            for ((key, value) in params) {
                when (value) {
                    is String -> map.putString(key, value)
                    is Int -> map.putInt(key, value)
                    is Double -> map.putDouble(key, value)
                    is Boolean -> map.putBoolean(key, value)
                    else -> map.putString(key, value.toString())
                }
            }
            promise.resolve(map)
        } else {
            promise.resolve(null)
        }
    }

    @ReactMethod
    fun isSdkDisabled(promise: Promise) {
        promise.resolve(EchoStack.isSdkDisabled())
    }

    @ReactMethod
    fun sendEvent(eventType: String, params: ReadableMap, promise: Promise) {
        val parameters = params.toHashMap().mapValues { it.value as Any }
        EchoStack.sendEvent(eventType, parameters)
        promise.resolve(null)
    }
}
