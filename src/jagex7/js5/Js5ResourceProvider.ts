// 858 bootstrap.bxg (module 353)
import { Packet } from '../bytepacking/Packet';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { Priority } from '../constants/Priority';
import { DebugMonitor } from '../core/debug/DebugMonitor';
import { PriorityList, type PriorityNode } from '../datastructure/PriorityList';
import { GameShell } from '../framework/baseapp/GameShell';
import { FileSystemFileAPI } from '../hal/file/FileSystemFileAPI';
import { IndexedDBFileAPI } from '../hal/file/IndexedDBFileAPI';
import { WebSQLFileAPI } from '../hal/file/WebSQLFileAPI';
import { WebGLSupportQuery } from '../hal/render/WebGLSupportQuery';
import type { Js5ArchiveSet } from './Js5ArchiveSet';
import type { Js5ArchiveSettings } from './Js5ArchiveSettings';
import { Js5CacheStatus } from './caching/Js5CacheStatus';
import { Js5DiskCache } from './caching/Js5DiskCache';
import { Js5MemoryCache } from './caching/Js5MemoryCache';
import { Js5Index } from './index/Js5Index';
import { Js5MasterIndex, type Js5PublicKey } from './index/Js5MasterIndex';
import { Js5WorkerFactory } from './worker/Js5WorkerFactory';
import {
    Js5WorkerMessageType as Message,
    type Js5GroupRequest,
    type Js5WorkerRequest,
    type Js5WorkerResponse
} from './worker/Js5WorkerMessageType';

type Archive = Js5ArchiveSettings;
type ArchiveSet = Js5ArchiveSet;
type DiskCache = Js5DiskCache;
type DiskRecord = { data: ArrayBuffer; crc: number; version: number };
type IndexState = 'idle' | 'disk' | 'network' | 'ready';

interface GroupRequest extends Js5GroupRequest, PriorityNode {
    member3974: boolean; // sent to worker
    member3975?: number; // HTTP file id
}

const MAX_DISK_REQUESTS = 9999;
const MAX_SERVER_REQUESTS = 100;
const MAX_INDEX_ERRORS = 10;
const MEMORY_CACHE_SIZE = 64 * 1024 * 1024;
const CACHE_ENTRIES = 1024;
const INDEX_GROUP = Js5DiskCache.member3967;

let cacheName: string;
let language: { code: string };
let archives: ArchiveSet;
let worker: Worker;
let workerError: unknown;
let connectionFailures = 0;
let status = 'Disconnected';
let masterIndex: Js5MasterIndex | null = null;
let masterIndexKey: Js5PublicKey | null;
let masterPending = false;
let httpEnabled = false;
let httpIndex: Js5MasterIndex | null = null;
let httpPending = false;
let indexErrors = 0;
let indices: (Js5Index | null)[];
let indexStates: IndexState[];

let diskCache: DiskCache | undefined;
let memoryCache: Js5MemoryCache;
let packedCache: Js5MemoryCache;
let diskRequests: Record<number, number>[];
let serverRequests: Record<number, GroupRequest>[];
const diskCounts: number[] = [];
// MAX_SERVER_REQUESTS limits dispatch. Pending requests remain eligible for reprioritization.
const serverQueue = new PriorityList<GroupRequest>();
let inFlight = 0;
let lowestPriority = 0;
for (const priority of Object.values(Priority)) {
    diskCounts[priority] = 0;
    lowestPriority = Math.max(lowestPriority, priority);
}

function send(message: Js5WorkerRequest): void {
    worker.postMessage(message);
}

/** Main-thread JS5 coordinator. Files move through memory, disk, then the worker. */
export class Js5ResourceProvider {
    static readonly INDEX_GROUP = INDEX_GROUP;

    static init(
        name: string,
        socketUrl: string,
        httpUrl: string | undefined,
        modeGame: { id: number },
        handshake: ArrayBuffer,
        resourceCount: number,
        archiveSet: ArchiveSet,
        lang: { code: string },
        verificationKey: Js5PublicKey | null
    ): void {
        cacheName = name;
        masterIndexKey = verificationKey;
        archives = archiveSet;

        language = lang;
        worker = Js5WorkerFactory.member3900();
        const legacy = worker as Worker & { webkitPostMessage?: typeof worker.postMessage };
        worker.postMessage = legacy.webkitPostMessage || worker.postMessage;
        worker.onmessage = workerOnMessage;
        worker.onerror = () => {
            throw new Error('1630 ');
        };
        httpEnabled = httpUrl !== undefined;
        send({
            messageType: Message.INIT,
            member2754: socketUrl,
            member2721: httpUrl,
            member2722: modeGame,
            member2755: handshake,
            member2756: resourceCount
        });
    }

