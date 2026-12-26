import type { ConfigTypeList } from '../ConfigTypeList';
import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Model } from '../../../../graphics/runetek5/model/Model';
import { Js5Archive } from '../Js5Archive';

// 783 obf: bootstrap.mq
// 783 obf: bootstrap.mq.a
export class IDKType {
    // 783 obf: bootstrap.mq._jyf
    static readonly field_2877: number[] = [0, 1, 2, 3, 4, 5, 6, 14];

    // 783 obf: bootstrap.mq._jyg
    static readonly field_2878: number[] = [7, 8, 9, 10, 11, 12, 13, 15];

    // 783 obf: bootstrap.mq._jxy
    readonly method_1790: () => unknown[] | null;

    // 783 obf: bootstrap.mq._beo
    readonly method_1784: () => unknown[] | null;

    // 783 obf: bootstrap.mq._bcp
    readonly serialize;

    // 783 obf: bootstrap.mq.decode
    readonly decode: (arg0: Packet) => void;

    // 783 obf: bootstrap.mq._jxz
    readonly method_2451: () => boolean;

    // 783 obf: bootstrap.mq._jyb
    readonly method_1887: () => Model | null;

    // 783 obf: bootstrap.mq._jyc
    readonly method_2452: () => boolean;

    // 783 obf: bootstrap.mq._jye
    readonly method_1889: () => Model | null;

