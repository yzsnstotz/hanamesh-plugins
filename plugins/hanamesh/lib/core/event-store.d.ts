import { type UsageEvent, type UploadState } from './events.js';
export interface WithdrawalState {
    requestedAt: string;
    deviceId: string;
    state: 'pending' | 'sent' | 'offline' | 'unconfirmed';
    attempts: number;
    deletedEvents: number | null;
    lastError: string | null;
}
export interface InventoryItem {
    sourceKey?: string;
    hanaRef: string;
    version: string;
    entryId: string;
    disabled: boolean;
}
export interface EventSnapshot {
    schemaVersion: 1;
    events: UsageEvent[];
    withdrawal: WithdrawalState | null;
    inventory: {
        last: {
            scannedAt: string;
            items: InventoryItem[];
        } | null;
        installIds?: string[];
    };
}
export interface EventGlobalPort {
    get(): EventSnapshot;
    set(value: EventSnapshot): Promise<void>;
}
/** Local storage admission DTO; public declarations stay independent of dev-only contracts. */
/** C-USAGE per-item host rejection, stored as `USAGE_EVENT_HOST_REJECTED[:REASON]`. */
export interface IngestBatchResult {
    accepted: number;
    duplicates: number;
    rejected: readonly {
        eventId: string;
        code: string;
        reason?: {
            code?: string;
            need?: string;
        };
    }[];
    durability: 'committed' | 'pending-host-commit';
}
export declare function validateEventSnapshot(value: unknown): asserts value is EventSnapshot;
/** Retire only old, wire-incompatible pending facts before mounting a sender. Keep identity/signature/history intact. */
export declare function retireLegacyPendingNonces(snapshot: EventSnapshot): EventSnapshot;
export declare class EventStore {
    private readonly global;
    private readonly maxEvents;
    private readonly now;
    private readonly eventRetentionDays;
    private readonly queryLimit;
    private snapshot;
    private tail;
    constructor(global: EventGlobalPort, maxEvents?: number, now?: () => number, eventRetentionDays?: number, queryLimit?: number);
    private commit;
    put(input: UsageEvent): Promise<'inserted' | 'duplicate'>;
    /** The use references and all shares of one DSH turn commit together. */
    putBatch(inputs: readonly UsageEvent[]): Promise<number>;
    /** Resolve and sign in one durable update. Replays cannot retarget signed bytes. */
    resolveCards(device: string, table: ReadonlyMap<string, string | null>, sign: (event: UsageEvent) => UsageEvent): Promise<void>;
    signPending(signer: (event: UsageEvent) => UsageEvent): Promise<number>;
    /** `dropPendingLoader`: never-sent loader install/uninstall events for these package names are removed in the same
     *  commit (an inventory source migration retracting records that were never valid user installs). */
    updateInventory(scannedAt: string, items: InventoryItem[], inputs: UsageEvent[], dropPendingLoader?: readonly string[], bundled?: ReadonlyMap<string, string>): Promise<{
        inserted: string[];
        duplicates: number;
        dropped: number;
    }>;
    /** Retire records outside the current server backfill window without touching their signed payload. */
    expirePending(deviceId: string, backfillWindowDays: number, at: number): Promise<void>;
    applyUpload(eventIds: string[], result: IngestBatchResult, sentAt: string): Promise<void>;
    rejectBeforeUpload(rejected: readonly {
        eventId: string;
        code: string;
    }[], checkedAt: string): Promise<void>;
    /** Conservative send intent uses the existing local diagnostic slot only.
     * Neither the signed event nor its attempt count changes at admission. */
    markUploadIntent(eventIds: string[], pending?: boolean): Promise<void>;
    markAttempts(eventIds: string[], code?: string | null, clearCode?: boolean): Promise<void>;
    discardRetiredDevices(retired: (deviceId: string) => boolean): Promise<void>;
    withdrawLocal(requestedAt: string, deviceId: string): Promise<void>;
    markWithdrawal(input: {
        state: 'pending' | 'sent' | 'offline' | 'unconfirmed';
        deletedEvents: number | null;
        lastError: string | null;
    }): Promise<void>;
    clearWithdrawal(): Promise<void>;
    query(filter?: {
        state?: UploadState;
        limit?: number;
        after?: string;
    }): {
        total: number;
        events: UsageEvent[];
    };
    getSnapshot(): EventSnapshot;
    drain(): Promise<void>;
}
