// 858 h.het, bootstrap.bue (module 224)
import { Packet } from '../../bytepacking/Packet';
import { EncodeType } from '../../constants/EncodeType';
import { CRC32 } from '../../core/utils/CRC32';
import { ClientSocket } from '../../hal/network/ClientSocket';
import { PNG } from '../../image/PNG';
import { Js5Compression } from '../Js5Compression';
import { Js5GroupCodec } from '../compression/Js5GroupCodec';
import { whirlpool } from '../index/Whirlpool';
import { Js5HTTPQueue } from '../network/Js5HTTPQueue';
import { Js5NetQueue } from '../network/Js5NetQueue';
import type { Js5GroupOptions } from '../network/Js5NetQueueRequest';
import {
    Js5WorkerMessageType as Message,
    type Js5GroupRequest,
    type Js5WorkerInit,
    type Js5WorkerRequest,
    type Js5WorkerResponse
} from './Js5WorkerMessageType';

const SERVICE_INTERVAL = 5;
const RECONNECT_DELAY = 5000;
const INDEX_ARCHIVE = 255;
const MASTER_GROUP = 255;
const VERSION_BYTES = 2;

type ConnectionState = 'sendHandshake' | 'readStatus' | 'readArchiveSizes' | 'ready';
type PostMessage = (message: Js5WorkerResponse, transfer?: ArrayBuffer[]) => void;
type MasterIndexType = typeof Message.MASTER_INDEX | typeof Message.HTTP_MASTER_INDEX;

let postMessage: PostMessage;
let netQueue: Js5NetQueue;
let httpQueue: Js5HTTPQueue | undefined;
let socket: ClientSocket | undefined;
let socketUrl: string;
let handshake: ArrayBuffer;
let archiveCount: number;
const response = new Packet(1000);
let state: ConnectionState = 'sendHandshake';
let connectionRequested = true;
let connecting = false;
let lastAttempt = 0;
let connectionFailures = 0;

let currentSecond = 0;
let ticksThisSecond = 0;
let ticksLastSecond = 0;
let statsStart = 0;
let serviceTime = 0;

/** Shared entry points for the dedicated worker and the main-thread fallback. */
export class Js5WorkerThread {
    static setPostMessage(send: PostMessage): void {
        postMessage = send;
    }

    static onmessage({ data }: { data: Js5WorkerRequest }): void {
        const { messageType } = data;
        if (messageType === Message.INIT) {
            init(data);
        } else if (messageType === Message.SET_ENDPOINTS) {
            if (data.member2754 !== undefined) {
                socketUrl = data.member2754;
                socket!.close();
            }
            if (data.member2721 !== undefined) {
                httpQueue!.setBaseUrl(data.member2721);
            }
        } else if (messageType === Message.GC) {
            (self as typeof self & { gc(): void }).gc();
        } else if (messageType === Message.LOG_CONSTRUCTION_COUNTS) {
            if (self.requireJS_logConstructionCounts) {
                console.log(self.requireJS_logConstructionCounts());
            }
        } else if (messageType === Message.MASTER_INDEX || messageType === Message.HTTP_MASTER_INDEX) {
            requestMasterIndex(messageType);
        } else if (messageType === Message.ARCHIVE_INDEX) {
            requestArchiveIndex(data.archiveId, data.expectedDigest);
        } else if (messageType === Message.GROUP_FETCH) {
            requestGroup(data);
        } else {
            throw new Error('1062 ' + messageType);
        }
    }

    static service(): void {
        const start = Date.now();
        updateStats(start);
        if (connecting && socket && socket.getStatus() === socket.CLOSED) {
            reportFailures(connectionFailures + 1);
        }
        if (socket && socket.getStatus() === socket.OPEN) {
            serviceSocket(socket);
        } else if (!socket || socket.getStatus() === socket.CLOSED) {
            reconnect();
        }
        ticksThisSecond++;
        serviceTime += Date.now() - start;
    }
}