    // 783 obf: bootstrap.mq.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._ha
        myID: number;
        // 783 obf: bootstrap._hc
        field_169: ConfigTypeList<IDKType>;
    }) {
        if (arg0.myID === undefined || arg0.field_169 === undefined) {
            throw new Error('1240 ');
        }
        let var1: ConfigTypeList<IDKType>;
        let var2 = -1;

        var2 = arg0.myID;
        var1 = arg0.field_169;

        let var3: number[] | null = null;
        const var4 = [-1, -1, -1, -1, -1];
        let var5: unknown[] | null = null;
        let var6: unknown[] | null = null;
        let var7: number[] | null = null;
        let var8: unknown[] | null = null;
        let var9: unknown[] | null = null;
        let var10: number[] | null = null;
        const method_7587 = (arg0: Packet, arg1: number): void => {
            if (arg1 === 1) {
                arg0.g1();
            } else if (arg1 === 2) {
                const var1 = arg0.g1();
                var3 = new Array<number>(var1);
                for (let var2 = 0; var2 < var1; var2++) {
                    var3[var2] = arg0.gSmart2or4null();
                }
            } else if (arg1 === 40) {
                const var3_2 = arg0.g1();
                var5 = new Array<unknown>(var3_2);
                var6 = new Array<unknown>(var3_2);
                for (let var4_2 = 0; var4_2 < var3_2; var4_2++) {
                    var5[var4_2] = arg0.method_171();
                    var6[var4_2] = arg0.method_171();
                }
            } else if (arg1 === 41) {
                const var5_2 = arg0.g1();
                var8 = new Array<unknown>(var5_2);
                var9 = new Array<unknown>(var5_2);
                for (let var6_2 = 0; var6_2 < var5_2; var6_2++) {
                    var8[var6_2] = arg0.method_188();
                    var9[var6_2] = arg0.method_188();
                }
            } else if (arg1 === 44) {
                const var7_2 = arg0.method_171();
                let var8_2 = 0;
                for (let var9_2 = var7_2; var9_2 > 0; var9_2 = var9_2 >> 1) {
                    var8_2++;
                }
                var7 = new Array<number>(var8_2);
                let var10_2 = 0;
                for (let var11 = 0; var11 < var8_2; var11++) {
                    if ((var7_2 & (1 << var11)) > 0) {
                        var7[var11] = var10_2++;
                    } else {
                        var7[var11] = -1;
                    }
                }
            } else if (arg1 === 45) {
                const var12 = arg0.method_171();
                let var13 = 0;
                for (let var14 = var12; var14 > 0; var14 = var14 >> 1) {
                    var13++;
                }
                var10 = new Array<number>(var13);
                let var15 = 0;
                for (let var16 = 0; var16 < var13; var16++) {
                    if ((var12 & (1 << var16)) > 0) {
                        var10[var16] = var15++;
                    } else {
                        var10[var16] = -1;
                    }
                }
            } else if (arg1 >= 60 && arg1 < 65) {
                var4[arg1 - 60] = arg0.gSmart2or4null();
            }
        };
        this.method_1790 = () => {
            return var8;
        };
        this.method_1784 = () => {
            return var9;
        };
        this.serialize = () => {
            return {
                myID: var2,
                materialRgba: (globalThis as typeof globalThis & { field_2879: number }).field_2879,
                texture: (globalThis as typeof globalThis & { texture: number }).texture,
                textureScale: (globalThis as typeof globalThis & { field_2880: number }).field_2880,
                field_2342: (globalThis as typeof globalThis & { field_2342: boolean }).field_2342
            };
        };
        this.decode = (arg0: Packet): void => {
            while (true) {
                const var1 = arg0.g1();
                if (var1 === undefined) {
                    throw new Error('1241 ');
                    break;
                }
                if (var1 === 0) {
                    break;
                }
                method_7587(arg0, var1);
            }
        };
        this.method_2451 = (): boolean => {
            if (var3 === null) {
                return true;
            }
            let var1_2 = true;
            const var2 = var1.method_1844();
            for (let var3_2 = 0; var3_2 < var3.length; var3_2++) {
                if (var2.getFile(Js5Archive.field_996, var3[var3_2], 0, Js5FetchPriority.field_393) === null) {
                    var1_2 = false;
                }
            }
            return var1_2;
        };
        this.method_1887 = () => {
            if (var3 == null) {
                return null;
            }
            const var1_2 = var1.method_1844();
            const var2 = new Array<Model>(var3.length);
            for (let var3_2 = 0; var3_2 < var3.length; var3_2++) {
                const var4 = var1_2.getFile(Js5Archive.field_996, var3[var3_2], 0, Js5FetchPriority.field_393);
                if (var4 === null) {
                    return null;
                }
                var2[var3_2] = new Model(var4);
            }
            for (let var5_2 = 0; var5_2 < var3.length; var5_2++) {
                if (var2[var5_2].method_1819() < 13) {
                    var2[var5_2].method_1823(2);
                }
            }
            let var6_2: Model | null = null;
            if (var2.length === 1) {
                var6_2 = var2[0];
            } else {
                var6_2 = new Model(undefined, var2);
            }
            if (var6_2 === null) {
                return null;
            }
            if (var5 !== undefined && var5 !== null) {
                (var6_2.method_1825 as ((arg0: number[], arg1: typeof var6) => void) & typeof var6_2.method_1825)(var5 as number[], var6);
            }
            if (var8 !== null) {
                (var6_2.method_1827 as ((arg0: number[], arg1: typeof var9) => undefined) & typeof var6_2.method_1827)(
                    var8 as number[],
                    var9
                );
            }
            return var6_2;
        };
        this.method_2452 = (): boolean => {
            const var1_2 = var1.method_1844();
            let var2 = true;
            for (let var3 = 0; var3 < var4.length; var3++) {
                if (var4[var3] != -1 && var1_2.getFile(Js5Archive.field_996, var4[var3], 0, Js5FetchPriority.field_393) === null) {
                    var2 = false;
                }
            }
            return var2;
        };
        this.method_1889 = () => {
            const var1_2 = var1.method_1844();
            const var2 = new Array<Model>(0);
            for (let var3 = 0; var3 < var4.length; var3++) {
                if (var4[var3] === -1) {
                    continue;
                }
                const var4_2 = var1_2.getFile(Js5Archive.field_996, var4[var3], 0, Js5FetchPriority.field_393);
                if (var4_2 === null) {
                    return null;
                }
                var2[var2.length] = new Model(var4_2);
            }
            for (let var5_2 = 0; var5_2 < var2.length; var5_2++) {
                if (var2[var5_2].method_1819() < 13) {
                    var2[var5_2].method_1823(2);
                }
            }
            let var6_2: Model | null = null;
            if (var2.length === 1) {
                var6_2 = var2[0];
            } else {
                var6_2 = new Model(undefined, var2);
            }
            if (var6_2 === null) {
                return null;
            }
            if (var5 !== undefined && var5 !== null) {
                (var6_2.method_1825 as ((arg0: number[], arg1: typeof var6) => void) & typeof var6_2.method_1825)(var5 as number[], var6);
            }
            if (var8 !== null) {
                (var6_2.method_1827 as ((arg0: number[], arg1: typeof var9) => undefined) & typeof var6_2.method_1827)(
                    var8 as number[],
                    var9
                );
            }
            return var6_2;
        };
    }
}
