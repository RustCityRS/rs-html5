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

export function Js5HTTPQueue(config: { url: string; modeGame: { id: number } }) {
    if (config.url === undefined || config.modeGame === undefined) throw new Error('1160 ');
    let baseUrl = config.url;
    const modeGame = config.modeGame;
    const active: HttpRequest[] = [];
    const pending: HttpRequest[] = [];
    let requestCount = 0;

    function setBaseUrl(url: string): void {
        baseUrl = url;
    }

    // Failed requests stay in the duplicate filter until the retry delay expires.
    function expireRequests(): void {
        for (let i = 0; i < pending.length; i++) {
            const request = pending[i];
            request.remaining -= TICK_INTERVAL;
            if (request.remaining <= 0) {
                pending.splice(i--, 1);
                requestCount--;
            }
        }
    }

    function requestGroup(
        archiveId: number,
        groupId: number,
        _footerLength: number,
        isUrgent: boolean,
        callback: Js5GroupCallback,
        options?: Js5GroupOptions,
        crc?: number,
        version?: number
    ): boolean | undefined {
        if (requestCount >= MAX_REQUESTS) return false;
        if (pending.some((request) => request.archiveId === archiveId && request.groupId === groupId)) return;

        const xhr = new XMLHttpRequest();
        const request: HttpRequest = { archiveId, groupId, callback, options, isUrgent, remaining: RETRY_DELAY };
        active.push(request);
        pending.push(request);
        xhr.onreadystatechange = () => {
            if (xhr.readyState !== 4) return;
            const buffer: ArrayBuffer | null = xhr.status === 200 ? xhr.response : null;
            const data = buffer == null ? null : new Packet(undefined, buffer);
            request.callback(archiveId, groupId, data, isUrgent, options);
            if (data !== null) {
                const index = pending.indexOf(request);
                if (index !== -1) pending.splice(index, 1);
            }
            const index = active.indexOf(request);
            if (index === -1) throw new Error('1161 ');
            active.splice(index, 1);
            requestCount--;
        };
        const query = crc !== undefined && version !== undefined ? '&c=' + crc + '&v=' + version : '&cb=' + Date.now();
        xhr.open('GET', baseUrl + '/ms?m=' + modeGame.id + '&a=' + archiveId + '&g=' + groupId + query, true);
        xhr.overrideMimeType('text/plain;charset=x-user-defined');
        xhr.responseType = 'arraybuffer';
        xhr.send(null);
        requestCount++;
        return true;
    }

    setInterval(expireRequests, TICK_INTERVAL);
    return { expireRequests, setBaseUrl, requestGroup };
}
