// 858 bootstrap.cbh (module 339)
import type { Js5WorkerRequest, Js5WorkerResponse } from './Js5WorkerMessageType';
import { Js5WorkerThread } from './Js5WorkerThread';

// The fallback reuses its event objects and passes buffers by reference.
const requestEvent = {} as { data: Js5WorkerRequest };
const responseEvent = {} as { data: Js5WorkerResponse };

export class LocalJs5Worker {
    declare static onmessage: ((event: typeof responseEvent) => void) | undefined;

    static postMessage(message: Js5WorkerRequest, _transfer?: ArrayBuffer[]): void {
        requestEvent.data = message;
        Js5WorkerThread.onmessage(requestEvent);
    }
}

Js5WorkerThread.setPostMessage((message) => {
    if (LocalJs5Worker.onmessage !== undefined) {
        responseEvent.data = message;
        LocalJs5Worker.onmessage(responseEvent);
    }
});
