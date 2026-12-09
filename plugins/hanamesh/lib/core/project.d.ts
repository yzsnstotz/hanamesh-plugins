import { type ComputeUsage } from './compute.js';
import type { Declaration, EventObservation, SessionObservation } from './types.js';
export declare function eventReference(sessionId: string, turn: number): string;
/** Vocabulary translation only. Unknown/blocked/ceiling outcomes are NOT successes. */
export declare function terminalResult(reason: unknown): Pick<Declaration, 'result' | 'terminalReason' | 'error'>;
/** Uses the same route and ownership window as the persisted DSH summary. */
export declare function computeForTerminal(session: SessionObservation, end: EventObservation, record: Declaration): ComputeUsage | null;
export declare function projectTerminal(session: SessionObservation, end: EventObservation): Declaration;
