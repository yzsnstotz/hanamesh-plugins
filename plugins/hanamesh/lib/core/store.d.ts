import type { Declaration, Filter, GlobalPort, QueryResult } from './types.js';
import { UsageError } from './privacy.js';
/** Single-writer, single-domain projection. Counters are derived, never separately committed. */
export declare class UsageStore {
    private readonly global;
    private readonly maxRecords;
    private readonly queryLimit;
    private tail;
    private closed;
    private readonly records;
    constructor(global: GlobalPort, maxRecords?: number, queryLimit?: number);
    /** Only committed observations count as progress. Session logs are append-only. */
    resumeOffsets(): Map<string, number>;
    get remaining(): number;
    put(value: Declaration): Promise<'inserted' | 'duplicate'>;
    /** Merge again at the writer edge: a live observation may have won while recovery read the source. */
    putBatch(values: readonly Declaration[]): Promise<('inserted' | 'duplicate' | UsageError)[]>;
    query(filter?: Filter): QueryResult;
    export(filter?: Filter): QueryResult;
    drain(): Promise<void>;
    close(): Promise<void>;
}
