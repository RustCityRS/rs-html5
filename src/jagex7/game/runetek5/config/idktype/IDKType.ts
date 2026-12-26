import type { ConfigTypeList } from '../ConfigTypeList';
import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Model } from '../../../../graphics/runetek5/model/Model';
import { Js5Archive } from '../Js5Archive';

// 858 obf: bootstrap.bax
// 858 obf: bootstrap.bax.a
export class IDKType {
    // 858 obf: bootstrap.bax._kjm
    static readonly field_1670: number[] = [0, 1, 2, 3, 4, 5, 6, 14];

    // 858 obf: bootstrap.bax._kjo
    static readonly field_1671: number[] = [7, 8, 9, 10, 11, 12, 13, 15];

    // 858 obf: bootstrap.bax._kjf
    readonly getRetexS: () => number[] | null;

    // 858 obf: bootstrap.bax._bfm
    readonly getRetexD: () => number[] | null;

    // 858 obf: bootstrap.bax._bdb
    readonly serialize: () => { myID: number; materialRgba: unknown; textureScale: unknown };

    // 858 obf: bootstrap.bax.decode
    readonly decode: (arg0: Packet) => void;

    // 858 obf: bootstrap.bax._kjg
    readonly areBodyModelsReady: () => boolean;

    // 858 obf: bootstrap.bax._kji
    readonly getBodyModel: () => Model | null;

    // 858 obf: bootstrap.bax._kjk
    readonly areHeadModelsReady: () => boolean;

    // 858 obf: bootstrap.bax._kjl
    readonly getHeadModel: () => Model | null;

    // 858 obf: bootstrap.bax.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._gz
        myID: number;
        // 858 obf: bootstrap._ha
        myList: ConfigTypeList<IDKType>;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('1214 ');
        }
        let method_6562: (arg0: Packet, arg1: number) => void;
        let var2: ConfigTypeList<IDKType>;
        let var3 = -1;

        var3 = arg0.myID;
        var2 = arg0.myList;

        let var4: number[] | null = null;
        const var5 = [-1, -1, -1, -1, -1];
        let var6: number[] | null = null;
        let var7: number[] | null = null;
        let var8: number[] | null = null;
        let var9: number[] | null = null;
        let var10: number[] | null = null;
        this.getRetexS = () => {
            return var9;
        };
        this.getRetexD = () => {
            return var10;
        };
        let var12: number[] | null = null;
        // 858 obf: bootstrap.bax._bdb
        this.serialize = () => {
            return {
                myID: var3,
                materialRgba: (globalThis as typeof globalThis & { field_1672: number }).field_1672,
                texture: (globalThis as typeof globalThis & { texture: number }).texture,
                textureScale: (globalThis as typeof globalThis & { field_1673: number }).field_1673,
                field_1121: (globalThis as typeof globalThis & { field_1121: boolean }).field_1121
            };
        };
        // 858 obf: bootstrap.bax.decode
        this.decode = (arg0: Packet): void => {
            while (true) {
                const var1_2 = arg0.g1();
                if (var1_2 === undefined) {
                    throw new Error('1215 ');
                    break;
                }
                if (var1_2 === 0) {
                    break;
                }
                method_6562(arg0, var1_2);
            }
        };
        method_6562 = (arg0: Packet, arg1: number): void => {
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
                var6 = new Array<number>(var3);
                var7 = new Array<number>(var3);
                for (let var4_2 = 0; var4_2 < var3; var4_2++) {
                    var6[var4_2] = arg0.g2();
                    var7[var4_2] = arg0.g2();
                }
            } else if (arg1 === 41) {
                const var5_2 = arg0.g1();
                var9 = new Array<number>(var5_2);
                var10 = new Array<number>(var5_2);
                for (let var6_2 = 0; var6_2 < var5_2; var6_2++) {
                    var9[var6_2] = arg0.g2s();
                    var10[var6_2] = arg0.g2s();
                }
            } else if (arg1 === 44) {
                const var7_2 = arg0.g2();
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
                const var12_2 = arg0.g2();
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

        this.areBodyModelsReady = (): boolean => {
            if (var4 === null) {
                return true;
            }
            let var1 = true;
            const var2_2 = var2.getJs5ResourceProvider();
            for (let var3 = 0; var3 < var4.length; var3++) {
                if (var2_2.getFile(Js5Archive.JS5_MODELS, var4[var3], 0, Js5FetchPriority.SHARED) === null) {
                    var1 = false;
                }
            }
            return var1;
        };
        this.getBodyModel = () => {
            if (var4 == null) {
                return null;
            }
            const var1 = var2.getJs5ResourceProvider();
            const var2_2 = new Array<Model>(var4.length);
            for (let var3 = 0; var3 < var4.length; var3++) {
                const var4_2 = var1.getFile(Js5Archive.JS5_MODELS, var4[var3], 0, Js5FetchPriority.SHARED);
                if (var4_2 === null) {
                    return null;
                }
                var2_2[var3] = new Model(var4_2);
            }
            for (let var5 = 0; var5 < var4.length; var5++) {
                if (var2_2[var5].getModelVersion() < 13) {
                    var2_2[var5].scaleByPowerOfTwo(2);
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
                var6_2.recolour(var6, var7!);
            }
            if (var9 !== null) {
                var6_2.retexture(var9, var10!);
            }
            return var6_2;
        };
        this.areHeadModelsReady = (): boolean => {
            const var1 = var2.getJs5ResourceProvider();
            let var2_2 = true;
            for (let var3 = 0; var3 < var5.length; var3++) {
                if (var5[var3] != -1 && var1.getFile(Js5Archive.JS5_MODELS, var5[var3], 0, Js5FetchPriority.SHARED) === null) {
                    var2_2 = false;
                }
            }
            return var2_2;
        };
        this.getHeadModel = () => {
            const var1 = var2.getJs5ResourceProvider();
            const var2_2 = new Array<Model>(0);
            for (let var3 = 0; var3 < var5.length; var3++) {
                if (var5[var3] === -1) {
                    continue;
                }
                const var4 = var1.getFile(Js5Archive.JS5_MODELS, var5[var3], 0, Js5FetchPriority.SHARED);
                if (var4 === null) {
                    return null;
                }
                var2_2[var2_2.length] = new Model(var4);
            }
            for (let var5_2 = 0; var5_2 < var2_2.length; var5_2++) {
                if (var2_2[var5_2].getModelVersion() < 13) {
                    var2_2[var5_2].scaleByPowerOfTwo(2);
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
                var6_2.recolour(var6, var7!);
            }
            if (var9 !== null) {
                var6_2.retexture(var9, var10!);
            }
            return var6_2;
        };
    }
}