    static getConnectionFailures(): number {
        return connectionFailures;
    }

    static getCacheName(): string {
        return cacheName;
    }

    static getMasterIndex(): Js5MasterIndex | null {
        return masterIndex;
    }

    static getStatus(): string {
        if (!diskCache) {
            return status;
        }
        return [status, diskCache.getStatus(), memoryCache.getStatus(), packedCache.getStatus()].join(', ');
    }

    static setEndpoints(socketUrl?: string, httpUrl?: string): void {
        httpEnabled = httpUrl !== undefined;
        send({ messageType: Message.SET_ENDPOINTS, member2754: socketUrl, member2721: httpUrl });
    }

    static refreshDiskCacheIndexes(): void {
        diskCache?.refreshDiskCacheIndexes();
    }

    static indexReady(archive?: Archive): boolean {
        if (masterIndex === null) {
            return false;
        }
        if (archive === undefined) {
            return true;
        }
        const archiveId = archive.getID();
        if (archives.getByID(archiveId) !== archive) {
            throw new Error('1631 ');
        }
        if (indices[archiveId] !== null) {
            return true;
        }

        const state = indexStates[archiveId];
        if ((state === 'idle' || state === 'disk') && !requestGroupFromDisk(archive, INDEX_GROUP, Priority.HIGH)) {
            requestArchiveIndex(archiveId);
        }
        return false;
    }

    static archiveChecksum(archiveId: number): number {
        return masterIndex!.getArchive(archiveId)!.checksum;
    }

    static getIndex(archive: Archive): Js5Index | null {
        return Js5ResourceProvider.indexReady(archive) ? indices[archive.getID()] : null;
    }

    /** A missing group or file yields undefined. Pending requests yield false. */
    static fileReady(archive: Archive, groupId: number, fileId: number, priority?: number, urgent?: boolean): boolean | undefined {
        if (!Js5ResourceProvider.indexReady(archive)) {
            return false;
        }
        const archiveId = archive.getID();
        const index = indices[archiveId]!;
        if (!index.doesGroupExist(groupId) || !index.doesFileExist(groupId, fileId)) {
            return undefined;
        }
        if (cacheFor(archive).member3236(archiveId, groupId, fileId, index)) {
            return true;
        }
        if (!requestGroupFromDisk(archive, groupId, priority)) {
            requestGroupFromServer(archive, groupId, fileId, priority, urgent);
        }
        return false;
    }

    static groupReady(archive: Archive, groupId: number, priority?: number, urgent?: boolean): boolean | undefined {
        return Js5ResourceProvider.fileReady(archive, groupId, 0, priority, urgent);
    }

    static prefetchGroup(archive: Archive, groupId: number): true | null | undefined {
        if (!Js5ResourceProvider.indexReady(archive)) {
            return null;
        }
        const index = indices[archive.getID()]!;
        if (!index.doesGroupExist(groupId)) {
            return undefined;
        }
        if (!Js5ResourceProvider.isDiskCacheReady()) {
            return null;
        }

        const state = diskCache!.member3965(archive, groupId, index);
        if (state === Js5CacheStatus.member3961) {
            return null;
        }
        if (state === Js5CacheStatus.member3959) {
            return true;
        }
        if (!requestGroupFromDisk(archive, groupId, Priority.LOW)) {
            requestGroupFromServer(archive, groupId, 0, Priority.LOW, false);
        }
        return null;
    }

    static getFile(
        archive: Archive,
        groupId: number,
        fileId: number,
        fetchPriority: number,
        priority?: number,
        urgent?: boolean
    ): Packet | null | undefined {
        if (!Js5ResourceProvider.indexReady(archive)) {
            return null;
        }
        const archiveId = archive.getID();
        const index = indices[archiveId]!;
        if (!index.doesGroupExist(groupId) || !index.doesFileExist(groupId, fileId)) {
            return undefined;
        }
        const data = cacheFor(archive).getFile(archiveId, groupId, fileId, index);
        if (data !== undefined) {
            if (fetchPriority === Js5FetchPriority.SHARED) {
                return data;
            }
            if (fetchPriority === Js5FetchPriority.COPY_FOR_WORKER || fetchPriority === Js5FetchPriority.COPY) {
                return new Packet(undefined, data.getData().slice(0));
            }
            throw new Error('1633 ');
        }
        if (!requestGroupFromDisk(archive, groupId, priority)) {
            requestGroupFromServer(archive, groupId, fileId, priority, urgent);
        }
        return null;
    }

