/** Version of the explanation the person confirms before any plugin error is kept or sent. */
export declare const PLUGIN_ERROR_NOTICE = "hm-plugin-errors-v1";
export declare const PLUGIN_ERROR_CODES: readonly ["HOST_TOO_OLD", "NAME_CONFLICT", "NETWORK", "PERMISSION", "SOURCE_MISMATCH", "UNKNOWN"];
export declare const PLUGIN_ERROR_STAGES: readonly ["install", "upgrade", "load", "upload", "bind", "other"];
export declare const PLUGIN_ERROR_DAILY_LIMIT = 50;
export type PluginErrorCode = typeof PLUGIN_ERROR_CODES[number];
export type PluginErrorStage = typeof PLUGIN_ERROR_STAGES[number];
export type PluginErrorOS = 'mac' | 'windows' | 'linux';
export interface PluginErrorFacts {
    hostVersion: string | null;
    pluginVersion: string | null;
    os: PluginErrorOS;
}
export interface PluginErrorRow extends PluginErrorFacts {
    errorCode: PluginErrorCode;
    stage: PluginErrorStage;
    hour: string;
    count: number;
    hanaId?: string;
    /** One-way digest of the install source, kept only until the public card table names the plugin. Never sent. */
    sourceKey?: string;
    /** The count the server has confirmed; the row is sent again only when `count` is larger. */
    sent: number;
}
export interface PluginErrorSnapshot {
    schemaVersion: 1;
    /** The explanation version confirmed on this device; null = nothing is kept or sent. */
    noticeVersion: string | null;
    /** When usage recording had last been switched at that moment; null = never. Another time makes the confirmation void. */
    consentAt: string | null;
    /** A version the server no longer accepts; confirming it again would not help. */
    refusedVersion: string | null;
    /** UTC day and how many different errors were kept that day. */
    day: string | null;
    dayRows: number;
    /** UTC day on which the server said the daily limit was reached. */
    haltedDay: string | null;
    rows: PluginErrorRow[];
}
export interface PluginErrorPort {
    get(): PluginErrorSnapshot;
    set(value: PluginErrorSnapshot): Promise<void>;
}
/** Kept apart from the reports: set only when switching off could not be written there. */
export interface PluginErrorStop {
    schemaVersion: 1;
    stopped: boolean;
}
export interface PluginErrorStopPort {
    get(): PluginErrorStop;
    set(value: PluginErrorStop): Promise<void>;
}
export declare const initialPluginErrorStop: () => PluginErrorStop;
export declare const isPluginErrorStop: (value: unknown) => value is PluginErrorStop;
export declare const initialPluginErrors: () => PluginErrorSnapshot;
/** A private build can carry a person's or computer's name in its suffix; anything but a plain release channel is cut off. */
export declare function cleanVersion(value: unknown): string | null;
export declare function validatePluginErrors(value: unknown): asserts value is PluginErrorSnapshot;
/** Any caller's report reduced to the closed list. Everything else it carries is ignored, never stored. */
export declare function cleanPluginError(input: unknown): {
    errorCode: PluginErrorCode;
    stage: PluginErrorStage;
    hanaId?: string;
    sourceKey?: string;
};
/** The only shape that leaves the device: named fields, one by one. */
export declare function pluginErrorWire(row: PluginErrorRow): {
    hanaId?: string;
    errorCode: "SOURCE_MISMATCH" | "HOST_TOO_OLD" | "NAME_CONFLICT" | "NETWORK" | "PERMISSION" | "UNKNOWN";
    stage: "other" | "load" | "install" | "upload" | "upgrade" | "bind";
    hostVersion: string | null;
    pluginVersion: string | null;
    os: PluginErrorOS;
    hour: string;
    count: number;
};
export declare class PluginErrorStore {
    private readonly port;
    private snapshot;
    private tail;
    constructor(port: PluginErrorPort);
    private change;
    getSnapshot(): PluginErrorSnapshot;
    confirmed(): boolean;
    confirm(name: string, consentAt: string | null): Promise<void>;
    /** Usage recording or error reports were switched off: nothing unsent survives, and a later start needs a new confirmation. */
    clear(): Promise<void>;
    /** The server wants another explanation version: stop, and do not ask about the same one again. */
    refuse(): Promise<void>;
    halt(now: number): Promise<void>;
    halted(now: number): boolean;
    record(input: unknown, facts: PluginErrorFacts, now: number, allowed: () => boolean): Promise<boolean>;
    /** Drop finished and expired rows. A confirmed row stays for its hour, so later repeats continue its running total. */
    prune(now: number, windowDays: number): Promise<void>;
    /** Name the plugin from the public card table; one that is not listed is reported without any plugin. */
    resolve(table: ReadonlyMap<string, string | null>): Promise<void>;
    waiting(): PluginErrorRow[];
    sent(batch: readonly PluginErrorRow[]): Promise<void>;
    drop(batch: readonly PluginErrorRow[]): Promise<void>;
    drain(): Promise<void>;
}
/** True only when the running version is below the lowest version of every alternative: "update DSH" is then right.
 * A range that cannot be read, or one the running version is above, is false. */
export declare function hostTooOld(running: unknown, range: unknown): boolean;
/** What DSH said about packages its version rejects (`incompatible-version`), bounded for the local page. */
export declare function hostRequirement(error: unknown): {
    required: string;
    running: string;
    tooOld: boolean;
} | null;
