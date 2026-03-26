/**
 * EchoStack React Native SDK
 *
 * Thin TypeScript wrapper over native iOS and Android SDKs.
 * All logic lives in the native layer — this is just the bridge.
 *
 * Usage:
 * ```tsx
 * import { EchoStack, EventType } from 'echostack-react-native';
 *
 * // In app initialization:
 * EchoStack.configure('es_live_...');
 *
 * // Send events:
 * await EchoStack.sendEvent(EventType.Purchase, { revenue: 29.99, currency: 'USD' });
 *
 * // Get attribution:
 * const attribution = await EchoStack.getAttributionParams();
 * ```
 */

import { NativeModules, Platform } from 'react-native';

const { EchoStackModule } = NativeModules;

if (!EchoStackModule) {
  throw new Error(
    'EchoStack native module not found. Make sure echostack-react-native is properly linked. ' +
    'If you are using Expo, you need to use a development build (not Expo Go).'
  );
}

/** Predefined event types matching EchoStack backend conventions. */
export enum EventType {
  Install = 'install',
  TrialStart = 'trial_start',
  TrialQualified = 'trial_qualified',
  Purchase = 'purchase',
  Subscribe = 'subscribe',
  AdImpression = 'ad_impression',
  AdClick = 'ad_click',
}

/** Attribution result from the matching engine. */
export interface Attribution {
  network: string | null;
  campaign_id: string | null;
  campaign_name: string | null;
  adset_id: string | null;
  ad_id: string | null;
  keyword: string | null;
  match_type: 'deterministic' | 'probabilistic' | 'skan' | 'unmatched';
  confidence: number;
}

/** EchoStack configuration options. */
export interface ConfigureOptions {
  /** Override server URL (default: https://api.echostack.app) */
  serverURL?: string;
  /** Log level: 'none' | 'error' | 'warning' | 'debug' */
  logLevel?: 'none' | 'error' | 'warning' | 'debug';
}

/**
 * EchoStack React Native SDK — mobile attribution for ad networks.
 */
export const EchoStack = {
  /**
   * Initialize the SDK. Call once at app startup.
   */
  configure(apiKey: string, options?: ConfigureOptions): void {
    EchoStackModule.configure(
      apiKey,
      options?.serverURL ?? 'https://api.echostack.app',
      options?.logLevel ?? 'none',
    );
  },

  /**
   * Enable Apple Search Ads attribution (iOS only).
   * Returns false on Android.
   */
  async enableAppleAdsAttribution(): Promise<boolean> {
    if (Platform.OS !== 'ios') return false;
    return EchoStackModule.enableAppleAdsAttribution();
  },

  /**
   * Get the unique device installation ID.
   */
  async getEchoStackId(): Promise<string> {
    return EchoStackModule.getEchoStackId();
  },

  /**
   * Get attribution parameters after matching completes.
   * Returns null if not yet available or unmatched.
   */
  async getAttributionParams(): Promise<Attribution | null> {
    return EchoStackModule.getAttributionParams();
  },

  /**
   * Check if the SDK is disabled (invalid key, fatal error).
   */
  async isSdkDisabled(): Promise<boolean> {
    return EchoStackModule.isSdkDisabled();
  },

  /**
   * Send an in-app event. Events are queued and flushed in batches.
   */
  async sendEvent(
    eventType: EventType | string,
    parameters?: Record<string, unknown>,
  ): Promise<void> {
    return EchoStackModule.sendEvent(eventType, parameters ?? {});
  },
};

export default EchoStack;