    static service(): void {
        if (workerError !== undefined) {
            throw workerError;
        }
        if (masterIndex === null && !masterPending) {
            masterPending = true;
            send({ messageType: Message.MASTER_INDEX });
        }
        if (httpEnabled && masterIndex !== null && httpIndex === null && !httpPending) {
            httpPending = true;
            send({ messageType: Message.HTTP_MASTER_INDEX });
        }
        if (diskCache) {
            diskCache.service();
            memoryCache.service();
        }
        while (serverQueue.getLength() > 0) {
            const request = serverQueue.getFirst();
            if (request === null) {
                break;
            }
            request.unlink!();
            if (inFlight < MAX_SERVER_REQUESTS) {
                // Linked-list references and methods cannot cross the worker boundary.
                delete request.next;
                delete request.prev;
                delete request.unlink;
                request.member3974 = true;
                inFlight++;
                send(request);
            } else {
                delete serverRequests[request.archiveId][request.groupId];
            }
        }
    }

    static resetMasterIndex(): void {
        masterIndex = null;
        masterPending = false;
    }

    static resetHttpMasterIndex(): void {
        httpIndex = null;
        httpPending = false;
    }

    static clearCaches(): void {
        memoryCache.member3237();
        packedCache.member3237();
        diskCache!.member3237();
    }

    static isDiskCacheReady(): boolean {
        return diskCache === undefined ? false : diskCache.ready();
    }

    static member3980(): void {
        send({ messageType: Message.GC });
    }

    static member3981(): void {
        send({ messageType: Message.LOG_CONSTRUCTION_COUNTS });
    }

    static member9(): void {
        diskCache!.member9();
    }

    static resetPool(): void {
        diskCache?.resetPool();
    }
}

function workerOnMessage({ data }: MessageEvent<Js5WorkerResponse>): void {
    try {
        const { messageType } = data;
        if (messageType === Message.GROUP_FETCH) {
            const { archiveId, groupId, member2764: checksum, member2766: buffers } = data;
            inFlight--;
            delete serverRequests[archiveId][groupId];
            // The archive may have changed while the worker fetched the group.
            // Drop stale responses so the next lookup can request the current data.
            const index = indices[archiveId];
            if (!index || buffers === null || checksum === undefined || checksum !== index.getCRC(groupId)) {
                return;
            }

            const archive = archives.getByID(archiveId);
            const version = index.getVersion(groupId);
            if (data.isUrgent) {
                cacheFor(archive).member3228(archiveId, groupId, version, checksum, buffers[0]);
            }
            diskCache!.member3228(archive, groupId, buffers[0], checksum, version);
        } else if (messageType === Message.STATS) {
            const connected = data.available !== -1;
            status = connected ? Math.floor(data.member2770.totalBytesRead / 1024) + 'KB Read' : 'Disconnected';
            const loops = DebugMonitor.document.getElementById('js5lps');
            const active = DebugMonitor.document.getElementById('js5active');
            const activity = DebugMonitor.document.getElementById('js5activity');
            if (loops && active && activity) {
                loops.textContent = String(data.member2385);
                active.textContent = data.activity + '%';
                activity.textContent = connected ? status + ' ' + diskCounts[Priority.HIGH] + ',' + diskCounts[Priority.LOW] : status;
            }
        } else if (messageType === Message.LOG) {
            console.log(data.logMessage);
        } else if (messageType === Message.ARCHIVE_INDEX) {
            const { archiveId, member2765: bytes } = data;
            if (bytes === null) {
                indexStates[archiveId] = 'idle';
                return;
            }
            const entry = masterIndex!.getArchive(archiveId)!;
            if (data.member2764 !== entry.checksum) {
                throw new Error('1627 ' + archiveId);
            }
            indices[archiveId] = decodeIndex(archiveId, bytes);
            diskCache!.member3228(archives.getByID(archiveId), INDEX_GROUP, bytes, entry.checksum, entry.version);
            indexStates[archiveId] = 'ready';
        } else if (messageType === Message.MASTER_INDEX || messageType === Message.HTTP_MASTER_INDEX) {
            readMasterIndex(data.member2763, messageType === Message.HTTP_MASTER_INDEX);
        } else if (messageType === Message.CONNECTION_FAILURES) {
            connectionFailures = data.member2771;
        } else {
            throw new Error('1628 ' + messageType);
        }
    } catch (error) {
        // Surface asynchronous failures on the next main-thread service tick.
        workerError = error;
    }
}

