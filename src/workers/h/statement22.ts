import { Js5WorkerThread } from './jagex7/js5/worker/Js5WorkerThread';

// 831 obf: h.run.onmessage
self.onmessage = Js5WorkerThread.onmessage;
Js5WorkerThread.method_7434(self.postMessage.bind(self));

// 831 obf: h.run
export const run = undefined;
