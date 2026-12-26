import { Js5WorkerThread } from './Js5WorkerThread';

// 854 obf: bootstrap.io.c
// 854 obf: bootstrap.io
export class LocalJs5Worker {
    private constructor() {}

    // 854 obf: bootstrap.io.postMessage
    static postMessage: (arg0: unknown, arg1?: unknown) => void;
}
// 854 obf: bootstrap.io.a
const field_5074 = {
    // 854 obf: bootstrap.io.data
    data: null
} as { data: unknown };
// 854 obf: bootstrap.io.b
const field_5075 = {
    // 854 obf: bootstrap.io.data
    data: null
} as { data: unknown };
Js5WorkerThread.method_1157((arg0: unknown, arg1?: unknown): void => {
    if ((LocalJs5Worker as typeof LocalJs5Worker & { onmessage: unknown }).onmessage !== undefined) {
        field_5075.data = arg0;
        (
            (LocalJs5Worker as typeof LocalJs5Worker & { onmessage: (arg0: { data: null }) => void }).onmessage as (
                arg0: typeof field_5075
            ) => void
        )(field_5075);
    }
});

// 854 obf: bootstrap.io.postMessage
LocalJs5Worker.postMessage = (arg0: unknown, arg1?: unknown): void => {
    field_5074.data = arg0;
    (Js5WorkerThread.onmessage as ((arg0: typeof field_5074) => void) & typeof Js5WorkerThread.onmessage)(field_5074);
};
