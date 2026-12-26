import type { ConfigTypeList } from '../ConfigTypeList';
import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Model } from '../../../../graphics/runetek5/model/Model';
import { Js5Archive } from '../Js5Archive';

// 854 obf: bootstrap.ie
// 854 obf: bootstrap.ie.a
export class IDKType {
    // 854 obf: bootstrap.ie._kiy
    static readonly field_3598: number[] = [0, 1, 2, 3, 4, 5, 6, 14];

    // 854 obf: bootstrap.ie._kiz
    static readonly field_3599: number[] = [7, 8, 9, 10, 11, 12, 13, 15];

    // 854 obf: bootstrap.ie._kip
    readonly method_2012: () => unknown[] | null;

    // 854 obf: bootstrap.ie._bev
    readonly method_2009: () => unknown[] | null;

    // 854 obf: bootstrap.ie._bcw
    readonly serialize: () => { myID: number; materialRgba: unknown; textureScale: unknown };

    // 854 obf: bootstrap.ie.decode
    readonly decode: (arg0: Packet) => void;

    // 854 obf: bootstrap.ie._kir
    readonly method_2235: () => boolean;

    // 854 obf: bootstrap.ie._kis
    readonly method_2063: () => Model | null;

    // 854 obf: bootstrap.ie._kiu
    readonly method_3305: () => boolean;

    // 854 obf: bootstrap.ie._kiw
    readonly method_2065: () => Model | null;

