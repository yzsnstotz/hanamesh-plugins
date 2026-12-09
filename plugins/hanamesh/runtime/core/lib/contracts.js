export const INITIAL_CORE_SNAPSHOT = Object.freeze({
    schemaVersion: 1,
    revision: 0,
    device: null,
    registration: Object.freeze({ status: 'unregistered', principalId: null, registeredAt: null, lastError: null, attempts: 0 }),
    // Usage recording is on by default (owner 2026-12-08); changedAt null = never chosen, so the first-run notice shows.
    consent: Object.freeze({ state: 'granted', changedAt: null }),
    serverObservation: Object.freeze({ reachable: null, checkedAt: null }),
    serverOriginOverride: null,
});
