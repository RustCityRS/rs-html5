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

type Message = typeof Js5WorkerMessageType;
type MasterIndex = Message['MASTER_INDEX'] | Message['HTTP_MASTER_INDEX'];

// Both the dedicated worker and LocalJs5Worker exchange the same 858 records.
// Keep the original field names on the wire.
export interface Js5WorkerInit {
    messageType: Message['INIT'];
    member2754: string; // WebSocket URL
    member2721?: string; // HTTP base URL
    member2722: { id: number };
    member2755: ArrayBuffer; // handshake
    member2756: number; // number of archive sizes in the handshake response
}

export interface Js5GroupRequest {
    messageType: Message['GROUP_FETCH'];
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
    | { messageType: Message['SET_ENDPOINTS']; member2754?: string; member2721?: string }
    | { messageType: Message['GC'] | Message['LOG_CONSTRUCTION_COUNTS'] | MasterIndex }
    | { messageType: Message['ARCHIVE_INDEX']; archiveId: number; member2757: number; expectedDigest?: Uint8Array };

export type Js5WorkerResponse =
    | { messageType: Message['LOG']; logMessage: string }
    | { messageType: Message['CONNECTION_FAILURES']; member2771: number }
    | { messageType: MasterIndex; member2763: ArrayBuffer | null }
    | { messageType: Message['ARCHIVE_INDEX']; archiveId: number; member2764?: number; member2765: ArrayBuffer | null }
    | {
          messageType: Message['GROUP_FETCH'];
          archiveId: number;
          groupId: number;
          member2764?: number;
          isUrgent: boolean;
          member2766: [ArrayBuffer] | null;
      }
    | {
          messageType: Message['STATS'];
          available?: number; // The legacy overlay checks the top-level field.
          member2770: SocketStats;
          member2385: number; // service calls per second
          getGroupTime: number;
          serviceTime: number;
          activity: number;
      };
