import { Js5WorkerThread } from './jagex7/js5/worker/Js5WorkerThread';

// 822 obf: i.run.onmessage
self.onmessage = Js5WorkerThread.onmessage;
Js5WorkerThread.method_7460(self.postMessage.bind(self));

// 822 obf: i.run
export const run = undefined;
