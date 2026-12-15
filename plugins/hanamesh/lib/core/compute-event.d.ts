import { type ComputeUsage } from './compute.js';
type Measurement = {
    state: 'reported';
    value: number;
} | {
    state: 'unavailable';
    value: null;
};
export interface UsageCompute {
    useEventId: string;
    provider: string;
    model: string;
    calls: Measurement;
    inputTokens: Measurement;
    cacheWriteTokens: Measurement;
    cacheWrite5mTokens?: Measurement;
    cacheWrite1hTokens?: Measurement;
    cacheReadTokens: Measurement;
    outputTokens: Measurement;
    reasoningTokens: Measurement;
    /** C-USAGE 0.38: smallest single-request prompt length of the event's requests; omitted when unknown. */
    promptTokens?: Measurement;
}
declare const selfReported: {
    readonly level: "self-reported";
    readonly scheme: null;
    readonly ref: null;
    readonly receipt: null;
};
type Context = {
    channel: 'dsh';
} | {
    channel: 'claude' | 'codex' | 'antigravity';
    feature: string;
    success: boolean | null;
    remotePluginId?: string;
    remotePluginName?: string;
};
export type ComputeEvent = Context & {
    deviceId: string;
    hanaRef: string;
    action: 'compute';
    occurredAt: string;
    eventId: string;
    nonce: string;
    compute: UsageCompute;
    evidence: typeof selfReported;
};
export declare const maxComputeTokensPerEvent = 2147483647;
export declare function validUsageCompute(value: unknown): value is UsageCompute;
/** C-USAGE caps sum only billable buckets. Ignore overlap with reasoning/TTL detail. */
export declare function computeTokensForCap(data: UsageCompute): number;
export declare function computeEventForTurn(use: Context & {
    deviceId: string;
    hanaRef: string;
    eventId: string;
    nonce: string;
}, turnKey: string, occurredAt: string, usage: ComputeUsage): ComputeEvent;
/** C-USAGE v2 compute signing order, pinned by the provider's conformance vector. */
export declare function computeSigningJSON(event: ComputeEvent): string;
export {};
