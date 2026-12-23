// 858 h.gbe, bootstrap.bpx (module 222)
import type { SocketStats } from '../../hal/network/ClientSocket';

export const Js5WorkerMessageType = {
    LOG: 1,
    INIT: 2,
    STATS: 3,
    GC: 4,
    LOG_CONSTRUCTION_COUNTS: 5,
    CONNECTION_FAILURES: 6,
    SET_ENDPOINTS: 7,
    MASTER_INDEX: 10,
    ARCHIVE_INDEX: 20,
    GROUP_FETCH: 30,
    HTTP_MASTER_INDEX: 40
} as const;

type MasterIndex = typeof Js5WorkerMessageType.MASTER_INDEX | typeof Js5WorkerMessageType.HTTP_MASTER_INDEX;

// Both the dedicated worker and LocalJs5Worker exchange the same 858 records.
// Keep the original field names on the wire.
export interface Js5WorkerInit {
    messageType: typeof Js5WorkerMessageType.INIT;
    member2754: string; // WebSocket URL
    member2721?: string; // HTTP base URL
    member2722: { id: number };
    member2755: ArrayBuffer; // handshake
    member2756: number; // number of archive sizes in the handshake response
}

export interface Js5GroupRequest {
    messageType: typeof Js5WorkerMessageType.GROUP_FETCH;
    archiveId: number;
    groupId: number;
    member2758: number; // file count
    encodeType: number;
    member2760: boolean; // use HTTP
    isUrgent: boolean;
    priority?: number;
    member2761: number; // checksum
    member2762: number; // version
    expectedDigest?: Uint8Array;
}

export type Js5WorkerRequest =
    | Js5WorkerInit
    | Js5GroupRequest
    | { messageType: typeof Js5WorkerMessageType.SET_ENDPOINTS; member2754?: string; member2721?: string }
    | { messageType: typeof Js5WorkerMessageType.GC | typeof Js5WorkerMessageType.LOG_CONSTRUCTION_COUNTS | MasterIndex }
    | { messageType: typeof Js5WorkerMessageType.ARCHIVE_INDEX; archiveId: number; member2757: number; expectedDigest?: Uint8Array };

export type Js5WorkerResponse =
    | { messageType: typeof Js5WorkerMessageType.LOG; logMessage: string }
    | { messageType: typeof Js5WorkerMessageType.CONNECTION_FAILURES; member2771: number }
    | { messageType: MasterIndex; member2763: ArrayBuffer | null }
    | { messageType: typeof Js5WorkerMessageType.ARCHIVE_INDEX; archiveId: number; member2764?: number; member2765: ArrayBuffer | null }
    | {
          messageType: typeof Js5WorkerMessageType.GROUP_FETCH;
          archiveId: number;
          groupId: number;
          member2764?: number;
          isUrgent: boolean;
          member2766: [ArrayBuffer] | null;
      }
    | {
          messageType: typeof Js5WorkerMessageType.STATS;
          available?: number; // The legacy overlay checks the top-level field.
          member2770: SocketStats;
          member2385: number; // service calls per second
          getGroupTime: number;
          serviceTime: number;
          activity: number;
      };
