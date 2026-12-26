import { Js5WorkerThread } from './Js5WorkerThread';

// 855 obf: bootstrap.zq.c
// 855 obf: bootstrap.zq
export class LocalJs5Worker {
    private constructor() {}

    // 855 obf: bootstrap.zq.postMessage
    static postMessage: (arg0: unknown, arg1?: unknown) => void;
}
// 855 obf: bootstrap.zq.a
const field_5398 = {
    // 855 obf: bootstrap.zq.data
    data: null
} as { data: unknown };
// 855 obf: bootstrap.zq.b
const field_5399 = {
    // 855 obf: bootstrap.zq.data
    data: null
} as { data: unknown };
Js5WorkerThread.method_1570((arg0: unknown, arg1?: unknown): void => {
    if ((LocalJs5Worker as typeof LocalJs5Worker & { onmessage: unknown }).onmessage !== undefined) {
        field_5399.data = arg0;
        (
            (LocalJs5Worker as typeof LocalJs5Worker & { onmessage: (arg0: { data: null }) => void }).onmessage as (
                arg0: typeof field_5399
            ) => void
        )(field_5399);
    }
});

// 855 obf: bootstrap.zq.postMessage
LocalJs5Worker.postMessage = (arg0: unknown, arg1?: unknown): void => {
    field_5398.data = arg0;
    (Js5WorkerThread.onmessage as ((arg0: typeof field_5398) => void) & typeof Js5WorkerThread.onmessage)(field_5398);
};
