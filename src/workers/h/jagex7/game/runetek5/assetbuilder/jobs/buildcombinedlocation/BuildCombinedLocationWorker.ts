import type { AssetTransferBuffer } from '../../AssetTransferBuffer';
import { MapConstants } from '../../../../../constants/MapConstants';
import { quat4 } from '../../../../../glMatrix/quat4';
import { vec3 } from '../../../../../glMatrix/vec3';
import { PointLightConstants } from '../../../../../graphics/runetek7/lighting/PointLightConstants';
import { HillChange } from '../../../../../graphics/runetek7/model/HillChange';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { LocShape } from '../../../config/loctype/LocShape';
import { LODLevel } from '../../../lod/LODLevel';

// 855 obf: h.erc.d
const field_9758 = {};
// 855 obf: h.erc.c
const field_9759 = quat4.create();
// 855 obf: h.erc.b
const field_9760 = vec3.create();
// 855 obf: h.erc.a
const field_9761 = new Float32Array([0, 1, 0]);

// 855 obf: h.erc
export class BuildCombinedLocationWorker {
    // 855 obf: h.erc._rhr
    field_9176!: {
        field_9148: boolean;
        field_9149: unknown;
        hardShadows$0: unknown;
        field_9150: unknown;
        field_9151: number[];
        level: number;
        field_9152: number;
        field_9153: number;
        active: unknown;
        bgsound: number;
        field_9117: number;
        field_9118: number;
        field_9119: number;
        field_9120: unknown;
        field_9121: unknown;
        field_9122: unknown;
        field_9123: unknown;
        field_9124: unknown;
        field_9125: unknown;
        field_9126: unknown;
        field_9127: unknown;
        field_9128: unknown;
        field_9129: unknown;
        bgsound_random: { length: number };
        bgsound_mindelay: unknown;
        bgsound_maxdelay: unknown;
        field_9130: unknown;
        field_9131: unknown;
        field_9132: unknown;
        field_9133: unknown;
    }[];
    // 855 obf: h.erc._rjf
    field_9177!: ModelRT7[];
    // 855 obf: h.erc._czf
    field_9178: number;
    // 855 obf: h.erc.name
    name!: string;

    // 855 obf: h.erc.<init>
    constructor(arg0: AssetTransferBuffer) {
        this.field_9178 = LODLevel.NONE;
        this.method_6973(arg0);
    }

