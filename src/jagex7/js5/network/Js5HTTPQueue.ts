// 858 h.gcm, bootstrap.bze (module 217)
import { Packet } from '../../bytepacking/Packet';
import type { Js5GroupCallback, Js5GroupOptions } from './Js5NetQueueRequest';

const MAX_REQUESTS = 10;
const RETRY_DELAY = 10_000;
const TICK_INTERVAL = 100;

interface HttpRequest {
    archiveId: number;
    groupId: number;
    callback: Js5GroupCallback;
    isUrgent: boolean;
    options?: Js5GroupOptions;
    remaining: number;
}

export class Js5HTTPQueue {
    private baseUrl: string;

    private readonly modeGame: { id: number };
    private readonly active: HttpRequest[] = [];
    private readonly pending: HttpRequest[] = [];

    private requestCount = 0;

    constructor(config: { url: string; modeGame: { id: number } }) {
        this.baseUrl = config.url;
        this.modeGame = config.modeGame;
        setInterval(() => this.expireRequests(), TICK_INTERVAL);
    }

    setBaseUrl(url: string): void {
        this.baseUrl = url;
    }

    // Failed requests stay in the duplicate filter until the retry delay expires.
    expireRequests(): void {
        for (let i = 0; i < this.pending.length; i++) {
            const request = this.pending[i];
            request.remaining -= TICK_INTERVAL;
            if (request.remaining <= 0) {
                this.pending.splice(i--, 1);
                this.requestCount--;
            }
        }
    }

    requestGroup(
        archiveId: number,
        groupId: number,
        _footerLength: number,
        isUrgent: boolean,
        callback: Js5GroupCallback,
        options?: Js5GroupOptions,
        crc?: number,
        version?: number
    ): boolean | undefined {
        if (this.requestCount >= MAX_REQUESTS) {
            return false;
        }
        if (this.pending.some((request) => request.archiveId === archiveId && request.groupId === groupId)) {
            return;
        }

        const xhr = new XMLHttpRequest();
        const request: HttpRequest = { archiveId, groupId, callback, options, isUrgent, remaining: RETRY_DELAY };
        this.active.push(request);
        this.pending.push(request);
        xhr.onreadystatechange = () => {
            if (xhr.readyState !== 4) {
                return;
            }
            const buffer: ArrayBuffer | null = xhr.status === 200 ? xhr.response : null;
            const data = buffer == null ? null : new Packet(undefined, buffer);
            request.callback(archiveId, groupId, data, isUrgent, options);
            if (data !== null) {
                const index = this.pending.indexOf(request);
                if (index !== -1) {
                    this.pending.splice(index, 1);
                }
            }
            const index = this.active.indexOf(request);
            if (index === -1) {
                throw new Error('1161 ');
            }
            this.active.splice(index, 1);
            this.requestCount--;
        };
        const query = crc !== undefined && version !== undefined ? '&c=' + crc + '&v=' + version : '&cb=' + Date.now();
        xhr.open('GET', this.baseUrl + '/ms?m=' + this.modeGame.id + '&a=' + archiveId + '&g=' + groupId + query, true);
        xhr.overrideMimeType('text/plain;charset=x-user-defined');
        xhr.responseType = 'arraybuffer';
        xhr.send(null);
        this.requestCount++;
        return true;
    }
}