function init(message: Js5WorkerInit): void {
    socketUrl = message.member2754;
    handshake = message.member2755;
    archiveCount = message.member2756;
    netQueue = new Js5NetQueue();
    if (message.member2721 !== undefined) {
        httpQueue = new Js5HTTPQueue({ url: message.member2721, modeGame: message.member2722 });
    }
    statsStart = Date.now();
    currentSecond = Math.floor(statsStart / 1000);
    setInterval(Js5WorkerThread.service, SERVICE_INTERVAL);
}

function reconnect(): void {
    if (connectionRequested && lastAttempt < Date.now() - RECONNECT_DELAY) {
        socket = new ClientSocket({
            url: socketUrl,
            protocol: 'jagex',
            inBufferSize: 4_000_000,
            outBufferSize: 10_000
        });
        lastAttempt = Date.now();
        connectionRequested = false;
        state = 'sendHandshake';
        connecting = true;
    } else if (socket) {
        netQueue.clearSocket();
        socket = undefined;
        state = 'sendHandshake';
    }
}

function serviceSocket(stream: ClientSocket): void {
    if (state === 'sendHandshake') {
        stream.write(handshake);
        stream.flush();
        state = 'readStatus';
    } else if (state === 'readStatus') {
        response.setPos(0);
        if (stream.read(response, 1) === 1) {
            response.setPos(0);
            if (response.g1() === 0) {
                state = 'readArchiveSizes';
            }
        }
    } else if (state === 'readArchiveSizes') {
        const length = archiveCount * 4;
        if (stream.available() < length) {
            return;
        }
        // The HTML5 client consumes the whole table before sending requests.
        if (length > 0) {
            response.setPos(0);
            stream.read(response, length);
            response.setPos(0);
            for (let i = 0; i < archiveCount; i++) {
                response.g4();
            }
        }
        netQueue.setSocket(stream, false);
        state = 'ready';
        connectionRequested = false;
        connecting = false;
        reportFailures(0);
    } else if (state === 'ready') {
        if (!netQueue.service()) {
            connectionRequested = true;
        }
    }
}

function reportFailures(count: number): void {
    connectionFailures = count;
    postMessage({ messageType: Message.CONNECTION_FAILURES, member2771: count });
}

function updateStats(now: number): void {
    const second = Math.floor(now / 1000);
    if (currentSecond !== second) {
        ticksLastSecond = ticksThisSecond;
        ticksThisSecond = 0;
        currentSecond = second;
        if (Math.floor(statsStart / 1000) < second - 10) {
            statsStart = now;
            serviceTime = 0;
        }
    }
    if (socket && ticksThisSecond % 10 === 0) {
        postMessage({
            messageType: Message.STATS,
            member2770: socket.getStats(),
            member2385: ticksLastSecond,
            getGroupTime: 0,
            serviceTime,
            activity: Math.floor((serviceTime / (Date.now() - statsStart)) * 100)
        });
    }
}

// The caller retries rejected requests. A miss while disconnected also signals
// the service loop to open the JS5 stream on its next allowed attempt.
function ready(): boolean {
    if (state === 'ready') {
        return true;
    }
    connectionRequested = true;
    return false;
}

function requestMasterIndex(messageType: MasterIndexType): void {
    function complete(_archive: number, _group: number, data: Packet | null): void {
        if (data === null) {
            postMessage({ messageType, member2763: null });
            return;
        }
        const buffer = data.getData();
        postMessage({ messageType, member2763: buffer }, [buffer]);
    }

    const accepted =
        messageType === Message.HTTP_MASTER_INDEX
            ? httpQueue!.requestGroup(INDEX_ARCHIVE, MASTER_GROUP, 0, true, complete)
            : ready() && netQueue.requestGroup(INDEX_ARCHIVE, MASTER_GROUP, 0, true, complete);
    if (!accepted) {
        complete(INDEX_ARCHIVE, MASTER_GROUP, null);
    }
}

