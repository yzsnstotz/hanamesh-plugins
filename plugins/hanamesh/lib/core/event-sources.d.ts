import type { EventGlobalPort } from './event-store.js';
/** Install sources live beside the event file, never in it: Usage 0.5.6 refuses an event with a key it does not know
 * and would not start after a downgrade. The event file therefore keeps the 0.5.6 shape, unsigned, for these events. */
interface EventSource {
    sourceKey: string;
    cardId?: string;
    signature?: string;
}
export interface EventSourceSnapshot {
    schemaVersion: 1;
    events: Record<string, EventSource>;
    /** Sources of the plugins in the last scan, under that scan's time; another version's later scan leaves them unused. */
    scans: Record<string, Record<string, string>>;
}
export interface EventSourcePort {
    get(): EventSourceSnapshot;
    set(value: EventSourceSnapshot): Promise<void>;
}
export declare const initialEventSources: () => EventSourceSnapshot;
export declare function validateEventSources(value: unknown): asserts value is EventSourceSnapshot;
/** One event store over the two files. Sources are written first and removed last, so an interrupted write can never
 * leave an event that should be matched by source looking like one that is matched by name. */
export declare function withEventSources(events: EventGlobalPort, sources: EventSourcePort): EventGlobalPort;
export {};
