import { class_74 } from './class_74';

// 822 obf: bootstrap.tu
export interface class_140 {
    // 822 obf: bootstrap.tu._udc
    method_1706: (arg0?: unknown) => boolean;

    // 822 obf: bootstrap.tu._ude
    method_1707: (arg0?: unknown) => boolean;

    // 822 obf: bootstrap.tu._udg
    method_1708: (arg0?: unknown) => void;

    // 822 obf: bootstrap.tu._ljj
    method_1698: (arg0: unknown) => unknown;

    // 822 obf: bootstrap.tu._ljn
    method_1699: (arg0: unknown, arg1: unknown) => void;

    // 822 obf: bootstrap.tu._ljp
    method_1702: (arg0: unknown) => unknown;

    // 822 obf: bootstrap.tu._ljr
    method_1703: (arg0: unknown, arg1: unknown) => void;

    // 822 obf: bootstrap.tu._mla
    method_1700: (arg0: number) => unknown;

    // 822 obf: bootstrap.tu._mlb
    method_1701: (arg0: number, arg1: unknown) => void;

    // 822 obf: bootstrap.tu._ocu
    method_1705: () => unknown;

    // 822 obf: bootstrap.tu.clear
    clear: () => void;
}

// 822 obf: bootstrap.tu
export const class_140 = (arg0: {
    // 822 obf: bootstrap._fdl
    entity: { method_1705: () => unknown };
}) => {
    let var1: {
        // 822 obf: bootstrap._ocu
        method_1705: () => unknown;
    };
    const var2 = new class_74({});
    if (arg0.entity !== undefined && arg0.entity !== null) {
        var1 = arg0.entity;
    } else {
        throw new Error('1525 ');
    }

    const var3: class_140 = {
        // 822 obf: bootstrap.tu._udc
        method_1706(arg0?: unknown): boolean {
            return true;
        },

        // 822 obf: bootstrap.tu._ude
        method_1707(arg0?: unknown): boolean {
            return true;
        },

        // 822 obf: bootstrap.tu._udg
        method_1708(arg0?: unknown): void {},

        // 822 obf: bootstrap.tu._ljj
        method_1698(arg0: unknown) {
            return var2.method_1698(arg0 as { getID: () => number; method_1568: () => unknown });
        },

        // 822 obf: bootstrap.tu._ljn
        method_1699(arg0: unknown, arg1: unknown): void {
            var2.method_1699(arg0 as { getID: () => number }, arg1);
        },

        // 822 obf: bootstrap.tu._ljp
        method_1702(arg0: unknown) {
            return (
                var2.method_1702 as ((arg0: {
                    method_1695: (arg0: unknown) => unknown;
                    method_1696: () => { getID: () => unknown };
                }) => ReturnType<typeof var2.method_1702>) &
                    typeof var2.method_1702
            )(arg0 as { method_1695: (arg0: unknown) => unknown; method_1696: () => { getID: () => unknown } });
        },

        // 822 obf: bootstrap.tu._ljr
        method_1703(arg0: unknown, arg1: unknown): void {
            (
                var2.method_1703 as ((
                    arg0: {
                        method_1696: () => { getID: () => unknown; method_1568: () => unknown };
                        method_1697: (arg0: unknown, arg1: unknown) => unknown;
                    },
                    arg1_2: typeof arg1
                ) => void) &
                    typeof var2.method_1703
            )(
                arg0 as {
                    method_1696: () => { getID: () => unknown; method_1568: () => unknown };
                    method_1697: (arg0: unknown, arg1: unknown) => unknown;
                },
                arg1
            );
        },

        // 822 obf: bootstrap.tu._mla
        method_1700(arg0: number) {
            return var2.method_1700(arg0);
        },

        // 822 obf: bootstrap.tu._mlb
        method_1701(arg0: number, arg1: unknown): void {
            var2.method_1701(arg0, arg1);
        },

        // 822 obf: bootstrap.tu._ocu
        method_1705() {
            return var1.method_1705();
        },

        // 822 obf: bootstrap.tu.clear
        clear(): void {
            var2.clear();
        }
    };
    return var3;
};
