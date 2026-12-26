import { Js5WorkerThread } from './Js5WorkerThread';

// 858 obf: bootstrap.cbh.c
// 858 obf: bootstrap.cbh
export class LocalJs5Worker {
    private constructor() {}

    // 858 obf: bootstrap.cbh.postMessage
    static postMessage: (arg0: unknown, arg1?: unknown) => void;
}
// 858 obf: bootstrap.cbh.a
const field_3527 = {
    // 858 obf: bootstrap.cbh.data
    data: null
} as { data: unknown };
// 858 obf: bootstrap.cbh.b
const field_3528 = {
    // 858 obf: bootstrap.cbh.data
    data: null
} as { data: unknown };
Js5WorkerThread.method_1026((arg0: unknown, arg1?: unknown): void => {
    if ((LocalJs5Worker as typeof LocalJs5Worker & { onmessage: unknown }).onmessage !== undefined) {
        field_3528.data = arg0;
        (
            (LocalJs5Worker as typeof LocalJs5Worker & { onmessage: (arg0: { data: null }) => void }).onmessage as (
                arg0: typeof field_3528
            ) => void
        )(field_3528);
    }
});

// 858 obf: bootstrap.cbh.postMessage
LocalJs5Worker.postMessage = (arg0: unknown, arg1?: unknown): void => {
    field_3527.data = arg0;
    (Js5WorkerThread.onmessage as ((arg0: typeof field_3527) => void) & typeof Js5WorkerThread.onmessage)(field_3527);
};
