import { Js5WorkerThread } from './Js5WorkerThread';

// 822 obf: bootstrap.xu.c
// 822 obf: bootstrap.xu
export class LocalJs5Worker {
    private constructor() {}

    // 822 obf: bootstrap.xu.postMessage
    static postMessage: (arg0: unknown, arg1?: unknown) => void;
}
// 822 obf: bootstrap.xu.a
const field_5317 = {
    // 822 obf: bootstrap.xu.data
    data: null
} as { data: unknown };
// 822 obf: bootstrap.xu.b
const field_5318 = {
    // 822 obf: bootstrap.xu.data
    data: null
} as { data: unknown };
Js5WorkerThread.method_1427((arg0: unknown, arg1?: unknown): void => {
    if ((LocalJs5Worker as typeof LocalJs5Worker & { onmessage: unknown }).onmessage !== undefined) {
        field_5318.data = arg0;
        (
            (LocalJs5Worker as typeof LocalJs5Worker & { onmessage: (arg0: { data: null }) => void }).onmessage as (
                arg0: typeof field_5318
            ) => void
        )(field_5318);
    }
});

// 822 obf: bootstrap.xu.postMessage
LocalJs5Worker.postMessage = (arg0: unknown, arg1?: unknown): void => {
    field_5317.data = arg0;
    (Js5WorkerThread.onmessage as ((arg0: typeof field_5317) => void) & typeof Js5WorkerThread.onmessage)(field_5317);
};
