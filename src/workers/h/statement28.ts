import { Js5WorkerMessageType } from './jagex7/js5/worker/Js5WorkerMessageType';
import { Js5WorkerThread } from './jagex7/js5/worker/Js5WorkerThread';
import { console } from './statement27';

// 858 obf: h.run.postMessage
self.postMessage = (
    globalThis as typeof globalThis & {
        // 858 obf: h._qkm
        method_6109<T extends object, K extends keyof T>(target: T, key: K): T[K];
    }
).method_6109(self, 'postMessage');
// 858 obf: h.run.onmessage
self.onmessage = Js5WorkerThread.onmessage;
Js5WorkerThread.method_6153(self.postMessage);

// 858 obf: h.console.log
(console as typeof console & { log: (arg0: unknown) => void }).log = (arg0: unknown): void => {
    self.postMessage({
        messageType: Js5WorkerMessageType.LOG,
        logMessage: arg0
    });
};

// 858 obf: h.run
export const run = undefined;