    // 854 obf: bootstrap.ie.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._hh
        myID: number;
        // 854 obf: bootstrap._hj
        myList: ConfigTypeList<IDKType>;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('1350 ');
        }
        let method_7899: (arg0: Packet, arg1: number) => void;
        let var2: ConfigTypeList<IDKType>;
        let var3 = -1;

        var3 = arg0.myID;
        var2 = arg0.myList;

        let var4: number[] | null = null;
        const var5 = [-1, -1, -1, -1, -1];
        let var6: unknown[] | null = null;
        let var7: unknown[] | null = null;
        let var8: number[] | null = null;
        let var9: unknown[] | null = null;
        let var10: unknown[] | null = null;
        this.method_2012 = () => {
            return var9;
        };
        this.method_2009 = () => {
            return var10;
        };
        let var12: number[] | null = null;
        // 854 obf: bootstrap.ie._bcw
        this.serialize = () => {
            return {
                myID: var3,
                materialRgba: (globalThis as typeof globalThis & { field_3600: number }).field_3600,
                texture: (globalThis as typeof globalThis & { texture: number }).texture,
                textureScale: (globalThis as typeof globalThis & { field_3601: number }).field_3601,
                field_1742: (globalThis as typeof globalThis & { field_1742: boolean }).field_1742
            };
        };
        // 854 obf: bootstrap.ie.decode
        this.decode = (arg0: Packet): void => {
            while (true) {
                const var1_2 = arg0.g1();
                if (var1_2 === undefined) {
                    throw new Error('1351 ');
                    break;
                }
                if (var1_2 === 0) {
                    break;
                }
                method_7899(arg0, var1_2);
            }
        };
        method_7899 = (arg0: Packet, arg1: number): void => {
            if (arg1 === 1) {
                arg0.g1();
            } else if (arg1 === 2) {
                const var1 = arg0.g1();
                var4 = new Array<number>(var1);
                for (let var2 = 0; var2 < var1; var2++) {
                    var4[var2] = arg0.gSmart2or4null();
                }
            } else if (arg1 === 40) {
                const var3 = arg0.g1();
                var6 = new Array<unknown>(var3);
                var7 = new Array<unknown>(var3);
                for (let var4_2 = 0; var4_2 < var3; var4_2++) {
                    var6[var4_2] = arg0.method_112();
                    var7[var4_2] = arg0.method_112();
                }
            } else if (arg1 === 41) {
                const var5_2 = arg0.g1();
                var9 = new Array<unknown>(var5_2);
                var10 = new Array<unknown>(var5_2);
                for (let var6_2 = 0; var6_2 < var5_2; var6_2++) {
                    var9[var6_2] = arg0.method_163();
                    var10[var6_2] = arg0.method_163();
                }
            } else if (arg1 === 44) {
                const var7_2 = arg0.method_112();
                let var8_2 = 0;
                for (let var9_2 = var7_2; var9_2 > 0; var9_2 = var9_2 >> 1) {
                    var8_2++;
                }
                var8 = new Array<number>(var8_2);
                let var10_2 = 0;
                for (let var11 = 0; var11 < var8_2; var11++) {
                    if ((var7_2 & (1 << var11)) > 0) {
                        var8[var11] = var10_2++;
                    } else {
                        var8[var11] = -1;
                    }
                }
            } else if (arg1 === 45) {
                const var12_2 = arg0.method_112();
                let var13 = 0;
                for (let var14 = var12_2; var14 > 0; var14 = var14 >> 1) {
                    var13++;
                }
                var12 = new Array<number>(var13);
                let var15 = 0;
                for (let var16 = 0; var16 < var13; var16++) {
                    if ((var12_2 & (1 << var16)) > 0) {
                        var12[var16] = var15++;
                    } else {
                        var12[var16] = -1;
                    }
                }
            } else if (arg1 >= 60 && arg1 < 65) {
                var5[arg1 - 60] = arg0.gSmart2or4null();
            }
        };

        this.method_2235 = (): boolean => {
            if (var4 === null) {
                return true;
            }
            let var1 = true;
            const var2_2 = var2.method_2026();
            for (let var3 = 0; var3 < var4.length; var3++) {
                if (var2_2.getFile(Js5Archive.field_655, var4[var3], 0, Js5FetchPriority.field_463) === null) {
                    var1 = false;
                }
            }
            return var1;
        };
        this.method_2063 = () => {
            if (var4 == null) {
                return null;
            }
            const var1 = var2.method_2026();
            const var2_2 = new Array<Model>(var4.length);
            for (let var3 = 0; var3 < var4.length; var3++) {
                const var4_2 = var1.getFile(Js5Archive.field_655, var4[var3], 0, Js5FetchPriority.field_463);
                if (var4_2 === null) {
                    return null;
                }
                var2_2[var3] = new Model(var4_2);
            }
            for (let var5 = 0; var5 < var4.length; var5++) {
                if (var2_2[var5].method_1742() < 13) {
                    var2_2[var5].method_1745(2);
                }
            }
            let var6_2: Model | null = null;
            if (var2_2.length === 1) {
                var6_2 = var2_2[0];
            } else {
                var6_2 = new Model(undefined, var2_2);
            }
            if (var6_2 === null) {
                return null;
            }
            if (var6 !== undefined && var6 !== null) {
                (var6_2.method_1747 as ((arg0: number[], arg1: typeof var7) => void) & typeof var6_2.method_1747)(var6 as number[], var7);
            }
            if (var9 !== null) {
                (var6_2.method_1749 as ((arg0: number[], arg1: typeof var10) => undefined) & typeof var6_2.method_1749)(
                    var9 as number[],
                    var10
                );
            }
            return var6_2;
        };
        this.method_3305 = (): boolean => {
            const var1 = var2.method_2026();
            let var2_2 = true;
            for (let var3 = 0; var3 < var5.length; var3++) {
                if (var5[var3] != -1 && var1.getFile(Js5Archive.field_655, var5[var3], 0, Js5FetchPriority.field_463) === null) {
                    var2_2 = false;
                }
            }
            return var2_2;
        };
        this.method_2065 = () => {
            const var1 = var2.method_2026();
            const var2_2 = new Array<Model>(0);
            for (let var3 = 0; var3 < var5.length; var3++) {
                if (var5[var3] === -1) {
                    continue;
                }
                const var4 = var1.getFile(Js5Archive.field_655, var5[var3], 0, Js5FetchPriority.field_463);
                if (var4 === null) {
                    return null;
                }
                var2_2[var2_2.length] = new Model(var4);
            }
            for (let var5_2 = 0; var5_2 < var2_2.length; var5_2++) {
                if (var2_2[var5_2].method_1742() < 13) {
                    var2_2[var5_2].method_1745(2);
                }
            }
            let var6_2: Model | null = null;
            if (var2_2.length === 1) {
                var6_2 = var2_2[0];
            } else {
                var6_2 = new Model(undefined, var2_2);
            }
            if (var6_2 === null) {
                return null;
            }
            if (var6 !== undefined && var6 !== null) {
                (var6_2.method_1747 as ((arg0: number[], arg1: typeof var7) => void) & typeof var6_2.method_1747)(var6 as number[], var7);
            }
            if (var9 !== null) {
                (var6_2.method_1749 as ((arg0: number[], arg1: typeof var10) => undefined) & typeof var6_2.method_1749)(
                    var9 as number[],
                    var10
                );
            }
            return var6_2;
        };
    }
}
