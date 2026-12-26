// 855 obf: bootstrap.ns

// 855 obf: bootstrap.ns

// 855 obf: bootstrap.ns.b
// 855 obf: bootstrap.ns
export const class_97 = ((arg0: {
    // 855 obf: bootstrap._jkw
    field_1615: unknown;
    // 855 obf: bootstrap._kiz
    field_3353: unknown;
    // 855 obf: bootstrap._kjb
    field_3354: unknown;
    // 855 obf: bootstrap._kjc
    field_3355: unknown;
    // 855 obf: bootstrap._kje
    field_3356: unknown;
    // 855 obf: bootstrap._gfo
    recol_d: unknown;
    // 855 obf: bootstrap._gfp
    retextureTo: unknown;
    // 855 obf: bootstrap._ian
    field_3289: {
        method_3185: () => { slice: (arg0: number) => unknown };
        method_3186: () => { slice: (arg0: number) => unknown };
        method_1967: () => { slice: (arg0: number) => unknown };
        method_1968: () => { slice: (arg0: number) => unknown };
    };
    // 855 obf: bootstrap._iap
    field_3357: boolean;
}) => {
    let var1: unknown;

    let var2: unknown = undefined;

    let var3: unknown = undefined;

    let var4: unknown = undefined;

    let var5: unknown = undefined;

    let var6: unknown = undefined;

    let var7: unknown = undefined;
    const var8: {
        // 855 obf: bootstrap.ns._gfi
        method_1245: () => unknown;

        // 855 obf: bootstrap.ns._kis
        method_3189: (arg0: unknown) => void;

        // 855 obf: bootstrap.ns._gfk
        method_1874: () => unknown;

        // 855 obf: bootstrap.ns._kit
        method_3190: () => unknown;

        // 855 obf: bootstrap.ns._kiv
        method_3191: () => unknown;

        // 855 obf: bootstrap.ns._kix
        method_3192: () => unknown;

        // 855 obf: bootstrap.ns._beq
        method_1967: () => unknown;

        // 855 obf: bootstrap.ns._bes
        method_1968: () => unknown;
    } = {
        // 855 obf: bootstrap.ns._gfi
        method_1245() {
            return var1;
        },

        // 855 obf: bootstrap.ns._kis
        method_3189(arg0: unknown): void {
            var1 = arg0;
        },

        // 855 obf: bootstrap.ns._gfk
        method_1874() {
            return var2;
        },

        // 855 obf: bootstrap.ns._kit
        method_3190() {
            return var3;
        },

        // 855 obf: bootstrap.ns._kiv
        method_3191() {
            return var4;
        },

        // 855 obf: bootstrap.ns._kix
        method_3192() {
            return var5;
        },

        // 855 obf: bootstrap.ns._beq
        method_1967() {
            return var6;
        },

        // 855 obf: bootstrap.ns._bes
        method_1968() {
            return var7;
        }
    };
    if (arg0.field_1615 !== undefined) {
        var1 = arg0.field_1615;
        var2 = arg0.field_3353;
        var3 = arg0.field_3354;
        var4 = arg0.field_3355;
        var5 = arg0.field_3356;
        var6 = arg0.recol_d;
        var7 = arg0.retextureTo;
    } else if (arg0.field_3289 !== undefined && arg0.field_3357 !== undefined) {
        if (arg0.field_3357) {
            var2 = arg0.field_3289.method_3185().slice(0);
        } else {
            var2 = arg0.field_3289.method_3186().slice(0);
        }
        const var9 = arg0.field_3289.method_1967();
        if (var9 !== null) {
            var6 = var9.slice(0);
        }
        const var10 = arg0.field_3289.method_1968();
        if (var10 !== null) {
            var7 = var10.slice(0);
        }
    } else {
        throw new Error('1140 ');
    }

    return var8;
}) as ((arg0: {
    field_1615: unknown;
    field_3353: unknown;
    field_3354: unknown;
    field_3355: unknown;
    field_3356: unknown;
    recol_d: unknown;
    retextureTo: unknown;
    field_3289: {
        method_3185: () => { slice: (arg0: unknown) => unknown };
        method_3186: () => { slice: (arg0: unknown) => unknown };
        method_1967: () => { slice: (arg0: unknown) => unknown };
        method_1968: () => { slice: (arg0: unknown) => unknown };
    };
    field_3357: boolean;
}) => {
    method_1245: () => unknown;
    method_3189: (arg0: unknown) => void;
    method_1874: () => undefined;
    method_3190: () => undefined;
    method_3191: () => undefined;
    method_3192: () => undefined;
    method_1967: () => undefined;
    method_1968: () => undefined;
}) & {
    // 855 obf: bootstrap.ns._kjf
    method_3187: () => number;

    // 855 obf: bootstrap.ns._kjg
    method_3188: () => number;
};
// 855 obf: bootstrap.ns.a
let field_6005 = 1;

// 855 obf: bootstrap.ns._kjf
class_97.method_3187 = (): number => field_6005++;
// 855 obf: bootstrap.ns.c
let field_6006 = 1;

// 855 obf: bootstrap.ns._kjg
class_97.method_3188 = (): number => field_6006++;
