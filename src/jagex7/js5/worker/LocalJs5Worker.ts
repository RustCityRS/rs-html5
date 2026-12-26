import { Js5WorkerThread } from './Js5WorkerThread';

// 831 obf: bootstrap.ox.c
// 831 obf: bootstrap.ox
export class LocalJs5Worker {
    private constructor() {}

    // 831 obf: bootstrap.ox.postMessage
    static postMessage: (arg0: unknown, arg1?: unknown) => void;
}
// 831 obf: bootstrap.ox.a
const field_5296 = {
    // 831 obf: bootstrap.ox.data
    data: null
} as { data: unknown };
// 831 obf: bootstrap.ox.b
const field_5297 = {
    // 831 obf: bootstrap.ox.data
    data: null
} as { data: unknown };
Js5WorkerThread.method_1346((arg0: unknown, arg1?: unknown): void => {
    if ((LocalJs5Worker as typeof LocalJs5Worker & { onmessage: unknown }).onmessage !== undefined) {
        field_5297.data = arg0;
        (
            (LocalJs5Worker as typeof LocalJs5Worker & { onmessage: (arg0: { data: null }) => void }).onmessage as (
                arg0: typeof field_5297
            ) => void
        )(field_5297);
    }
});

// 831 obf: bootstrap.ox.postMessage
LocalJs5Worker.postMessage = (arg0: unknown, arg1?: unknown): void => {
    field_5296.data = arg0;
    (Js5WorkerThread.onmessage as ((arg0: typeof field_5296) => void) & typeof Js5WorkerThread.onmessage)(field_5296);
};
