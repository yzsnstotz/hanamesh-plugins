/** Package names are shared, so an install from a repository is identified by that repository and folder as well.
 * Everything else, and every record made before that, has the id without a source. */
export declare function eventIdForLoader(deviceId: string, action: 'install' | 'uninstall', hanaRef: string, version: string, sourceKey?: string): string;
export declare function eventIdForSeat(deviceId: string, sourcePlugin: string, idempotencyKey: string): string;
/** Event nonce is identity-scoped, not a request authentication nonce. Same fact,
 * independent buffers: same nonce. Different event id: separate nonce. */
export declare function eventNonceForSeat(eventId: string): string;