    // 855 obf: h.erc._cwf
    method_6973(arg0: AssetTransferBuffer): void {
        this.field_9178 = arg0.g1();
        const var1 = arg0.g2();
        this.field_9176 = new Array<{
            // 855 obf: h._rjj
            field_9148: boolean;
            // 855 obf: h._rig
            field_9149: unknown;
            // 855 obf: h._xe
            hardShadows$0: unknown;
            // 855 obf: h._dbh
            field_9150: unknown;
            // 855 obf: h._rin
            field_9151: number[];
            // 855 obf: h.level
            level: number;
            // 855 obf: h._dau
            field_9152: number;
            // 855 obf: h._cvr
            field_9153: number;
            // 855 obf: h._internal_dbc
            active: unknown;
            // 855 obf: h._rip
            bgsound: number;
            // 855 obf: h._ric
            field_9117: number;
            // 855 obf: h._rhy
            field_9118: number;
            // 855 obf: h._rie
            field_9119: number;
            // 855 obf: h._czw
            field_9120: unknown;
            // 855 obf: h._czy
            field_9121: unknown;
            // 855 obf: h._daa
            field_9122: unknown;
            // 855 obf: h._dac
            field_9123: unknown;
            // 855 obf: h._dad
            field_9124: unknown;
            // 855 obf: h._riq
            field_9125: unknown;
            // 855 obf: h._rir
            field_9126: unknown;
            // 855 obf: h._ris
            field_9127: unknown;
            // 855 obf: h._riu
            field_9128: unknown;
            // 855 obf: h._riw
            field_9129: unknown;
            // 855 obf: h._dan
            bgsound_random: { length: number };
            // 855 obf: h._dao
            bgsound_mindelay: unknown;
            // 855 obf: h._daq
            bgsound_maxdelay: unknown;
            // 855 obf: h._riy
            field_9130: unknown;
            // 855 obf: h._rja
            field_9131: unknown;
            // 855 obf: h._rjc
            field_9132: unknown;
            // 855 obf: h._rje
            field_9133: unknown;
        }>(var1);
        for (let var2 = 0; var2 < var1; var2++) {
            const var3 = (this.field_9176[var2] = {} as {
                field_9148: boolean;
                field_9149: boolean;
                hardShadows$0: boolean;
                field_9150: boolean;
                field_9151: number[];
                level: number;
                field_9152: number;
                field_9153: number;
                active: boolean;
                bgsound: number;
                field_9117: number;
                field_9118: number;
                field_9119: number;
                field_9120: number;
                field_9121: number;
                field_9122: number;
                field_9123: number;
                field_9124: number;
                field_9125: number;
                field_9126: number;
                field_9127: number;
                field_9128: number;
                field_9129: number;
                bgsound_random: { length: number };
                bgsound_mindelay: number;
                bgsound_maxdelay: number;
                field_9130: number;
                field_9131: number;
                field_9132: number;
                field_9133: number;
            });
            (var3 as typeof var3 & { field_9135: number }).field_9135 = arg0.g4();
            var3.level = arg0.g1();
            var3.field_9152 = arg0.g1();
            (var3 as typeof var3 & { field_9158: number }).field_9158 = arg0.g1();
            (var3 as typeof var3 & { field_9159: number }).field_9159 = arg0.g1();
            (var3 as typeof var3 & { field_9163: number }).field_9163 = arg0.g2s();
            var3.field_9118 = arg0.g2s();
            (var3 as typeof var3 & { field_9164: number }).field_9164 = arg0.g2s();
            (var3 as typeof var3 & { field_9165: number }).field_9165 = arg0.g2s();
            (var3 as typeof var3 & { tileX$0: number }).tileX$0 = arg0.g2();
            (var3 as typeof var3 & { tileZ$0: number }).tileZ$0 = arg0.g2();
            var3.field_9117 = arg0.g3();
            var3.field_9119 = arg0.g3();
            (var3 as typeof var3 & { field_9136: number }).field_9136 = arg0.g2();
            (var3 as typeof var3 & { field_9137: number }).field_9137 = arg0.g2();
            (var3 as typeof var3 & { field_9166: number }).field_9166 = arg0.g2();
            (var3 as typeof var3 & { shape: number }).shape = arg0.g1();
            (var3 as typeof var3 & { angle: number }).angle = arg0.g1();
            (var3 as typeof var3 & { field_9179: boolean }).field_9179 = arg0.g1() === 1;
            var3.field_9150 = !(var3 as typeof var3 & { field_9179: unknown }).field_9179;
            var3.field_9153 = arg0.g1s();
            if (var3.field_9153 === -1) {
                (var3.field_9153 as number | undefined) = undefined;
            }
            var3.active = arg0.g1() === 1;
            var3.field_9149 = arg0.g1() === 1;
            var3.hardShadows$0 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_9134: boolean }).field_9134 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_9157: boolean }).field_9157 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_9171: number }).field_9171 = arg0.g1();
            (var3 as typeof var3 & { hillchange_mode: number }).hillchange_mode = arg0.g1();
            (var3 as typeof var3 & { hillchange_value: number }).hillchange_value = arg0.g2s();
            (var3 as typeof var3 & { field_9162: boolean }).field_9162 = arg0.g1() === 1;
            if (arg0.g1() === 1) {
                (var3 as typeof var3 & { field_9138: unknown }).field_9138 = {};
                (var3 as typeof var3 & { field_9138: { field_9139: Int32Array<ArrayBufferLike>[] } }).field_9138.field_9139 =
                    new Array<Int32Array>(arg0.g1());
                const var4 = arg0.g1();
                for (
                    let var5 = 0;
                    var5 < (var3 as typeof var3 & { field_9138: { field_9139: { length: number } } }).field_9138.field_9139.length;
                    var5++
                ) {
                    (var3 as typeof var3 & { field_9138: { field_9139: Int32Array<ArrayBuffer>[] } }).field_9138.field_9139[var5] =
                        new Int32Array(var4);
                    for (let var6 = 0; var6 < var4; var6++) {
                        (var3 as typeof var3 & { field_9138: { field_9139: number[][] } }).field_9138.field_9139[var5][var6] = arg0.g2s();
                    }
                }
            }
            if (arg0.g1() === 1) {
                if ((var3 as typeof var3 & { field_9138: unknown }).field_9138 === undefined) {
                    (var3 as typeof var3 & { field_9138: unknown }).field_9138 = {};
                }
                (var3 as typeof var3 & { field_9138: { field_9140: Int32Array<ArrayBufferLike>[] } }).field_9138.field_9140 =
                    new Array<Int32Array>(arg0.g1());
                const var7 = arg0.g1();
                for (
                    let var8 = 0;
                    var8 < (var3 as typeof var3 & { field_9138: { field_9140: { length: number } } }).field_9138.field_9140.length;
                    var8++
                ) {
                    (var3 as typeof var3 & { field_9138: { field_9140: Int32Array<ArrayBuffer>[] } }).field_9138.field_9140[var8] =
                        new Int32Array(var7);
                    for (let var9 = 0; var9 < var7; var9++) {
                        (var3 as typeof var3 & { field_9138: { field_9140: number[][] } }).field_9138.field_9140[var8][var9] = arg0.g2s();
                    }
                }
            }
            (var3 as typeof var3 & { field_9160: number }).field_9160 = arg0.g2();
            (var3 as typeof var3 & { field_9161: boolean }).field_9161 = arg0.g1() === 1;
            const var10 = arg0.g1();
            if (var10 > 0) {
                var3.field_9151 = new Array<number>(var10);
                for (let var11 = 0; var11 < var10; var11++) {
                    var3.field_9151[var11] = arg0.g2();
                }
            }
            var3.field_9120 = arg0.g2();
            var3.field_9121 = arg0.g2();
            var3.bgsound = arg0.g2();
            var3.field_9125 = arg0.g1();
            var3.field_9122 = arg0.g2();
            var3.field_9123 = arg0.g2();
            var3.field_9124 = arg0.g2();
            var3.field_9126 = arg0.g1();
            var3.field_9127 = arg0.g2();
            var3.field_9128 = arg0.g2();
            var3.field_9129 = arg0.gFloat();
            const var12 = arg0.g1();
            if (var12 > 0) {
                var3.bgsound_random = new Int32Array(var12);
                for (let var13 = 0; var13 < var12; var13++) {
                    (var3 as typeof var3 & { bgsound_random: number[] }).bgsound_random[var13] = arg0.g2();
                }
                var3.bgsound_mindelay = arg0.g3();
                var3.bgsound_maxdelay = arg0.g3();
                (var3 as typeof var3 & { field_9180: number }).field_9180 = arg0.g1();
                var3.field_9130 = arg0.g1();
                var3.field_9131 = arg0.g2();
                var3.field_9132 = arg0.g2();
                var3.field_9133 = arg0.gFloat();
            }
        }
        const var14 = arg0.g2();
        this.field_9177 = new Array<ModelRT7>(var14);
        for (let var15 = 0; var15 < var14; var15++) {
            const var16 = arg0.g4();
            this.field_9177[var16] = new ModelRT7(
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                arg0
            );
        }
        {
            this.name = '';
        }
    }

    // 855 obf: h.erc._cwq
    method_6974(arg0?: unknown, arg1?: unknown, arg2?: unknown): void {}

    // 855 obf: h.erc._cws
    method_6975(arg0?: unknown, arg1?: unknown): void {}

    // 855 obf: h.erc._qf
    service(arg0?: unknown, arg1?: unknown): boolean {
        return true;
    }

    // 855 obf: h.erc._rjh
    method_6976(arg0: {
        // 855 obf: h._cvs
        shape: number;
        // 855 obf: h._cvv
        field_9134: unknown;
        // 855 obf: h._bfl
        field_9135: number;
    }): number {
        return arg0.shape | ((arg0.field_9134 ? 1 : 0) << 8) | (arg0.field_9135 << 9);
    }

    // 855 obf: h.erc._cwu
    serializeForTransfer(arg0: AssetTransferBuffer): void {
        const var1 = new Array<{
            // 855 obf: h.level
            level: number;
            // 855 obf: h._dau
            field_9152: number;
            // 855 obf: h._cvr
            field_9153: number;
            // 855 obf: h._hcj
            field_8919: number;
            // 855 obf: h._hcl
            field_8920: number;
            // 855 obf: h._pmf
            field_9154: unknown;
            // 855 obf: h._pmg
            field_9155: unknown;
            // 855 obf: h._xe
            hardShadows$0: unknown;
            // 855 obf: h._dbh
            field_9150: unknown;
            // 855 obf: h._rin
            field_9151: number[];
            // 855 obf: h._cab
            faceCount: number;
            // 855 obf: h._cvg
            field_9156: {
                field_9157: unknown;
                level: number;
                field_9158: number;
                field_9159: number;
                angle: number;
                shape: number;
                inRemoveRoofArea: unknown;
                field_9148: boolean;
                field_9160: number;
                field_9161: unknown;
                field_9162: boolean;
                hillchange_mode: number;
                field_9138: unknown;
                field_9163: number;
                field_9118: number;
                field_9164: number;
                field_9165: number;
                field_9152: number;
                field_9153: number;
                field_9166: number;
                tileX$0: number;
                tileZ$0: number;
                field_9136: number;
                field_9137: number;
                active: unknown;
                field_9135: number;
                field_9150: unknown;
            }[];
            // 855 obf: h._pmi
            field_9167: {
                field_9141: number;
                field_9142: Float32Array;
                field_9120: unknown;
                field_9121: unknown;
                field_9122: unknown;
                field_9123: unknown;
                field_9124: unknown;
                field_9143: unknown;
                field_9144: unknown;
                field_9145: unknown;
                field_9146: unknown;
                field_9147: unknown;
            }[];
            // 855 obf: h._pmj
            field_9168: {
                bgsound_random: unknown;
                bgsound_mindelay: unknown;
                bgsound_maxdelay: unknown;
                field_9142: Float32Array;
                field_9120: unknown;
                field_9121: unknown;
                field_9122: unknown;
                field_9123: unknown;
                field_9124: unknown;
                field_9143: unknown;
                field_9144: unknown;
                field_9145: unknown;
                field_9146: unknown;
                field_9147: unknown;
            }[];
            // 855 obf: h._rjl
            field_9169: number;
            // 855 obf: h._rjm
            field_9170: number;
        }>(0);
        const var2 = new Array<{
            // 855 obf: h._hph
            field_9162: boolean;
            // 855 obf: h._ngb
            hillchange_mode: number;
            // 855 obf: h._nfw
            field_9138: unknown;
            // 855 obf: h._cvu
            angle: number;
            // 855 obf: h.level
            level: number;
            // 855 obf: h._cvr
            field_9153: number;
            // 855 obf: h._bfl
            field_9135: number;
            // 855 obf: h._dbh
            field_9150: unknown;
            // 855 obf: h._cvs
            shape: number;
            // 855 obf: h._cvv
            field_9134: unknown;
            // 855 obf: h._cvp
            field_9160: number;
            // 855 obf: h._cvz
            field_9161: unknown;
            // 855 obf: h._dbe
            tileX$0: number;
            // 855 obf: h._dbg
            tileZ$0: number;
            // 855 obf: h._hoe
            field_9171: number;
            // 855 obf: h._rin
            field_9151: number[];
        }>(0);
        for (let var3 = 0; var3 < this.field_9176.length; var3++) {
            const var4 = this.field_9176[var3];
            const var5 = (this.method_6976 as ((arg0: typeof var4) => number) & typeof this.method_6976)(var4);
            const var6 = this.field_9177[var5];
            if (var6 === undefined) {
                throw new Error('2870 ');
            }
            const var7 = var6.method_6886()!.getPrimaryTextureAtlasID();
            const var8 = var6.method_6886()!.getSecondaryTextureAtlasID();
            let var9 = 0;
            let var10 = false;
            const var11 = var6.method_6887();
            for (let var12 = 0; var12 < var11!.length; var12++) {
                if ((var11![var12] as NonNullable<typeof var11>[number] & { field_8998: unknown }).field_8998) {
                    var10 = true;
                }
                var9 += var11![var12].faceCount;
            }
            var4.field_9148 = true;
            if (var4.field_9149) {
                (var2.push as ((arg0: typeof var4) => number) & typeof var2.push)(var4);
                var4.field_9148 = false;
            }
            let var13 = false;
            for (let var14 = 0; var14 < var1.length; var14++) {
                const var15 = var1[var14];
                if (var7 !== -1 && var15.field_8919 !== -1 && var7 !== var15.field_8919) {
                    continue;
                }
                if (var8 !== -1 && var15.field_8920 !== -1 && var8 !== var15.field_8920) {
                    continue;
                }
                if (var4.hardShadows$0 !== var15.hardShadows$0) {
                    continue;
                }
                if (var4.field_9150 !== var15.field_9150) {
                    continue;
                }
                if (var4.field_9151 !== undefined) {
                    const var16 = new Array<number>(0);
                    _rjk: for (let var17 = 0; var17 < var4.field_9151.length; var17++) {
                        if (var15.field_9151 !== undefined) {
                            for (let var18 = 0; var18 < var15.field_9151.length; var18++) {
                                if (var15.field_9151[var18] === var4.field_9151[var17]) {
                                    continue _rjk;
                                }
                            }
                        }
                        var16.push(var4.field_9151[var17]);
                    }
                    if (var16.length > 0) {
                        if (var15.field_9151 !== undefined && var16.length > PointLightConstants.MAX_MODEL_POINTLIGHTS - var15.field_9151.length) {
                            continue;
                        }
                        for (let var19 = 0; var19 < var16.length; var19++) {
                            if (var15.field_9151 === undefined) {
                                var15.field_9151 = new Array<number>(1);
                                var15.field_9151[0] = var16[var19];
                            } else {
                                var15.field_9151.push(var16[var19]);
                            }
                        }
                    }
                }
                if ((var9 + var15.faceCount) * 3 > 65535) {
                    continue;
                }
                var15.faceCount += var9;
                if (var15.field_8919 === -1) {
                    var15.field_8919 = var7;
                }
                if (var15.field_8920 === -1) {
                    var15.field_8920 = var8;
                }
                (var15.field_9156.push as ((arg0: typeof var4) => number) & typeof var15.field_9156.push)(var4);
                this.method_6977(var4, var15.field_9167, var15.field_9168);
                var13 = true;
                break;
            }
            if (!var13) {
                const var20 = new Array<{
                    field_9141: number;
                    field_9142: Float32Array;
                    field_9120: unknown;
                    field_9121: unknown;
                    field_9122: unknown;
                    field_9123: unknown;
                    field_9124: unknown;
                    field_9143: unknown;
                    field_9144: unknown;
                    field_9145: unknown;
                    field_9146: unknown;
                    field_9147: unknown;
                }>(0);
                const var21 = new Array<{
                    // 855 obf: h._dan
                    bgsound_random: unknown;
                    // 855 obf: h._dao
                    bgsound_mindelay: unknown;
                    // 855 obf: h._daq
                    bgsound_maxdelay: unknown;
                    // 855 obf: h._czu
                    field_9142: Float32Array;
                    // 855 obf: h._czw
                    field_9120: unknown;
                    // 855 obf: h._czy
                    field_9121: unknown;
                    // 855 obf: h._daa
                    field_9122: unknown;
                    // 855 obf: h._dac
                    field_9123: unknown;
                    // 855 obf: h._dad
                    field_9124: unknown;
                    // 855 obf: h._daf
                    field_9143: unknown;
                    // 855 obf: h._dah
                    field_9144: unknown;
                    // 855 obf: h._dai
                    field_9145: unknown;
                    // 855 obf: h._dak
                    field_9146: unknown;
                    // 855 obf: h._dam
                    field_9147: unknown;
                }>(0);
                this.method_6977(var4, var20, var21);
                const var22 = {
                    level: var4.level,
                    field_9152: var4.field_9152,
                    field_9153: var4.field_9153,
                    field_8919: var7,
                    field_8920: var8,
                    field_9154: var6.method_6900(),
                    field_9155: var6.method_6899(),
                    hardShadows$0: var4.hardShadows$0,
                    field_9150: var4.field_9150,
                    field_9151: var4.field_9151,
                    faceCount: var9,
                    field_9156: [var4],
                    field_9167: var20,
                    field_9168: var21,
                    field_9169: var4.active ? 1 : 0,
                    field_9170: var4.field_9148 ? 0 : 1
                };
                (var1.push as ((arg0: typeof var22) => number) & typeof var1.push)(var22);
            }
        }
        this.method_6978(var1, arg0);
        this.method_6979(var2, arg0);
    }

    // 855 obf: h.erc._rjn
    method_6977(
        arg0: {
            // 855 obf: h._rip
            bgsound: number;
            // 855 obf: h._ric
            field_9117: number;
            // 855 obf: h._rhy
            field_9118: number;
            // 855 obf: h._rie
            field_9119: number;
            // 855 obf: h._czw
            field_9120: unknown;
            // 855 obf: h._czy
            field_9121: unknown;
            // 855 obf: h._daa
            field_9122: unknown;
            // 855 obf: h._dac
            field_9123: unknown;
            // 855 obf: h._dad
            field_9124: unknown;
            // 855 obf: h._riq
            field_9125: unknown;
            // 855 obf: h._rir
            field_9126: unknown;
            // 855 obf: h._ris
            field_9127: unknown;
            // 855 obf: h._riu
            field_9128: unknown;
            // 855 obf: h._riw
            field_9129: unknown;
            // 855 obf: h._dan
            bgsound_random?: { length: number };
            // 855 obf: h._dao
            bgsound_mindelay: unknown;
            // 855 obf: h._daq
            bgsound_maxdelay: unknown;
            // 855 obf: h._riy
            field_9130: unknown;
            // 855 obf: h._rja
            field_9131: unknown;
            // 855 obf: h._rjc
            field_9132: unknown;
            // 855 obf: h._rje
            field_9133: unknown;
        },
        arg1: {
            field_9141: number;
            field_9142: Float32Array;
            field_9120: unknown;
            field_9121: unknown;
            field_9122: unknown;
            field_9123: unknown;
            field_9124: unknown;
            field_9143: unknown;
            field_9144: unknown;
            field_9145: unknown;
            field_9146: unknown;
            field_9147: unknown;
        }[],
        arg2: {
            bgsound_random: unknown;
            bgsound_mindelay: unknown;
            bgsound_maxdelay: unknown;
            field_9142: Float32Array;
            field_9120: unknown;
            field_9121: unknown;
            field_9122: unknown;
            field_9123: unknown;
            field_9124: unknown;
            field_9143: unknown;
            field_9144: unknown;
            field_9145: unknown;
            field_9146: unknown;
            field_9147: unknown;
        }[]
    ): void {
        if (arg0.bgsound >= 0) {
            const var1: Float32Array = vec3.create();
            var1[0] = arg0.field_9117;
            var1[1] = arg0.field_9118;
            var1[2] = arg0.field_9119;
            const var2 = {
                field_9141: arg0.bgsound,
                field_9142: var1,
                field_9120: arg0.field_9120,
                field_9121: arg0.field_9121,
                field_9122: arg0.field_9122,
                field_9123: arg0.field_9123,
                field_9124: arg0.field_9124,
                field_9143: arg0.field_9125,
                field_9144: arg0.field_9126,
                field_9145: arg0.field_9127,
                field_9146: arg0.field_9128,
                field_9147: arg0.field_9129
            };
            arg1.push(var2);
        }
        if (arg0.bgsound_random !== undefined && arg0.bgsound_random.length > 0) {
            const var3: Float32Array = vec3.create();
            var3[0] = arg0.field_9117;
            var3[1] = arg0.field_9118;
            var3[2] = arg0.field_9119;
            const var4 = {
                bgsound_random: arg0.bgsound_random,
                bgsound_mindelay: arg0.bgsound_mindelay,
                bgsound_maxdelay: arg0.bgsound_maxdelay,
                field_9142: var3,
                field_9120: arg0.field_9120,
                field_9121: arg0.field_9121,
                field_9122: arg0.field_9122,
                field_9123: arg0.field_9123,
                field_9124: arg0.field_9124,
                field_9143: arg0.field_9125,
                field_9144: arg0.field_9130,
                field_9145: arg0.field_9131,
                field_9146: arg0.field_9132,
                field_9147: arg0.field_9133
            };
            arg2.push(var4);
        }
    }

    // 855 obf: h.erc._rjp
    method_6978(
        arg0: {
            field_9156: {
                field_9157: unknown;
                level: number;
                field_9158: number;
                field_9159: number;
                angle: number;
                shape: number;
                inRemoveRoofArea: unknown;
                field_9148: boolean;
                field_9160: number;
                field_9161: unknown;
                field_9162: boolean;
                hillchange_mode: number;
                field_9138: unknown;
                field_9163: number;
                field_9118: number;
                field_9164: number;
                field_9165: number;
                field_9152: number;
                field_9153: number;
                field_9166: number;
                tileX$0: number;
                tileZ$0: number;
                field_9136: number;
                field_9137: number;
                active: unknown;
                field_9135: number;
                field_9150: unknown;
            }[];
            hardShadows$0: unknown;
            field_9150: unknown;
            field_9151: number[];
            field_9167: {
                field_9141: number;
                field_9142: Float32Array;
                field_9120: unknown;
                field_9121: unknown;
                field_9122: unknown;
                field_9123: unknown;
                field_9124: unknown;
                field_9143: unknown;
                field_9144: unknown;
                field_9145: unknown;
                field_9146: unknown;
                field_9147: unknown;
            }[];
            field_9168: {
                bgsound_random: unknown;
                bgsound_mindelay: unknown;
                bgsound_maxdelay: unknown;
                field_9142: Float32Array;
                field_9120: unknown;
                field_9121: unknown;
                field_9122: unknown;
                field_9123: unknown;
                field_9124: unknown;
                field_9143: unknown;
                field_9144: unknown;
                field_9145: unknown;
                field_9146: unknown;
                field_9147: unknown;
            }[];
        }[],
        arg1: AssetTransferBuffer
    ): void {
        const var1 = arg1.getPos();
        arg1.setPos(var1 + 2);
        let var2 = 0;
        for (let var3 = 0; var3 < arg0.length; var3++) {
            const var4 = arg0[var3];
            const var5 = new Array<ModelRT7>(var4.field_9156.length);
            const var6 = new Array<{
                // 855 obf: h._internal_dbc
                active: boolean;
                // 855 obf: h._bfl
                field_9135: number;
                // 855 obf: h._cvs
                shape: number;
                // 855 obf: h._cvu
                angle: number;
                // 855 obf: h._dbh
                field_9150: unknown;
                // 855 obf: h._dbk
                field_9172: boolean;
                // 855 obf: h._das
                field_9043: number;
                // 855 obf: h.level
                level: number;
                // 855 obf: h._dau
                field_9152: number;
                // 855 obf: h._cvr
                field_9153: number;
                // 855 obf: h._dbi
                field_9166: number;
                // 855 obf: h._dbe
                tileX$0: number;
                // 855 obf: h._dbg
                tileZ$0: number;
                // 855 obf: h._daw
                aabb: {
                    serializeToPacket: (arg0: AssetTransferBuffer) => void;
                };
                // 855 obf: h._dba
                field_9173: Float32Array;
                // 855 obf: h._rjr
                field_9174: number;
                // 855 obf: h._rjs
                field_9175: number;
            }>(var4.field_9156.length);
            let var7 = 0;
            for (let var8 = 0; var8 < var4.field_9156.length; var8++) {
                const var9 = var4.field_9156[var8];
                if (var9.field_9157) {
                    var5.length--;
                    var6.length--;
                    var7++;
                    continue;
                }
                const var10 = this.field_9177[(this.method_6976 as ((arg0: typeof var9) => number) & typeof this.method_6976)(var9)];
                const var11 = var9.level + 1;
                const var12 =
                    var11 |
                    (var9.field_9158 << 3) |
                    (var9.field_9159 << 9) |
                    (var9.angle << 15) |
                    (var9.shape << 17) |
                    ((var9.inRemoveRoofArea ? 1 : 0) << 22) |
                    ((var9.field_9148 ? 1 : 0) << 23);
                const var13 = new (
                    ModelRT7 as (new (
                        arg0: undefined,
                        arg1: undefined,
                        arg2: undefined,
                        arg3: undefined,
                        arg4: typeof var10,
                        arg5: undefined,
                        arg6: undefined,
                        arg7: number
                    ) => ModelRT7) &
                        typeof ModelRT7
                )(undefined, undefined, undefined, undefined, var10, undefined, undefined, var12);
                (
                    LocShape.method_6916 as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3: boolean,
                        arg4: typeof field_9758
                    ) => ReturnType<typeof LocShape.method_6916>) &
                        typeof LocShape.method_6916
                )(var9.shape, var9.angle, var9.field_9160, var9.field_9161 as boolean, field_9758);
                if ((field_9758 as typeof field_9758 & { field_9064: number }).field_9064 !== (var9.angle * Math.PI) / 2) {
                    var13.rotate(
                        quat4.fromAngleAxis(field_9761, (field_9758 as typeof field_9758 & { field_9064: number }).field_9064, field_9759),
                        true
                    );
                } else if (var9.angle !== 0) {
                    var13.zoneAngle(var9.angle, true);
                }

                if (var9.field_9162 === false && var9.hillchange_mode !== HillChange.field_8947 && var9.field_9138 !== undefined) {
                    (this.method_6980 as ((arg0: typeof var9, arg1: typeof var13, arg2: number) => void) & typeof this.method_6980)(
                        var9,
                        var13,
                        0
                    );
                }
                field_9760[0] = var9.field_9163 + (field_9758 as typeof field_9758 & { field_9065: number }).field_9065;
                field_9760[1] = var9.field_9118 + var9.field_9164;
                field_9760[2] = var9.field_9165 + (field_9758 as typeof field_9758 & { field_9066: number }).field_9066;
                var13.translate(field_9760);
                var5[var8 - var7] = var13;
                (var6[var8 - var7] as
                    | {
                          // 855 obf: h._internal_dbc
                          active: boolean;
                          // 855 obf: h._bfl
                          field_9135: number;
                          // 855 obf: h._cvs
                          shape: number;
                          // 855 obf: h._cvu
                          angle: number;
                          // 855 obf: h._dbh
                          field_9150: unknown;
                          // 855 obf: h._dbk
                          field_9172: boolean;
                          // 855 obf: h._das
                          field_9043: number;
                          // 855 obf: h.level
                          level: number;
                          // 855 obf: h._dau
                          field_9152: number;
                          // 855 obf: h._cvr
                          field_9153: number;
                          // 855 obf: h._dbi
                          field_9166: number;
                          // 855 obf: h._dbe
                          tileX$0: number;
                          // 855 obf: h._dbg
                          tileZ$0: number;
                          // 855 obf: h._daw
                          aabb: {
                              serializeToPacket: (arg0: AssetTransferBuffer) => void;
                          };
                          // 855 obf: h._dba
                          field_9173: Float32Array;
                          // 855 obf: h._rjr
                          field_9174: number;
                          // 855 obf: h._rjs
                          field_9175: number;
                      }
                    | {
                          field_9043: number;
                          level: number;
                          field_9152: number;
                          field_9153: number;
                          field_9166: number;
                          tileX$0: number;
                          tileZ$0: number;
                          aabb: {
                              serializeToPacket: (arg0: {
                                  getPos: () => number;
                                  setPos: (arg0: number) => void;
                                  p1: (arg0: number) => void;
                                  p2: (arg0: number) => void;
                                  p3: (arg0: number) => void;
                                  pFloat: (arg0: number) => void;
                                  p4: (arg0: number) => void;
                              }) => void;
                          };
                          field_9173: Float32Array<ArrayBuffer>;
                          field_9174: number;
                          field_9175: number;
                      }) = {
                    field_9043: var12,
                    level: var9.level,
                    field_9152: var9.field_9152,
                    field_9153: var9.field_9153,
                    field_9166: var9.field_9166,
                    tileX$0: var9.tileX$0,
                    tileZ$0: var9.tileZ$0,
                    aabb: (
                        var13.getAABB() as {
                            serialize: () => {
                                serializeToPacket: (arg0: {
                                    getPos: () => number;
                                    setPos: (arg0: number) => void;
                                    p1: (arg0: number) => void;
                                    p2: (arg0: number) => void;
                                    p3: (arg0: number) => void;
                                    pFloat: (arg0: number) => void;
                                    p4: (arg0: number) => void;
                                }) => void;
                            };
                        }
                    ).serialize(),
                    field_9173: vec3.create(field_9760),
                    field_9174: var9.field_9136 / MapConstants.FINE_PER_TILE,
                    field_9175: var9.field_9137 / MapConstants.FINE_PER_TILE
                };
                if (var9.active) {
                    var6[var8 - var7].active = true;
                    var6[var8 - var7].field_9135 = var9.field_9135;
                    var6[var8 - var7].shape = var9.shape;
                    var6[var8 - var7].angle = var9.angle;
                    var6[var8 - var7].field_9150 = var9.field_9150;
                }
                if (!var9.field_9148) {
                    var6[var8 - var7].field_9172 = true;
                }
            }
            if (var5.length === 0) {
                continue;
            }
            const var14 = new ModelRT7(undefined, undefined, undefined, undefined, undefined, var5);
            arg1.p1(var14.method_6900() ? 1 : 0);
            arg1.p1(var14.method_6899() ? 1 : 0);
            arg1.p1(var4.hardShadows$0 ? 1 : 0);
            arg1.p1(var4.field_9150 ? 1 : 0);
            if (var4.field_9151 !== undefined) {
                arg1.p2(var4.field_9151.length);
                for (let var15 = 0; var15 < var4.field_9151.length; var15++) {
                    arg1.p2(var4.field_9151[var15]);
                }
            } else {
                arg1.p2(0);
            }
            arg1.p2(var4.field_9167.length);
            for (let var16 = 0; var16 < var4.field_9167.length; var16++) {
                const var17:
                    | {
                          // 855 obf: h._czt
                          field_9141: number;
                          // 855 obf: h._czu
                          field_9142: number[];
                          // 855 obf: h._czw
                          field_9120: number;
                          // 855 obf: h._czy
                          field_9121: number;
                          // 855 obf: h._daa
                          field_9122: number;
                          // 855 obf: h._dac
                          field_9123: number;
                          // 855 obf: h._dad
                          field_9124: number;
                          // 855 obf: h._daf
                          field_9143: number;
                          // 855 obf: h._dah
                          field_9144: number;
                          // 855 obf: h._dai
                          field_9145: number;
                          // 855 obf: h._dak
                          field_9146: number;
                          // 855 obf: h._dam
                          field_9147: number;
                          // 855 obf: h._dan
                          bgsound_random: number[];
                          // 855 obf: h._dao
                          bgsound_mindelay: number;
                          // 855 obf: h._daq
                          bgsound_maxdelay: number;
                      }
                    | {
                          field_9141: number;
                          field_9142: Float32Array;
                          field_9120: unknown;
                          field_9121: unknown;
                          field_9122: unknown;
                          field_9123: unknown;
                          field_9124: unknown;
                          field_9143: unknown;
                          field_9144: unknown;
                          field_9145: unknown;
                          field_9146: unknown;
                          field_9147: unknown;
                      }
                    | {
                          bgsound_random: unknown;
                          bgsound_mindelay: unknown;
                          bgsound_maxdelay: unknown;
                          field_9142: Float32Array;
                          field_9120: unknown;
                          field_9121: unknown;
                          field_9122: unknown;
                          field_9123: unknown;
                          field_9124: unknown;
                          field_9143: unknown;
                          field_9144: unknown;
                          field_9145: unknown;
                          field_9146: unknown;
                          field_9147: unknown;
                      } = var4.field_9167[var16];
                arg1.p2(var17.field_9141);
                arg1.p3(var17.field_9142[0]);
                arg1.p3(var17.field_9142[1]);
                arg1.p3(var17.field_9142[2]);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_9120);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_9121);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_9122);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_9123);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_9124);
                (arg1.p1 as ((arg0: unknown) => void) & typeof arg1.p1)(var17.field_9143);
                (arg1.p1 as ((arg0: unknown) => void) & typeof arg1.p1)(var17.field_9144);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_9145);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_9146);
                arg1.pFloat(var17.field_9147);
            }
            arg1.p2(var4.field_9168.length);
            for (let var18 = 0; var18 < var4.field_9168.length; var18++) {
                const var19:
                    | {
                          // 855 obf: h._czt
                          field_9141: number;
                          // 855 obf: h._czu
                          field_9142: number[];
                          // 855 obf: h._czw
                          field_9120: number;
                          // 855 obf: h._czy
                          field_9121: number;
                          // 855 obf: h._daa
                          field_9122: number;
                          // 855 obf: h._dac
                          field_9123: number;
                          // 855 obf: h._dad
                          field_9124: number;
                          // 855 obf: h._daf
                          field_9143: number;
                          // 855 obf: h._dah
                          field_9144: number;
                          // 855 obf: h._dai
                          field_9145: number;
                          // 855 obf: h._dak
                          field_9146: number;
                          // 855 obf: h._dam
                          field_9147: number;
                          // 855 obf: h._dan
                          bgsound_random: number[];
                          // 855 obf: h._dao
                          bgsound_mindelay: number;
                          // 855 obf: h._daq
                          bgsound_maxdelay: number;
                      }
                    | {
                          field_9141: number;
                          field_9142: Float32Array;
                          field_9120: unknown;
                          field_9121: unknown;
                          field_9122: unknown;
                          field_9123: unknown;
                          field_9124: unknown;
                          field_9143: unknown;
                          field_9144: unknown;
                          field_9145: unknown;
                          field_9146: unknown;
                          field_9147: unknown;
                      }
                    | {
                          bgsound_random: unknown;
                          bgsound_mindelay: unknown;
                          bgsound_maxdelay: unknown;
                          field_9142: Float32Array;
                          field_9120: unknown;
                          field_9121: unknown;
                          field_9122: unknown;
                          field_9123: unknown;
                          field_9124: unknown;
                          field_9143: unknown;
                          field_9144: unknown;
                          field_9145: unknown;
                          field_9146: unknown;
                          field_9147: unknown;
                      } = var4.field_9168[var18];
                arg1.p1((var19.bgsound_random as { length: number }).length);
                for (let var20 = 0; var20 < (var19.bgsound_random as { length: number }).length; var20++) {
                    arg1.p2((var19.bgsound_random as number[])[var20]);
                }
                (arg1.p3 as ((arg0: unknown) => void) & typeof arg1.p3)(var19.bgsound_mindelay);
                (arg1.p3 as ((arg0: unknown) => void) & typeof arg1.p3)(var19.bgsound_maxdelay);
                arg1.p3(var19.field_9142[0]);
                arg1.p3(var19.field_9142[1]);
                arg1.p3(var19.field_9142[2]);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_9120);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_9121);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_9122);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_9123);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_9124);
                (arg1.p1 as ((arg0: unknown) => void) & typeof arg1.p1)(var19.field_9143);
                (arg1.p1 as ((arg0: unknown) => void) & typeof arg1.p1)(var19.field_9144);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_9145);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_9146);
                arg1.pFloat(var19.field_9147);
            }
            arg1.p2(var6.length);
            for (let var21 = 0; var21 < var6.length; var21++) {
                const var22 = var6[var21];
                arg1.p4(var22.field_9043);
                arg1.p1(var22.level);
                arg1.p1(var22.field_9152);
                arg1.p1(var22.field_9153 === undefined ? -1 : var22.field_9153);
                arg1.p2(var22.field_9166);
                arg1.p2(var22.tileX$0);
                arg1.p2(var22.tileZ$0);
                var22.aabb.serializeToPacket(arg1);
                arg1.p2(var22.field_9173[0]);
                arg1.p2(var22.field_9173[1]);
                arg1.p2(var22.field_9173[2]);
                arg1.p1(var22.field_9174);
                arg1.p1(var22.field_9175);
                if (var22.active) {
                    arg1.p1(1);
                    arg1.p4(var22.field_9135);
                    arg1.p1(var22.shape);
                    arg1.p1(var22.angle);
                    arg1.p1(var22.field_9150 ? 1 : 0);
                } else {
                    arg1.p1(0);
                }
                if (var22.field_9172) {
                    arg1.p1(1);
                } else {
                    arg1.p1(0);
                }
            }
            var14.serializeToPacket(arg1);
            var2++;
            for (let var23 = 0; var23 < var5.length; var23++) {
                var5[var23].destroy();
            }
            var14.destroy();
        }
        const var24 = arg1.getPos();
        arg1.setPos(var1);
        arg1.p2(var2);
        arg1.setPos(var24);
    }

    // 855 obf: h.erc._rju
    method_6979(
        arg0: {
            field_9162: boolean;
            hillchange_mode: number;
            field_9138: unknown;
            angle: number;
            level: number;
            field_9153: number;
            field_9135: number;
            field_9150: unknown;
            shape: number;
            field_9134: unknown;
            field_9160: number;
            field_9161: unknown;
            tileX$0: number;
            tileZ$0: number;
            field_9171: number;
            field_9151: number[];
        }[],
        arg1: AssetTransferBuffer
    ): void {
        arg1.p2(arg0.length);
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0[var1];
            let var3 = this.field_9177[this.method_6976(var2)];
            var3 = new (
                ModelRT7 as (new (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined, arg4: typeof var3) => ModelRT7) &
                    typeof ModelRT7
            )(undefined, undefined, undefined, undefined, var3);
            if (var2.field_9162 === false && var2.hillchange_mode !== HillChange.field_8947 && var2.field_9138 !== undefined) {
                (this.method_6980 as ((arg0: typeof var2, arg1: typeof var3, arg2: number) => void) & typeof this.method_6980)(
                    var2,
                    var3,
                    var2.angle
                );
            }
            arg1.p1(var2.level);
            arg1.p1(var2.field_9153 === undefined ? -1 : var2.field_9153);
            arg1.p4(var2.field_9135);
            arg1.p1(var2.field_9150 ? 1 : 0);
            arg1.p1(var2.shape);
            arg1.p1(var2.angle);
            arg1.p1(var2.field_9134 ? 1 : 0);
            arg1.p2(var2.field_9160);
            arg1.p1(var2.field_9161 ? 1 : 0);
            arg1.p2(var2.tileX$0);
            arg1.p2(var2.tileZ$0);
            arg1.p1(var2.field_9171);
            if (var2.field_9151 !== undefined) {
                arg1.p1(var2.field_9151.length);
                for (let var4 = 0; var4 < var2.field_9151.length; var4++) {
                    arg1.p2(var2.field_9151[var4]);
                }
            } else {
                arg1.p1(0);
            }
            var3.serializeToPacket(arg1);
            var3.destroy();
        }
    }

    // 855 obf: h.erc._rjv
    method_6980(
        arg0: {
            // 855 obf: h._nfy
            field_9136: number;
            // 855 obf: h._nga
            field_9137: number;
            // 855 obf: h._nfw
            field_9138: { field_9139: number[][]; field_9140: number[][] };
            // 855 obf: h._rhy
            field_9118: number;
            // 855 obf: h._ngb
            hillchange_mode: number;
            // 855 obf: h._ngd
            hillchange_value: number;
        },
        arg1: ModelRT7,
        arg2: number
    ): void {
        const method_8224 = (arg0_2: number, arg1: number) => {
            const var1 = arg0.field_9136;
            const var2 = arg0.field_9137;
            if (arg2 === 1) {
                const var3 = arg0_2;
                arg0_2 = arg1;
                arg1 = -var3;
            } else if (arg2 === 2) {
                arg0_2 = -arg0_2;
                arg1 = -arg1;
            } else if (arg2 === 3) {
                const var4 = arg0_2;
                arg0_2 = -arg1;
                arg1 = var4;
            }

            arg0_2 += var1 / 2;
            if (arg0_2 < 0) {
                arg0_2 = 0;
            } else if (arg0_2 > var1) {
                arg0_2 = var1;
            }

            arg1 += var2 / 2;
            if (arg1 < 0) {
                arg1 = 0;
            } else if (arg1 > var2) {
                arg1 = var2;
            }

            const var5 = 512;
            const var6 = Math.floor(arg0_2 / var5);
            const var7 = Math.floor(arg1 / var5);
            const var8 = arg0_2 & (var5 - 1);
            const var9 = arg1 & (var5 - 1);
            if (var8 === 0 && var9 === 0) {
                return arg0.field_9138.field_9139[var6][var7] - arg0.field_9118;
            }

            if (var8 === 0) {
                const var10 = arg0.field_9138.field_9139[var6][var7];
                const var11 = arg0.field_9138.field_9139[var6][var7 + 1];
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_9118;
            } else if (var9 === 0) {
                return (
                    (arg0.field_9138.field_9139[var6][var7] * (var5 - var8) + arg0.field_9138.field_9139[var6 + 1][var7] * var8) / var5 -
                    arg0.field_9118
                );
            } else {
                const var10 =
                    (arg0.field_9138.field_9139[var6][var7] * (var5 - var8) + arg0.field_9138.field_9139[var6 + 1][var7] * var8) / var5;
                const var11 =
                    (arg0.field_9138.field_9139[var6][var7 + 1] * (var5 - var8) + arg0.field_9138.field_9139[var6 + 1][var7 + 1] * var8) /
                    var5;
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_9118;
            }
        };

        const method_8225 = (arg0_2: number, arg1: number) => {
            if (arg0.field_9138.field_9140 === undefined) {
                return undefined;
            }
            const var1 = arg0.field_9136;
            const var2 = arg0.field_9137;
            if (arg2 === 1) {
                const var3 = arg0_2;
                arg0_2 = arg1;
                arg1 = -var3;
            } else if (arg2 === 2) {
                arg0_2 = -arg0_2;
                arg1 = -arg1;
            } else if (arg2 === 3) {
                const var4 = arg0_2;
                arg0_2 = -arg1;
                arg1 = var4;
            }

            arg0_2 += var1 / 2;
            if (arg0_2 < 0) {
                arg0_2 = 0;
            } else if (arg0_2 > var1) {
                arg0_2 = var1;
            }

            arg1 += var2 / 2;
            if (arg1 < 0) {
                arg1 = 0;
            } else if (arg1 > var2) {
                arg1 = var2;
            }

            const var5 = 512;
            const var6 = Math.floor(arg0_2 / var5);
            const var7 = Math.floor(arg1 / var5);
            const var8 = arg0_2 & (var5 - 1);
            const var9 = arg1 & (var5 - 1);
            if (var8 === 0 && var9 === 0) {
                return arg0.field_9138.field_9140[var6][var7] - arg0.field_9118;
            }

            if (var8 === 0) {
                const var10 = arg0.field_9138.field_9140[var6][var7];
                const var11 = arg0.field_9138.field_9140[var6][var7 + 1];
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_9118;
            } else if (var9 === 0) {
                return (
                    (arg0.field_9138.field_9140[var6][var7] * (var5 - var8) + arg0.field_9138.field_9140[var6 + 1][var7] * var8) / var5 -
                    arg0.field_9118
                );
            } else {
                const var10 =
                    (arg0.field_9138.field_9140[var6][var7] * (var5 - var8) + arg0.field_9138.field_9140[var6 + 1][var7] * var8) / var5;
                const var11 =
                    (arg0.field_9138.field_9140[var6][var7 + 1] * (var5 - var8) + arg0.field_9138.field_9140[var6 + 1][var7 + 1] * var8) /
                    var5;
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_9118;
            }
        };
        if (arg0.hillchange_mode === HillChange.ROTATE$1) {
            const var3 = (arg0.hillchange_value & 255) * 4;
            const var4 = ((arg0.hillchange_value >> 8) & 255) * 4;
            const var5 = ((arg0.hillchange_value >> 16) & 255) << 2;
            const var6 = ((arg0.hillchange_value >> 24) & 255) << 2;
            const var7 = arg1.method_6898(var3, var4, var5, var6, method_8224);
            if (var7 !== undefined) {
                arg1.transform(var7);
            }
        } else {
            arg1.method_6832(
                arg0.hillchange_mode,
                arg0.hillchange_value,
                method_8224,
                method_8225 as (arg0: number, arg1: number) => number
            );
        }
    }

    // 855 obf: h.erc.tidyup
    tidyup(): void {
        for (const var1 in this.field_9177) {
            const var2 = this.field_9177[var1];
            if (var2 !== undefined) {
                var2.destroy();
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
