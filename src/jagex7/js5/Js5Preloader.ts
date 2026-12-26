import { IndexedList } from '../datastructure/IndexedList';

// 831 obf: bootstrap.sf
export interface Js5Preloader {
    // 831 obf: bootstrap.sf._pz
    service: () => undefined;

    // 831 obf: bootstrap.sf._jeo
    method_3565: () => number;

    // 831 obf: bootstrap.sf._jeq
    method_3566: (arg0: number) => void;

    // 831 obf: bootstrap.sf._blx
    method_1511: () => void;

    // 831 obf: bootstrap.sf._duf
    method_1147: () => string;

    // 831 obf: bootstrap.sf._jer
    method_3567: () => number;
}

// 831 obf: bootstrap.sf.a
// 831 obf: bootstrap.sf
export const Js5Preloader = (
    arg0?: {
        // 831 obf: bootstrap._qhg
        method_669: (arg0: { method_472: () => number; method_468: () => unknown; method_466: () => unknown }) => {
            method_1255: () => unknown;
        };

        // 831 obf: bootstrap._uav
        method_1442: (arg0: unknown, arg1: unknown) => unknown;

        // 831 obf: bootstrap._uaq
        method_1441: () => unknown;
    },
    arg1?: { getFirst: () => unknown; getNext: () => unknown }
) => {
    const var1 = false;
    let var2 = 0;
    let var3: {
        // 831 obf: bootstrap._qhg
        method_669: (arg0: { method_472: () => number; method_468: () => unknown; method_466: () => unknown }) => {
            method_1255: () => unknown;
        };

        // 831 obf: bootstrap._uav
        method_1442: (arg0: unknown, arg1: unknown) => unknown;

        // 831 obf: bootstrap._uaq
        method_1441: () => unknown;
    };
    let var4: { method_472: () => number; method_468: () => unknown; method_466: () => unknown }[];
    let var5 = -1;
    let var6: unknown[] | undefined;
    let var7 = -1;
    const var8 = new IndexedList(var2);
    let var9: number;
    let var10 = 0;
    if (arg0 === undefined || arg1 === undefined) {
        throw new Error('306 ');
    }
    var3 = arg0;
    var4 = [];
    for (let var11 = arg1.getFirst(); var11 !== undefined; var11 = arg1.getNext()) {
        if ((var11 as typeof var11 & { method_459: () => unknown }).method_459() !== undefined) {
            var4.push(var11 as { method_472: () => number; method_468: () => unknown; method_466: () => unknown });
        }
    }
    (
        var4.sort as ((
            arg0: (
                arg0: {
                    // 831 obf: bootstrap._nkl
                    method_459: () => number;
                },
                arg1: {
                    // 831 obf: bootstrap._nkl
                    method_459: () => number;
                }
            ) => number
        ) => { method_472: () => number; method_468: () => unknown; method_466: () => unknown }[]) &
            typeof var4.sort
    )((arg0, arg1): number => {
        return arg0.method_459() - arg1.method_459();
    });
    const method_7972 = (): boolean => {
        let var1: {
            // 831 obf: bootstrap._nky
            method_468: () => unknown;

            // 831 obf: bootstrap._nkw
            method_466: () => unknown;
        };
        do {
            if (var5 === var4.length - 1) {
                return false;
            }
            if (var5 >= 0) {
                var10 += var4[var5].method_472();
            }
            var5++;
            var1 = var4[var5];
        } while (
            var1.method_468() === undefined ||
            (var1.method_466() !== undefined && (var1.method_466() as number) < (var1.method_468() as number))
        );
        var6 = undefined;
        return true;
    };

    const method_7973 = (): boolean => {
        if (var6 === undefined) {
            const var1 = var3.method_669(var4[var5]);
            if (var1 === null) {
                return false;
            }
            var6 = var1.method_1255() as unknown[] | undefined;
            var7 = -1;
        }
        var7++;
        if (var7 >= var6!.length) {
            if (!method_7972()) {
                return false;
            }
            return method_7973();
        }
        return true;
    };
    const var14 = 0;
    const var15 = 1;
    const var16 = 2;
    const var17 = 3;
    let var18 = var14;

    const var19: Js5Preloader = {
        // 831 obf: bootstrap.sf._pz
        service() {
            for (let var1 = var8.getFirst(); var1 !== undefined; var1 = var8.getNext()) {
                const var2_2: unknown = var3.method_1442(
                    (var1 as typeof var1 & { field_1613: unknown }).field_1613,
                    (var1 as typeof var1 & { field_1267: unknown }).field_1267
                );
                if (var2_2 === null) {
                    continue;
                }
                var8.remove();
            }
            if (var8.getSize() < var2) {
                while (true) {
                    if (var18 === var14) {
                        if (var3.method_1441() === null) {
                            return;
                        }
                        var9 = 0;
                        for (let var3_2 = 0; var3_2 < var4.length; var3_2++) {
                            var9 += var4[var3_2].method_472();
                        }
                        if (!method_7972()) {
                            return;
                        }
                        var18 = var15;
                    }
                    if (var18 === var15) {
                        if (!method_7973()) {
                            return;
                        }
                        var18 = var16;
                    }
                    if (var18 === var16) {
                        const var4_2: unknown = var3.method_1442(var4[var5], var6![var7]);
                        if (var4_2 !== null) {
                            var18 = var15;
                            continue;
                        }
                        var8.method_979({
                            field_1613: var4[var5],
                            field_1267: var6![var7]
                        });
                        var18 = var17;
                    }
                    if (var18 === var17) {
                        if (var8.getSize() >= var2) {
                            return;
                        }
                        var18 = var15;
                        continue;
                    }
                }
            }
        },

        // 831 obf: bootstrap.sf._jeo
        method_3565(): number {
            return var2;
        },

        // 831 obf: bootstrap.sf._jeq
        method_3566(arg0: number): void {
            var2 = arg0;
        },

        // 831 obf: bootstrap.sf._blx
        method_1511(): void {
            var18 = var14;
            var5 = var7 = -1;
            var10 = 0;
        },

        // 831 obf: bootstrap.sf._duf
        method_1147(): string {
            return var19.method_3567() + '%';
        },

        // 831 obf: bootstrap.sf._jer
        method_3567(): number {
            let var1 = var10;
            if (var6 !== undefined && var6.length > 0) {
                if (var5 >= 0 && var5 < var4.length - 1) {
                    const var2 = var4[var5].method_472();
                    var1 += (var2 * var7) / var6.length;
                }
            }
            return Math.floor((var1 * 100) / var9);
        }
    };
    return var19;
};
