import { class_132 } from './class_132';

// 789 obf: bootstrap.bnq
export interface class_65 {
    // 789 obf: bootstrap.bnq._toi
    method_1680: (arg0?: unknown) => boolean;

    // 789 obf: bootstrap.bnq._tok
    method_1681: (arg0?: unknown) => boolean;

    // 789 obf: bootstrap.bnq._tom
    method_1682: (arg0?: unknown) => void;

    // 789 obf: bootstrap.bnq._lff
    method_1643: (arg0: unknown) => unknown;

    // 789 obf: bootstrap.bnq._lfi
    method_1644: (arg0: unknown, arg1: unknown) => void;

    // 789 obf: bootstrap.bnq._lfm
    method_1647: (arg0: unknown) => unknown;

    // 789 obf: bootstrap.bnq._lfo
    method_1648: (arg0: unknown, arg1: unknown) => void;

    // 789 obf: bootstrap.bnq._mfx
    method_1645: (arg0: number) => unknown;

    // 789 obf: bootstrap.bnq._mfy
    method_1646: (arg0: number, arg1: unknown) => void;

    // 789 obf: bootstrap.bnq._nuv
    method_1679: () => unknown;

    // 789 obf: bootstrap.bnq.clear
    clear: () => void;
}

// 789 obf: bootstrap.bnq
export const class_65 = (arg0: {
    // 789 obf: bootstrap._ezs
    entity: { method_1679: () => unknown };
}) => {
    let var1: {
        // 789 obf: bootstrap._nuv
        method_1679: () => unknown;
    };
    const var2 = new class_132({});
    if (arg0.entity !== undefined && arg0.entity !== null) {
        var1 = arg0.entity;
    } else {
        throw new Error('1208 ');
    }

    const var3: class_65 = {
        // 789 obf: bootstrap.bnq._toi
        method_1680(arg0?: unknown): boolean {
            return true;
        },

        // 789 obf: bootstrap.bnq._tok
        method_1681(arg0?: unknown): boolean {
            return true;
        },

        // 789 obf: bootstrap.bnq._tom
        method_1682(arg0?: unknown): void {},

        // 789 obf: bootstrap.bnq._lff
        method_1643(arg0: unknown) {
            return var2.method_1643(arg0 as { getID: () => number; method_1641: () => unknown });
        },

        // 789 obf: bootstrap.bnq._lfi
        method_1644(arg0: unknown, arg1: unknown): void {
            var2.method_1644(arg0 as { getID: () => number }, arg1);
        },

        // 789 obf: bootstrap.bnq._lfm
        method_1647(arg0: unknown) {
            return (
                var2.method_1647 as ((arg0: {
                    method_1639: (arg0: unknown) => unknown;
                    method_1640: () => { getID: () => unknown };
                }) => ReturnType<typeof var2.method_1647>) &
                    typeof var2.method_1647
            )(arg0 as { method_1639: (arg0: unknown) => unknown; method_1640: () => { getID: () => unknown } });
        },

        // 789 obf: bootstrap.bnq._lfo
        method_1648(arg0: unknown, arg1: unknown): void {
            (
                var2.method_1648 as ((
                    arg0: {
                        method_1640: () => { getID: () => unknown; method_1641: () => unknown };
                        method_1642: (arg0: unknown, arg1: unknown) => unknown;
                    },
                    arg1_2: typeof arg1
                ) => void) &
                    typeof var2.method_1648
            )(
                arg0 as {
                    method_1640: () => { getID: () => unknown; method_1641: () => unknown };
                    method_1642: (arg0: unknown, arg1: unknown) => unknown;
                },
                arg1
            );
        },

        // 789 obf: bootstrap.bnq._mfx
        method_1645(arg0: number) {
            return var2.method_1645(arg0);
        },

        // 789 obf: bootstrap.bnq._mfy
        method_1646(arg0: number, arg1: unknown): void {
            var2.method_1646(arg0, arg1);
        },

        // 789 obf: bootstrap.bnq._nuv
        method_1679() {
            return var1.method_1679();
        },

        // 789 obf: bootstrap.bnq.clear
        clear(): void {
            var2.clear();
        }
    };
    return var3;
};
