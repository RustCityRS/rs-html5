import { Js5WorkerThread } from './jagex7/js5/worker/Js5WorkerThread';

// 789 obf: g.run.onmessage
self.onmessage = Js5WorkerThread.onmessage;
Js5WorkerThread.method_7305(self.postMessage.bind(self));

// 789 obf: g.run
export const run = undefined;
