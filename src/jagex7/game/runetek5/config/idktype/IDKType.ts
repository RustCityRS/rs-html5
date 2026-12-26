import type { ConfigTypeList } from '../ConfigTypeList';
import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Model } from '../../../../graphics/runetek5/model/Model';
import { Js5Archive } from '../Js5Archive';

// 789 obf: bootstrap.beo
// 789 obf: bootstrap.beo.a
export class IDKType {
    // 789 obf: bootstrap.beo._kay
    static readonly field_1625: number[] = [0, 1, 2, 3, 4, 5, 6, 14];

    // 789 obf: bootstrap.beo._kba
    static readonly field_1626: number[] = [7, 8, 9, 10, 11, 12, 13, 15];

    // 789 obf: bootstrap.beo._kap
    readonly method_1592: () => unknown[] | null;

    // 789 obf: bootstrap.beo._bej
    readonly method_1590: () => unknown[] | null;

    // 789 obf: bootstrap.beo._bch
    readonly serialize;

    // 789 obf: bootstrap.beo.decode
    readonly decode: (arg0: Packet) => void;

    // 789 obf: bootstrap.beo._kaq
    readonly method_1569: () => boolean;

    // 789 obf: bootstrap.beo._kas
    readonly method_1558: () => Model | null;

    // 789 obf: bootstrap.beo._kau
    readonly method_1570: () => boolean;

    // 789 obf: bootstrap.beo._kaw
    readonly method_1560: () => Model | null;

    // 789 obf: bootstrap.beo.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._hc
        myID: number;
        // 789 obf: bootstrap._he
        field_1624: ConfigTypeList<IDKType>;
    }) {
        if (arg0.myID === undefined || arg0.field_1624 === undefined) {
            throw new Error('778 ');
        }
        let var1: ConfigTypeList<IDKType>;
        let var2 = -1;

        var2 = arg0.myID;
        var1 = arg0.field_1624;

        let var3: number[] | null = null;
        const var4 = [-1, -1, -1, -1, -1];
        let var5: unknown[] | null = null;
        let var6: unknown[] | null = null;
        let var7: number[] | null = null;
        let var8: unknown[] | null = null;
        let var9: unknown[] | null = null;
        let var10: number[] | null = null;
        const method_7675 = (arg0: Packet, arg1: number): void => {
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
                    var5[var4_2] = arg0.method_46();
                    var6[var4_2] = arg0.method_46();
                }
            } else if (arg1 === 41) {
                const var5_2 = arg0.g1();
                var8 = new Array<unknown>(var5_2);
                var9 = new Array<unknown>(var5_2);
                for (let var6_2 = 0; var6_2 < var5_2; var6_2++) {
                    var8[var6_2] = arg0.method_292();
                    var9[var6_2] = arg0.method_292();
                }
            } else if (arg1 === 44) {
                const var7_2 = arg0.method_46();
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
                const var12 = arg0.method_46();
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
        this.method_1592 = () => {
            return var8;
        };
        this.method_1590 = () => {
            return var9;
        };
        this.serialize = () => {
            return {
                myID: var2,
                materialRgba: (globalThis as typeof globalThis & { field_1627: number }).field_1627,
                texture: (globalThis as typeof globalThis & { texture: number }).texture,
                textureScale: (globalThis as typeof globalThis & { field_1628: number }).field_1628,
                field_1629: (globalThis as typeof globalThis & { field_1629: boolean }).field_1629
            };
        };
        this.decode = (arg0: Packet): void => {
            while (true) {
                const var1 = arg0.g1();
                if (var1 === undefined) {
                    throw new Error('779 ');
                    break;
                }
                if (var1 === 0) {
                    break;
                }
                method_7675(arg0, var1);
            }
        };
        this.method_1569 = (): boolean => {
            if (var3 === null) {
                return true;
            }
            let var1_2 = true;
            const var2 = var1.method_1591();
            for (let var3_2 = 0; var3_2 < var3.length; var3_2++) {
                if (var2.getFile(Js5Archive.field_277, var3[var3_2], 0, Js5FetchPriority.field_210) === null) {
                    var1_2 = false;
                }
            }
            return var1_2;
        };
        this.method_1558 = () => {
            if (var3 == null) {
                return null;
            }
            const var1_2 = var1.method_1591();
            const var2 = new Array<Model>(var3.length);
            for (let var3_2 = 0; var3_2 < var3.length; var3_2++) {
                const var4 = var1_2.getFile(Js5Archive.field_277, var3[var3_2], 0, Js5FetchPriority.field_210);
                if (var4 === null) {
                    return null;
                }
                var2[var3_2] = new Model(var4);
            }
            for (let var5_2 = 0; var5_2 < var3.length; var5_2++) {
                if (var2[var5_2].method_1470() < 13) {
                    var2[var5_2].method_1474(2);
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
                (var6_2.method_1476 as ((arg0: number[], arg1: typeof var6) => void) & typeof var6_2.method_1476)(var5 as number[], var6);
            }
            if (var8 !== null) {
                (var6_2.method_1478 as ((arg0: number[], arg1: typeof var9) => undefined) & typeof var6_2.method_1478)(
                    var8 as number[],
                    var9
                );
            }
            return var6_2;
        };
        this.method_1570 = (): boolean => {
            const var1_2 = var1.method_1591();
            let var2 = true;
            for (let var3 = 0; var3 < var4.length; var3++) {
                if (var4[var3] != -1 && var1_2.getFile(Js5Archive.field_277, var4[var3], 0, Js5FetchPriority.field_210) === null) {
                    var2 = false;
                }
            }
            return var2;
        };
        this.method_1560 = () => {
            const var1_2 = var1.method_1591();
            const var2 = new Array<Model>(0);
            for (let var3 = 0; var3 < var4.length; var3++) {
                if (var4[var3] === -1) {
                    continue;
                }
                const var4_2 = var1_2.getFile(Js5Archive.field_277, var4[var3], 0, Js5FetchPriority.field_210);
                if (var4_2 === null) {
                    return null;
                }
                var2[var2.length] = new Model(var4_2);
            }
            for (let var5_2 = 0; var5_2 < var2.length; var5_2++) {
                if (var2[var5_2].method_1470() < 13) {
                    var2[var5_2].method_1474(2);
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
                (var6_2.method_1476 as ((arg0: number[], arg1: typeof var6) => void) & typeof var6_2.method_1476)(var5 as number[], var6);
            }
            if (var8 !== null) {
                (var6_2.method_1478 as ((arg0: number[], arg1: typeof var9) => undefined) & typeof var6_2.method_1478)(
                    var8 as number[],
                    var9
                );
            }
            return var6_2;
        };
    }
}
