import { class_19 } from './class_19';

// 783 obf: bootstrap.bvd
export interface class_76 {
    // 783 obf: bootstrap.bvd._tds
    method_2326: (arg0?: unknown) => boolean;

    // 783 obf: bootstrap.bvd._tdt
    method_2327: (arg0?: unknown) => boolean;

    // 783 obf: bootstrap.bvd._tdv
    method_2328: (arg0?: unknown) => void;

    // 783 obf: bootstrap.bvd._lao
    method_1885: (arg0: unknown) => unknown;

    // 783 obf: bootstrap.bvd._las
    method_2312: (arg0: unknown, arg1: unknown) => void;

    // 783 obf: bootstrap.bvd._lav
    method_1883: (arg0: unknown) => unknown;

    // 783 obf: bootstrap.bvd._lax
    method_2314: (arg0: unknown, arg1: unknown) => void;

    // 783 obf: bootstrap.bvd._maw
    method_2313: (arg0: number) => unknown;

    // 783 obf: bootstrap.bvd._may
    method_1918: (arg0: number, arg1: unknown) => void;

    // 783 obf: bootstrap.bvd._nnq
    method_2325: () => unknown;

    // 783 obf: bootstrap.bvd.clear
    clear: () => void;
}

// 783 obf: bootstrap.bvd
export const class_76 = (arg0: {
    // 783 obf: bootstrap._exp
    entity: { method_2325: () => unknown };
}) => {
    let var1: {
        // 783 obf: bootstrap._nnq
        method_2325: () => unknown;
    };
    const var2 = new class_19({});
    if (arg0.entity !== undefined && arg0.entity !== null) {
        var1 = arg0.entity;
    } else {
        throw new Error('1667 ');
    }

    const var3: class_76 = {
        // 783 obf: bootstrap.bvd._tds
        method_2326(arg0?: unknown): boolean {
            return true;
        },

        // 783 obf: bootstrap.bvd._tdt
        method_2327(arg0?: unknown): boolean {
            return true;
        },

        // 783 obf: bootstrap.bvd._tdv
        method_2328(arg0?: unknown): void {},

        // 783 obf: bootstrap.bvd._lao
        method_1885(arg0: unknown) {
            return var2.method_1885(arg0 as { getID: () => number; method_1833: () => unknown });
        },

        // 783 obf: bootstrap.bvd._las
        method_2312(arg0: unknown, arg1: unknown): void {
            var2.method_2312(arg0 as { getID: () => number }, arg1);
        },

        // 783 obf: bootstrap.bvd._lav
        method_1883(arg0: unknown) {
            return (
                var2.method_1883 as ((arg0: {
                    method_2309: (arg0: unknown) => unknown;
                    method_2310: () => { getID: () => unknown };
                }) => ReturnType<typeof var2.method_1883>) &
                    typeof var2.method_1883
            )(arg0 as { method_2309: (arg0: unknown) => unknown; method_2310: () => { getID: () => unknown } });
        },

        // 783 obf: bootstrap.bvd._lax
        method_2314(arg0: unknown, arg1: unknown): void {
            (
                var2.method_2314 as ((
                    arg0: {
                        method_2310: () => { getID: () => unknown; method_1833: () => unknown };
                        method_2311: (arg0: unknown, arg1: unknown) => unknown;
                    },
                    arg1_2: typeof arg1
                ) => void) &
                    typeof var2.method_2314
            )(
                arg0 as {
                    method_2310: () => { getID: () => unknown; method_1833: () => unknown };
                    method_2311: (arg0: unknown, arg1: unknown) => unknown;
                },
                arg1
            );
        },

        // 783 obf: bootstrap.bvd._maw
        method_2313(arg0: number) {
            return var2.method_2313(arg0);
        },

        // 783 obf: bootstrap.bvd._may
        method_1918(arg0: number, arg1: unknown): void {
            var2.method_1918(arg0, arg1);
        },

        // 783 obf: bootstrap.bvd._nnq
        method_2325() {
            return var1.method_2325();
        },

        // 783 obf: bootstrap.bvd.clear
        clear(): void {
            var2.clear();
        }
    };
    return var3;
};