function decodeIndex(archiveId: number, data: ArrayBuffer): Js5Index {
    const entry = masterIndex!.getArchive(archiveId)!;
    return new Js5Index({
        checksum: entry.checksum,
        digest: entry.digest,
        version: entry.version,
        packet: new Packet(undefined, data)
    });
}

function readMasterIndex(data: ArrayBuffer | null, http: boolean): void {
    if (data === null) {
        if (http) {
            httpPending = false;
        } else {
            masterPending = false;
        }
        return;
    }

    // Both transports must verify before any archive state can change.
    const key = masterIndexKey === null ? { exponent: null, modulus: null } : masterIndexKey;
    const index = new Js5MasterIndex({ ...key, packet: new Packet(undefined, data) });
    try {
        if (http) {
            httpIndex = index;
            validateHttpArchives(index);
        } else {
            masterIndex = index;
            updateArchives(index);
        }
    } catch (error) {
        if (++indexErrors === MAX_INDEX_ERRORS) {
            throw error;
        }
        if (http) {
            Js5ResourceProvider.resetHttpMasterIndex();
        } else {
            Js5ResourceProvider.resetMasterIndex();
        }
    }
}

function validateHttpArchives(index: Js5MasterIndex): void {
    for (let archive = archives.getFirst(); archive !== undefined; archive = archives.getNext()) {
        if (!archive.isHttpEnabled()) {
            continue;
        }
        const id = archive.getID();
        const http = index.getArchive(id);
        const current = masterIndex!.getArchive(id);
        if (http !== undefined && current !== undefined) {
            archive.setHttpReady(current.checksum === http.checksum && current.version === http.version);
        }
    }
}

function updateArchives(index: Js5MasterIndex): void {
    const count = index.getArchiveCount();
    for (let archive = archives.getFirst(); archive !== undefined; archive = archives.getNext()) {
        const entry = index.getArchive(archive.getID());
        if (entry !== undefined) {
            archive.setGroupCount(entry.groupCount);
            archive.setMinDiskSize(entry.diskSize);
        }
    }
    archives.notifyDiskSizeListeners();
    if (diskCache === undefined) {
        indices = new Array(count).fill(null);
        indexStates = new Array(count).fill('idle');
        memoryCache = new Js5MemoryCache({ cacheSize: MEMORY_CACHE_SIZE, member3226: CACHE_ENTRIES });
        packedCache = new Js5MemoryCache({ cacheSize: 0xffffffff, member3226: CACHE_ENTRIES });
        const length = archives.getMaxId() + 1;
        diskRequests = Array.from({ length }, () => ({}));
        serverRequests = Array.from({ length }, () => ({}));
        diskCache = new Js5DiskCache({ member3962: openFileSystem(), member3963: language, member3964: archives });
    } else {
        for (let id = 0; id < count; id++) {
            const current = indices[id];
            if (current === null) {
                continue;
            }
            const entry = index.getArchive(id)!;
            if (current.getIndexVersion() !== entry.version || current.getIndexChecksum() !== entry.checksum) {
                indices[id] = null;
                indexStates[id] = 'idle';
            }
        }
        Js5ResourceProvider.refreshDiskCacheIndexes();
    }
    Js5ResourceProvider.resetHttpMasterIndex();
}

function openFileSystem() {
    if (WebGLSupportQuery.isFileSystemSupported()) {
        return new FileSystemFileAPI(cacheName, GameShell.getSettings().getMaxDiskCacheSizeMB());
    }
    if (WebGLSupportQuery.isIndexedDBSupported()) {
        return new IndexedDBFileAPI(cacheName, 'js5');
    }
    if (WebGLSupportQuery.isWebSQLSupported()) {
        return new WebSQLFileAPI(cacheName, GameShell.getSettings().getMaxDiskCacheSizeMB());
    }
    throw new Error('1629 ');
}

