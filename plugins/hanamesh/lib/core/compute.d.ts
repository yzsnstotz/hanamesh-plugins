export declare const computeTokenFields: readonly ["inputTokens", "cacheWriteTokens", "cacheWrite5mTokens", "cacheWrite1hTokens", "cacheReadTokens", "outputTokens", "reasoningTokens"];
type TokenField = typeof computeTokenFields[number];
export type ComputeTokens = Record<TokenField, number | null>;
export type ComputeUsage = ComputeTokens & {
    provider: string;
    model: string;
    calls: number;
    totalTokens?: number | null;
};
export type ComputeChannel = 'dsh' | 'claude' | 'codex';
export declare function computeRouteId(value: unknown, maxLength: number): value is string;
export declare function tokenCount(value: unknown): number | null;
export declare function computeKey(...identity: (number | string)[]): string;
/** Never add partial counts or merge different model tariffs. */
export declare function sumComputeUsage(calls: readonly ComputeUsage[]): ComputeUsage | null;
/** Integer shares conserve tokens. A stable plugin order decides indivisible remainders. */
export declare function splitComputeUsage(usage: ComputeUsage, hanaRefs: readonly string[]): {
    hanaRef: string;
    compute: {
        inputTokens: number | null;
        cacheWriteTokens: number | null;
        cacheWrite5mTokens: number | null;
        cacheWrite1hTokens: number | null;
        cacheReadTokens: number | null;
        outputTokens: number | null;
        reasoningTokens: number | null;
        provider: string;
        model: string;
        calls: number;
        totalTokens?: number | null;
    };
}[];
/** Reasoning and cache lifetimes are subdivisions of buckets already counted here. */
export declare function computeTokenTotal(usage: ComputeTokens): number | null;
export {};
