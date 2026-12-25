/** The key of a repository and folder, or undefined for npm, local and unrecognised sources. */
export declare const repositoryKey: (key: string | undefined, name: string) => string | undefined;
/** Two recognised sources that differ are two plugins; an unrecognised one proves nothing. */
export declare const differentSource: (left: string | undefined, right: string | undefined) => boolean;
/** Only hosts without a source field use legacy name-only attribution. */
export declare function sourceKey(source: unknown): string | undefined;
/** Source of one bundle in the host's own list. A host that gives no bundle a
 * source predates the field and keeps the name-only rule; otherwise a missing or
 * ambiguous source matches nothing. */
export declare function bundleSourceKey(bundles: readonly {
    name?: unknown;
    installed?: unknown;
    source?: unknown;
}[], name: string): string | undefined;
export declare function cardTable(raw: unknown): Map<string, string | null>;
/** One public snapshot per server. No device headers or local lookup parameters. */
export declare function createCardCache(request: typeof fetch): {
    /** The table already on hand, without a request. */
    current: (origin: string, now: number) => Map<string, string | null> | null;
    load(origin: string, now: number, signal?: AbortSignal): Promise<Map<string, string | null> | null>;
};