function cacheFor(archive: Archive): Js5MemoryCache {
    return archive.getCacheSize() === undefined ? memoryCache : packedCache;
}

function requestArchiveIndex(archiveId: number): void {
    indexStates[archiveId] = 'network';
    const entry = masterIndex!.getArchive(archiveId)!;
    send({
        messageType: Message.ARCHIVE_INDEX,
        archiveId,
        member2757: entry.checksum,
        expectedDigest: masterIndexKey ? entry.digest.getArray() : undefined
    });
}

function finishDiskRequest(archiveId: number, groupId: number): void {
    diskCounts[diskRequests[archiveId][groupId]]--;
    delete diskRequests[archiveId][groupId];
}

function diskReadCompleted(archive: Archive, groupId: number, records: Record<number, DiskRecord>): void {
    const archiveId = archive.getID();
    if (groupId === INDEX_GROUP && records[INDEX_GROUP] !== undefined) {
        indices[archiveId] = decodeIndex(archiveId, records[INDEX_GROUP].data);
        indexStates[archiveId] = 'ready';
    }
    // One packed file may satisfy several groups from the same archive.
    for (const key in records) {
        const id = parseInt(key);
        if (id === INDEX_GROUP) {
            continue;
        }
        const { data, crc, version } = records[id];
        cacheFor(archive).member3228(archiveId, id, version, crc, data);
    }
    finishDiskRequest(archiveId, groupId);
}

function diskReadFailed(archive: Archive, groupId: number): void {
    const archiveId = archive.getID();
    if (groupId === INDEX_GROUP) {
        requestArchiveIndex(archiveId);
    }
    finishDiskRequest(archiveId, groupId);
}

function requestGroupFromDisk(archive: Archive, groupId: number, priority?: number): boolean | undefined {
    if (!Js5ResourceProvider.isDiskCacheReady()) {
        return true;
    }
    const archiveId = archive.getID();
    const metadata =
        groupId === INDEX_GROUP
            ? {
                  getGroupFileCount: () => 1,
                  getCRC: () => masterIndex!.getArchive(archiveId)!.checksum,
                  getVersion: () => masterIndex!.getArchive(archiveId)!.version
              }
            : indices[archiveId];

    const state = diskCache!.member3965(archive, groupId, metadata);
    if (state === Js5CacheStatus.member3960) {
        return false;
    }
    if (state === Js5CacheStatus.member3961) {
        return true;
    }

    const level = priority ?? Priority.LOW;
    let pending = 0;
    for (let i = 0; i <= level; i++) {
        pending += diskCounts[i];
    }
    if (pending >= MAX_DISK_REQUESTS) {
        return;
    }
    if (diskRequests[archiveId][groupId] !== undefined) {
        return true;
    }
    diskRequests[archiveId][groupId] = level;
    diskCounts[level]++;
    if (groupId === INDEX_GROUP) {
        indexStates[archiveId] = 'disk';
    }
    diskCache!.member3966(archive, groupId, metadata, diskReadCompleted, diskReadFailed);
    return true;
}

function requestGroupFromServer(archive: Archive, groupId: number, fileId: number, priority?: number, urgent = true): void {
    const level = priority ?? Priority.LOW;
    if (inFlight >= MAX_SERVER_REQUESTS) {
        return;
    }
    if (archive.isHttpEnabled() && !archive.isHttpReady()) {
        return;
    }

    const archiveId = archive.getID();
    const previous = serverRequests[archiveId][groupId];
    if (previous !== undefined) {
        if (previous.member3974 || level >= previous.priority!) {
            return;
        }
        previous.unlink!();
    }
    const index = indices[archiveId]!;
    const request: GroupRequest = {
        messageType: Message.GROUP_FETCH,
        archiveId,
        groupId,
        member2758: index.getGroupFileCount(groupId),
        encodeType: archive.getEncodeType(),
        member2760: archive.isHttpEnabled() === true,
        member3975: archive.isHttpEnabled() === true ? fileId : undefined,
        isUrgent: urgent,
        member3974: false,
        member2761: index.getCRC(groupId),
        member2762: index.getVersion(groupId),
        expectedDigest: index.getGroupDigest(groupId)?.getArray()
    };
    serverQueue.add(request, lowestPriority - level);
    serverRequests[archiveId][groupId] = request;
}
