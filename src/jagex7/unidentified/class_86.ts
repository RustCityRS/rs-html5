import { class_102 } from './class_102';

// 780 obf: bootstrap.bus
export interface class_86 {
    // 780 obf: bootstrap.bus._tcj
    method_2986: (arg0?: unknown) => boolean;

    // 780 obf: bootstrap.bus._tcl
    method_2987: (arg0?: unknown) => boolean;

    // 780 obf: bootstrap.bus._tcm
    method_2988: (arg0?: unknown) => void;

    // 780 obf: bootstrap.bus._lax
    method_1976: (arg0: unknown) => unknown;

    // 780 obf: bootstrap.bus._laz
    method_2932: (arg0: unknown, arg1: unknown) => void;

    // 780 obf: bootstrap.bus._lbc
    method_1974: (arg0: unknown) => unknown;

    // 780 obf: bootstrap.bus._lbe
    method_2935: (arg0: unknown, arg1: unknown) => void;

    // 780 obf: bootstrap.bus._mbn
    method_2933: (arg0: number) => unknown;

    // 780 obf: bootstrap.bus._mbo
    method_2934: (arg0: number, arg1: unknown) => void;

    // 780 obf: bootstrap.bus._nnt
    method_2985: () => unknown;

    // 780 obf: bootstrap.bus.clear
    clear: () => void;
}

// 780 obf: bootstrap.bus
export const class_86 = (arg0: {
    // 780 obf: bootstrap._eyc
    entity: { method_2985: () => unknown };
}) => {
    let var1: {
        // 780 obf: bootstrap._nnt
        method_2985: () => unknown;
    };
    const var2 = new class_102({});
    if (arg0.entity !== undefined && arg0.entity !== null) {
        var1 = arg0.entity;
    } else {
        throw new Error('1382 ');
    }

    const var3: class_86 = {
        // 780 obf: bootstrap.bus._tcj
        method_2986(arg0?: unknown): boolean {
            return true;
        },

        // 780 obf: bootstrap.bus._tcl
        method_2987(arg0?: unknown): boolean {
            return true;
        },

        // 780 obf: bootstrap.bus._tcm
        method_2988(arg0?: unknown): void {},

        // 780 obf: bootstrap.bus._lax
        method_1976(arg0: unknown) {
            return var2.method_1976(arg0 as { getID: () => number; method_1873: () => unknown });
        },

        // 780 obf: bootstrap.bus._laz
        method_2932(arg0: unknown, arg1: unknown): void {
            var2.method_2932(arg0 as { getID: () => number }, arg1);
        },

        // 780 obf: bootstrap.bus._lbc
        method_1974(arg0: unknown) {
            return (
                var2.method_1974 as ((arg0: {
                    method_2225: (arg0: unknown) => unknown;
                    method_2224: () => { getID: () => unknown };
                }) => ReturnType<typeof var2.method_1974>) &
                    typeof var2.method_1974
            )(arg0 as { method_2225: (arg0: unknown) => unknown; method_2224: () => { getID: () => unknown } });
        },

        // 780 obf: bootstrap.bus._lbe
        method_2935(arg0: unknown, arg1: unknown): void {
            (
                var2.method_2935 as ((
                    arg0: {
                        method_2224: () => { getID: () => unknown; method_1873: () => unknown };
                        method_2226: (arg0: unknown, arg1: unknown) => unknown;
                    },
                    arg1_2: typeof arg1
                ) => void) &
                    typeof var2.method_2935
            )(
                arg0 as {
                    method_2224: () => { getID: () => unknown; method_1873: () => unknown };
                    method_2226: (arg0: unknown, arg1: unknown) => unknown;
                },
                arg1
            );
        },

        // 780 obf: bootstrap.bus._mbn
        method_2933(arg0: number) {
            return var2.method_2933(arg0);
        },

        // 780 obf: bootstrap.bus._mbo
        method_2934(arg0: number, arg1: unknown): void {
            var2.method_2934(arg0, arg1);
        },

        // 780 obf: bootstrap.bus._nnt
        method_2985() {
            return var1.method_2985();
        },

        // 780 obf: bootstrap.bus.clear
        clear(): void {
            var2.clear();
        }
    };
    return var3;
};
