import { UsageError } from './privacy.js';
export const initialEventSources = () => ({ schemaVersion: 1, events: {}, scans: {} });
const record = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const key = (value) => typeof value === 'string' && /^[a-f0-9]{64}$/.test(value);
export function validateEventSources(value) {
    if (!record(value) || Object.keys(value).sort().join('|') !== 'events|scans|schemaVersion' || value.schemaVersion !== 1 || !record(value.events) || !record(value.scans)
        || Object.values(value.events).some(row => !record(row) || !key(row.sourceKey) || Object.keys(row).some(name => !['sourceKey', 'cardId', 'signature'].includes(name))
            || [row.cardId, row.signature].some(item => item !== undefined && typeof item !== 'string'))
        || Object.values(value.scans).some(scan => !record(scan) || !Object.values(scan).every(key)))
        throw new UsageError('INVALID_EVENT_SOURCES');
}
function split(value) {
    const base = structuredClone(value), sources = initialEventSources();
    for (const event of base.events) {
        const { sourceKey, cardId, signature } = event;
        if (!sourceKey)
            continue;
        // The signature covers the card, not the name in this file; another version must sign its own bytes.
        sources.events[event.eventId] = { sourceKey, ...(cardId ? { cardId } : {}), ...(signature === null ? {} : { signature }) };
        delete event.sourceKey;
        delete event.cardId;
        event.signature = null;
    }
    const last = base.inventory.last, scan = {};
    for (const item of last?.items ?? [])
        if (item.sourceKey) {
            scan[item.entryId] = item.sourceKey;
            delete item.sourceKey;
        }
    if (last && Object.keys(scan).length)
        sources.scans[last.scannedAt] = scan;
    return { base, sources };
}
function join(base, sources) {
    const value = structuredClone(base);
    for (const event of value.events) {
        const source = sources.events[event.eventId];
        // A signature in the event file means another version already signed this event by name; those bytes stay.
        if (source && event.signature === null)
            Object.assign(event, source);
    }
    const last = value.inventory.last, scan = last ? sources.scans[last.scannedAt] : undefined;
    if (last && scan)
        for (const item of last.items)
            if (scan[item.entryId])
                item.sourceKey = scan[item.entryId];
    return value;
}
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
/** One event store over the two files. Sources are written first and removed last, so an interrupted write can never
 * leave an event that should be matched by source looking like one that is matched by name. */
export function withEventSources(events, sources) {
    return {
        get: () => join(events.get(), sources.get()),
        async set(value) {
            const next = split(value), stored = sources.get();
            const both = { ...next.sources, events: { ...stored.events, ...next.sources.events }, scans: { ...stored.scans, ...next.sources.scans } };
            if (!same(both, stored))
                await sources.set(both);
            await events.set(next.base);
            // The events are committed; sources left over from removed events go with the next write if this one fails.
            if (!same(both, next.sources))
                await sources.set(next.sources).catch(() => { });
        },
    };
}
