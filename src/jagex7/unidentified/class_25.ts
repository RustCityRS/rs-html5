// 822 obf: bootstrap.bhh

// 822 obf: bootstrap.bhh

// 822 obf: bootstrap.bhh.b
// 822 obf: bootstrap.bhh
export const class_25 = ((arg0: {
    // 822 obf: bootstrap._jhm
    field_1080: unknown;
    // 822 obf: bootstrap._keu
    field_3521: unknown;
    // 822 obf: bootstrap._kev
    field_3522: unknown;
    // 822 obf: bootstrap._kex
    field_3523: unknown;
    // 822 obf: bootstrap._kez
    field_3524: unknown;
    // 822 obf: bootstrap._ggu
    recol_d: unknown;
    // 822 obf: bootstrap._ggw
    retextureTo: unknown;
    // 822 obf: bootstrap._hwv
    field_1691: {
        method_2408: () => { slice: (arg0: number) => unknown };
        method_2428: () => { slice: (arg0: number) => unknown };
        method_1833: () => { slice: (arg0: number) => unknown };
        method_1109: () => { slice: (arg0: number) => unknown };
    };
    // 822 obf: bootstrap._hwx
    field_3525: boolean;
}) => {
    let var1: unknown;

    let var2: unknown = undefined;

    let var3: unknown = undefined;

    let var4: unknown = undefined;

    let var5: unknown = undefined;

    let var6: unknown = undefined;

    let var7: unknown = undefined;
    const var8: {
        // 822 obf: bootstrap.bhh._ggo
        method_2412: () => unknown;

        // 822 obf: bootstrap.bhh._ken
        method_3453: (arg0: unknown) => void;

        // 822 obf: bootstrap.bhh._ggq
        method_2010: () => unknown;

        // 822 obf: bootstrap.bhh._kep
        method_2405: () => unknown;

        // 822 obf: bootstrap.bhh._ker
        method_2406: () => unknown;

        // 822 obf: bootstrap.bhh._kes
        method_2407: () => unknown;

        // 822 obf: bootstrap.bhh._bfa
        method_1833: () => unknown;

        // 822 obf: bootstrap.bhh._bfc
        method_1109: () => unknown;
    } = {
        // 822 obf: bootstrap.bhh._ggo
        method_2412() {
            return var1;
        },

        // 822 obf: bootstrap.bhh._ken
        method_3453(arg0: unknown): void {
            var1 = arg0;
        },

        // 822 obf: bootstrap.bhh._ggq
        method_2010() {
            return var2;
        },

        // 822 obf: bootstrap.bhh._kep
        method_2405() {
            return var3;
        },

        // 822 obf: bootstrap.bhh._ker
        method_2406() {
            return var4;
        },

        // 822 obf: bootstrap.bhh._kes
        method_2407() {
            return var5;
        },

        // 822 obf: bootstrap.bhh._bfa
        method_1833() {
            return var6;
        },

        // 822 obf: bootstrap.bhh._bfc
        method_1109() {
            return var7;
        }
    };
    if (arg0.field_1080 !== undefined) {
        var1 = arg0.field_1080;
        var2 = arg0.field_3521;
        var3 = arg0.field_3522;
        var4 = arg0.field_3523;
        var5 = arg0.field_3524;
        var6 = arg0.recol_d;
        var7 = arg0.retextureTo;
    } else if (arg0.field_1691 !== undefined && arg0.field_3525 !== undefined) {
        if (arg0.field_3525) {
            var2 = arg0.field_1691.method_2408().slice(0);
        } else {
            var2 = arg0.field_1691.method_2428().slice(0);
        }
        const var9 = arg0.field_1691.method_1833();
        if (var9 !== null) {
            var6 = var9.slice(0);
        }
        const var10 = arg0.field_1691.method_1109();
        if (var10 !== null) {
            var7 = var10.slice(0);
        }
    } else {
        throw new Error('1085 ');
    }

    return var8;
}) as ((arg0: {
    field_1080: unknown;
    field_3521: unknown;
    field_3522: unknown;
    field_3523: unknown;
    field_3524: unknown;
    recol_d: unknown;
    retextureTo: unknown;
    field_1691: {
        method_2408: () => { slice: (arg0: unknown) => unknown };
        method_2428: () => { slice: (arg0: unknown) => unknown };
        method_1833: () => { slice: (arg0: unknown) => unknown };
        method_1109: () => { slice: (arg0: unknown) => unknown };
    };
    field_3525: boolean;
}) => {
    method_2412: () => unknown;
    method_3453: (arg0: unknown) => void;
    method_2010: () => undefined;
    method_2405: () => undefined;
    method_2406: () => undefined;
    method_2407: () => undefined;
    method_1833: () => undefined;
    method_1109: () => undefined;
}) & {
    // 822 obf: bootstrap.bhh._kfb
    method_3451: () => number;

    // 822 obf: bootstrap.bhh._kfc
    method_3452: () => number;
};
// 822 obf: bootstrap.bhh.a
let field_6309 = 1;

// 822 obf: bootstrap.bhh._kfb
class_25.method_3451 = (): number => field_6309++;
// 822 obf: bootstrap.bhh.c
let field_6310 = 1;

// 822 obf: bootstrap.bhh._kfc
class_25.method_3452 = (): number => field_6310++;
