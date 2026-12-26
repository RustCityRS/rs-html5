// 831 obf: bootstrap.ct

// 831 obf: bootstrap.ct

// 831 obf: bootstrap.ct.b
// 831 obf: bootstrap.ct
export const class_81 = ((arg0: {
    // 831 obf: bootstrap._jng
    field_2107: unknown;
    // 831 obf: bootstrap._kku
    field_4039: unknown;
    // 831 obf: bootstrap._kkw
    field_4040: unknown;
    // 831 obf: bootstrap._kky
    field_4041: unknown;
    // 831 obf: bootstrap._kkz
    field_4042: unknown;
    // 831 obf: bootstrap._ghu
    recol_d: unknown;
    // 831 obf: bootstrap._ghv
    retextureTo: unknown;
    // 831 obf: bootstrap._ich
    field_2293: {
        method_2616: () => { slice: (arg0: number) => unknown };
        method_2633: () => { slice: (arg0: number) => unknown };
        method_339: () => { slice: (arg0: number) => unknown };
        method_340: () => { slice: (arg0: number) => unknown };
    };
    // 831 obf: bootstrap._icj
    field_4043: boolean;
}) => {
    let var1: unknown;

    let var2: unknown = undefined;

    let var3: unknown = undefined;

    let var4: unknown = undefined;

    let var5: unknown = undefined;

    let var6: unknown = undefined;

    let var7: unknown = undefined;
    const var8: {
        // 831 obf: bootstrap.ct._ghq
        method_2233: () => unknown;

        // 831 obf: bootstrap.ct._kkq
        method_3592: (arg0: unknown) => void;

        // 831 obf: bootstrap.ct._ghr
        method_2612: () => unknown;

        // 831 obf: bootstrap.ct._kkr
        method_2613: () => unknown;

        // 831 obf: bootstrap.ct._kks
        method_2614: () => unknown;

        // 831 obf: bootstrap.ct._kkt
        method_2615: () => unknown;

        // 831 obf: bootstrap.ct._bfs
        method_339: () => unknown;

        // 831 obf: bootstrap.ct._bft
        method_340: () => unknown;
    } = {
        // 831 obf: bootstrap.ct._ghq
        method_2233() {
            return var1;
        },

        // 831 obf: bootstrap.ct._kkq
        method_3592(arg0: unknown): void {
            var1 = arg0;
        },

        // 831 obf: bootstrap.ct._ghr
        method_2612() {
            return var2;
        },

        // 831 obf: bootstrap.ct._kkr
        method_2613() {
            return var3;
        },

        // 831 obf: bootstrap.ct._kks
        method_2614() {
            return var4;
        },

        // 831 obf: bootstrap.ct._kkt
        method_2615() {
            return var5;
        },

        // 831 obf: bootstrap.ct._bfs
        method_339() {
            return var6;
        },

        // 831 obf: bootstrap.ct._bft
        method_340() {
            return var7;
        }
    };
    if (arg0.field_2107 !== undefined) {
        var1 = arg0.field_2107;
        var2 = arg0.field_4039;
        var3 = arg0.field_4040;
        var4 = arg0.field_4041;
        var5 = arg0.field_4042;
        var6 = arg0.recol_d;
        var7 = arg0.retextureTo;
    } else if (arg0.field_2293 !== undefined && arg0.field_4043 !== undefined) {
        if (arg0.field_4043) {
            var2 = arg0.field_2293.method_2616().slice(0);
        } else {
            var2 = arg0.field_2293.method_2633().slice(0);
        }
        const var9 = arg0.field_2293.method_339();
        if (var9 !== null) {
            var6 = var9.slice(0);
        }
        const var10 = arg0.field_2293.method_340();
        if (var10 !== null) {
            var7 = var10.slice(0);
        }
    } else {
        throw new Error('348 ');
    }

    return var8;
}) as ((arg0: {
    field_2107: unknown;
    field_4039: unknown;
    field_4040: unknown;
    field_4041: unknown;
    field_4042: unknown;
    recol_d: unknown;
    retextureTo: unknown;
    field_2293: {
        method_2616: () => { slice: (arg0: unknown) => unknown };
        method_2633: () => { slice: (arg0: unknown) => unknown };
        method_339: () => { slice: (arg0: unknown) => unknown };
        method_340: () => { slice: (arg0: unknown) => unknown };
    };
    field_4043: boolean;
}) => {
    method_2233: () => unknown;
    method_3592: (arg0: unknown) => void;
    method_2612: () => undefined;
    method_2613: () => undefined;
    method_2614: () => undefined;
    method_2615: () => undefined;
    method_339: () => undefined;
    method_340: () => undefined;
}) & {
    // 831 obf: bootstrap.ct._klb
    method_3590: () => number;

    // 831 obf: bootstrap.ct._kld
    method_3591: () => number;
};
// 831 obf: bootstrap.ct.a
let field_6411 = 1;

// 831 obf: bootstrap.ct._klb
class_81.method_3590 = (): number => field_6411++;
// 831 obf: bootstrap.ct.c
let field_6412 = 1;

// 831 obf: bootstrap.ct._kld
class_81.method_3591 = (): number => field_6412++;