function matchesDigest(data: Packet, length: number, expected?: Uint8Array): boolean {
    if (!expected) {
        return true;
    }
    const digest = whirlpool(data.getArray().subarray(0, length));
    return expected.length === digest.length && digest.every((byte, i) => byte === expected[i]);
}

function requestArchiveIndex(archiveId: number, expectedDigest?: Uint8Array): void {
    const messageType = Message.ARCHIVE_INDEX;
    function complete(_archive: number, id: number, data: Packet | null): void {
        if (data === null || !matchesDigest(data, data.getSize(), expectedDigest)) {
            postMessage({ messageType, archiveId: id, member2765: null });
            return;
        }
        const crc = CRC32.crc32(data, 0, data.getSize());
        const buffer = Js5Compression.decompress(data).getData();
        postMessage({ messageType, archiveId: id, member2764: crc, member2765: buffer }, [buffer]);
    }
    if (!ready() || !netQueue.requestGroup(INDEX_ARCHIVE, archiveId, 0, true, complete)) {
        complete(INDEX_ARCHIVE, archiveId, null);
    }
}

function requestGroup(request: Js5GroupRequest): void {
    const { archiveId, groupId, isUrgent, priority, member2761: crc, member2762: version } = request;
    const options: Js5GroupOptions = {
        fileCount: request.member2758,
        encodeType: request.encodeType,
        useHttp: request.member2760,
        expectedDigest: request.expectedDigest
    };
    const accepted =
        ready() &&
        (options.useHttp
            ? httpQueue!.requestGroup(archiveId, groupId, VERSION_BYTES, true, groupFetchCompleted, options, crc, version)
            : netQueue.requestGroup(archiveId, groupId, VERSION_BYTES, isUrgent, groupFetchCompleted, options, priority));
    if (!accepted) {
        groupFetchCompleted(archiveId, groupId, null, isUrgent, options);
    }
}

function groupFetchCompleted(archiveId: number, groupId: number, data: Packet | null, isUrgent: boolean, options?: Js5GroupOptions): void {
    const messageType = Message.GROUP_FETCH;
    if (data === null) {
        postMessage({ messageType, archiveId, groupId, isUrgent, member2766: null });
        return;
    }
    if (data.getSize() <= VERSION_BYTES) {
        throw new Error('1063 ');
    }

    // JS5 reserves two bytes for the local version trailer. HTTP delivers only
    // the compressed container. Neither checksum covers the version.
    const length = options!.useHttp === true ? data.getSize() : data.getSize() - VERSION_BYTES;
    if (!matchesDigest(data, length, options!.expectedDigest)) {
        postMessage({ messageType, archiveId, groupId, isUrgent, member2766: null });
        return;
    }
    const crc = CRC32.crc32(data, 0, length);
    const decoded = Js5Compression.decompress(data);
    const transfer: [ArrayBuffer] = [unpackGroup(decoded, options!)];
    postMessage({ messageType, archiveId, groupId, member2764: crc, isUrgent, member2766: transfer }, transfer);
}

function unpackGroup(data: Packet, { fileCount, encodeType }: Js5GroupOptions): ArrayBuffer {
    if (fileCount > 1) {
        const files = Js5GroupCodec.member2620(data, 0, data.getSize(), fileCount);
        if (encodeType === EncodeType.PNG_MIPPED) {
            throw new Error('1064 ');
        }
        return files;
    }
    if (encodeType !== EncodeType.PNG_MIPPED) {
        return data.getData();
    }

    const source = new Packet(undefined, data.getData());
    const levels = source.g1();
    let buffer!: ArrayBuffer;
    let output!: Uint8Array;
    let offset = 0;
    for (let level = 0; level < levels; level++) {
        const length = source.g4();
        const png = new ArrayBuffer(length);
        source.gArrayBuffer(png, 0, length);
        const pixels: Uint8Array = new PNG({ data: png, member2728: true }).getPixels();
        if (level === 0) {
            buffer = new ArrayBuffer(pixels.length * levels);
            output = new Uint8Array(buffer);
        }
        output.set(pixels, offset);
        offset += pixels.length;
    }
    return buffer;
}
