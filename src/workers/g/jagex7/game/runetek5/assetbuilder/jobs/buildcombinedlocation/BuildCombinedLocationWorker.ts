import type { AssetTransferBuffer } from '../../AssetTransferBuffer';
import { MapConstants } from '../../../../../constants/MapConstants';
import { quat4 } from '../../../../../glMatrix/quat4';
import { vec3 } from '../../../../../glMatrix/vec3';
import { PointLightConstants } from '../../../../../graphics/runetek7/lighting/PointLightConstants';
import { HillChange } from '../../../../../graphics/runetek7/model/HillChange';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { LocShape } from '../../../config/loctype/LocShape';
import { LODLevel } from '../../../lod/LODLevel';

// 854 obf: g.erc.d
const field_9764 = {};
// 854 obf: g.erc.c
const field_9765 = quat4.create();
// 854 obf: g.erc.b
const field_9766 = vec3.create();
// 854 obf: g.erc.a
const field_9767 = new Float32Array([0, 1, 0]);

// 854 obf: g.erc
export class BuildCombinedLocationWorker {
    // 854 obf: g.erc._rhr
    field_9182!: {
        field_9154: boolean;
        field_9155: unknown;
        hardShadows$0: unknown;
        field_9156: unknown;
        field_9157: number[];
        level: number;
        field_9158: number;
        field_9159: number;
        active: unknown;
        bgsound: number;
        field_9123: number;
        field_9124: number;
        field_9125: number;
        field_9126: unknown;
        field_9127: unknown;
        field_9128: unknown;
        field_9129: unknown;
        field_9130: unknown;
        field_9131: unknown;
        field_9132: unknown;
        field_9133: unknown;
        field_9134: unknown;
        field_9135: unknown;
        bgsound_random: { length: number };
        bgsound_mindelay: unknown;
        bgsound_maxdelay: unknown;
        field_9136: unknown;
        field_9137: unknown;
        field_9138: unknown;
        field_9139: unknown;
    }[];
    // 854 obf: g.erc._rjf
    field_9183!: ModelRT7[];
    // 854 obf: g.erc._czf
    field_9184: number;
    // 854 obf: g.erc.name
    name!: string;

    // 854 obf: g.erc.<init>
    constructor(arg0: AssetTransferBuffer) {
        this.field_9184 = LODLevel.NONE;
        this.method_6970(arg0);
    }

    // 854 obf: g.erc._cwf
    method_6970(arg0: AssetTransferBuffer): void {
        this.field_9184 = arg0.g1();
        const var1 = arg0.g2();
        this.field_9182 = new Array<{
            // 854 obf: g._rjj
            field_9154: boolean;
            // 854 obf: g._rig
            field_9155: unknown;
            // 854 obf: g._xe
            hardShadows$0: unknown;
            // 854 obf: g._dbh
            field_9156: unknown;
            // 854 obf: g._rin
            field_9157: number[];
            // 854 obf: g.level
            level: number;
            // 854 obf: g._dau
            field_9158: number;
            // 854 obf: g._cvr
            field_9159: number;
            // 854 obf: g._dbc
            active: unknown;
            // 854 obf: g._rip
            bgsound: number;
            // 854 obf: g._ric
            field_9123: number;
            // 854 obf: g._rhy
            field_9124: number;
            // 854 obf: g._rie
            field_9125: number;
            // 854 obf: g._czw
            field_9126: unknown;
            // 854 obf: g._czy
            field_9127: unknown;
            // 854 obf: g._daa
            field_9128: unknown;
            // 854 obf: g._dac
            field_9129: unknown;
            // 854 obf: g._dad
            field_9130: unknown;
            // 854 obf: g._riq
            field_9131: unknown;
            // 854 obf: g._rir
            field_9132: unknown;
            // 854 obf: g._ris
            field_9133: unknown;
            // 854 obf: g._riu
            field_9134: unknown;
            // 854 obf: g._riw
            field_9135: unknown;
            // 854 obf: g._dan
            bgsound_random: { length: number };
            // 854 obf: g._dao
            bgsound_mindelay: unknown;
            // 854 obf: g._daq
            bgsound_maxdelay: unknown;
            // 854 obf: g._riy
            field_9136: unknown;
            // 854 obf: g._rja
            field_9137: unknown;
            // 854 obf: g._rjc
            field_9138: unknown;
            // 854 obf: g._rje
            field_9139: unknown;
        }>(var1);
        for (let var2 = 0; var2 < var1; var2++) {
            const var3 = (this.field_9182[var2] = {} as {
                field_9154: boolean;
                field_9155: boolean;
                hardShadows$0: boolean;
                field_9156: boolean;
                field_9157: number[];
                level: number;
                field_9158: number;
                field_9159: number;
                active: boolean;
                bgsound: number;
                field_9123: number;
                field_9124: number;
                field_9125: number;
                field_9126: number;
                field_9127: number;
                field_9128: number;
                field_9129: number;
                field_9130: number;
                field_9131: number;
                field_9132: number;
                field_9133: number;
                field_9134: number;
                field_9135: number;
                bgsound_random: { length: number };
                bgsound_mindelay: number;
                bgsound_maxdelay: number;
                field_9136: number;
                field_9137: number;
                field_9138: number;
                field_9139: number;
            });
            (var3 as typeof var3 & { field_9141: number }).field_9141 = arg0.g4();
            var3.level = arg0.g1();
            var3.field_9158 = arg0.g1();
            (var3 as typeof var3 & { field_9164: number }).field_9164 = arg0.g1();
            (var3 as typeof var3 & { field_9165: number }).field_9165 = arg0.g1();
            (var3 as typeof var3 & { field_9169: number }).field_9169 = arg0.g2s();
            var3.field_9124 = arg0.g2s();
            (var3 as typeof var3 & { field_9170: number }).field_9170 = arg0.g2s();
            (var3 as typeof var3 & { field_9171: number }).field_9171 = arg0.g2s();
            (var3 as typeof var3 & { tileX$0: number }).tileX$0 = arg0.g2();
            (var3 as typeof var3 & { tileZ$0: number }).tileZ$0 = arg0.g2();
            var3.field_9123 = arg0.g3();
            var3.field_9125 = arg0.g3();
            (var3 as typeof var3 & { field_9142: number }).field_9142 = arg0.g2();
            (var3 as typeof var3 & { field_9143: number }).field_9143 = arg0.g2();
            (var3 as typeof var3 & { field_9172: number }).field_9172 = arg0.g2();
            (var3 as typeof var3 & { shape: number }).shape = arg0.g1();
            (var3 as typeof var3 & { angle: number }).angle = arg0.g1();
            (var3 as typeof var3 & { field_9185: boolean }).field_9185 = arg0.g1() === 1;
            var3.field_9156 = !(var3 as typeof var3 & { field_9185: unknown }).field_9185;
            var3.field_9159 = arg0.g1s();
            if (var3.field_9159 === -1) {
                (var3.field_9159 as number | undefined) = undefined;
            }
            var3.active = arg0.g1() === 1;
            var3.field_9155 = arg0.g1() === 1;
            var3.hardShadows$0 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_9140: boolean }).field_9140 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_9163: boolean }).field_9163 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_9177: number }).field_9177 = arg0.g1();
            (var3 as typeof var3 & { hillchange_mode: number }).hillchange_mode = arg0.g1();
            (var3 as typeof var3 & { hillchange_value: number }).hillchange_value = arg0.g2s();
            (var3 as typeof var3 & { field_9168: boolean }).field_9168 = arg0.g1() === 1;
            if (arg0.g1() === 1) {
                (var3 as typeof var3 & { field_9144: unknown }).field_9144 = {};
                (var3 as typeof var3 & { field_9144: { field_9145: Int32Array<ArrayBufferLike>[] } }).field_9144.field_9145 =
                    new Array<Int32Array>(arg0.g1());
                const var4 = arg0.g1();
                for (
                    let var5 = 0;
                    var5 < (var3 as typeof var3 & { field_9144: { field_9145: { length: number } } }).field_9144.field_9145.length;
                    var5++
                ) {
                    (var3 as typeof var3 & { field_9144: { field_9145: Int32Array<ArrayBuffer>[] } }).field_9144.field_9145[var5] =
                        new Int32Array(var4);
                    for (let var6 = 0; var6 < var4; var6++) {
                        (var3 as typeof var3 & { field_9144: { field_9145: number[][] } }).field_9144.field_9145[var5][var6] = arg0.g2s();
                    }
                }
            }
            if (arg0.g1() === 1) {
                if ((var3 as typeof var3 & { field_9144: unknown }).field_9144 === undefined) {
                    (var3 as typeof var3 & { field_9144: unknown }).field_9144 = {};
                }
                (var3 as typeof var3 & { field_9144: { field_9146: Int32Array<ArrayBufferLike>[] } }).field_9144.field_9146 =
                    new Array<Int32Array>(arg0.g1());
                const var7 = arg0.g1();
                for (
                    let var8 = 0;
                    var8 < (var3 as typeof var3 & { field_9144: { field_9146: { length: number } } }).field_9144.field_9146.length;
                    var8++
                ) {
                    (var3 as typeof var3 & { field_9144: { field_9146: Int32Array<ArrayBuffer>[] } }).field_9144.field_9146[var8] =
                        new Int32Array(var7);
                    for (let var9 = 0; var9 < var7; var9++) {
                        (var3 as typeof var3 & { field_9144: { field_9146: number[][] } }).field_9144.field_9146[var8][var9] = arg0.g2s();
                    }
                }
            }
            (var3 as typeof var3 & { field_9166: number }).field_9166 = arg0.g2();
            (var3 as typeof var3 & { field_9167: boolean }).field_9167 = arg0.g1() === 1;
            const var10 = arg0.g1();
            if (var10 > 0) {
                var3.field_9157 = new Array<number>(var10);
                for (let var11 = 0; var11 < var10; var11++) {
                    var3.field_9157[var11] = arg0.g2();
                }
            }
            var3.field_9126 = arg0.g2();
            var3.field_9127 = arg0.g2();
            var3.bgsound = arg0.g2();
            var3.field_9131 = arg0.g1();
            var3.field_9128 = arg0.g2();
            var3.field_9129 = arg0.g2();
            var3.field_9130 = arg0.g2();
            var3.field_9132 = arg0.g1();
            var3.field_9133 = arg0.g2();
            var3.field_9134 = arg0.g2();
            var3.field_9135 = arg0.gFloat();
            const var12 = arg0.g1();
            if (var12 > 0) {
                var3.bgsound_random = new Int32Array(var12);
                for (let var13 = 0; var13 < var12; var13++) {
                    (var3 as typeof var3 & { bgsound_random: number[] }).bgsound_random[var13] = arg0.g2();
                }
                var3.bgsound_mindelay = arg0.g3();
                var3.bgsound_maxdelay = arg0.g3();
                (var3 as typeof var3 & { field_9186: number }).field_9186 = arg0.g1();
                var3.field_9136 = arg0.g1();
                var3.field_9137 = arg0.g2();
                var3.field_9138 = arg0.g2();
                var3.field_9139 = arg0.gFloat();
            }
        }
        const var14 = arg0.g2();
        this.field_9183 = new Array<ModelRT7>(var14);
        for (let var15 = 0; var15 < var14; var15++) {
            const var16 = arg0.g4();
            this.field_9183[var16] = new ModelRT7(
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

    // 854 obf: g.erc._cwq
    method_6971(arg0?: unknown, arg1?: unknown, arg2?: unknown): void {}

    // 854 obf: g.erc._cws
    method_6972(arg0?: unknown, arg1?: unknown): void {}

    // 854 obf: g.erc._qf
    service(arg0?: unknown, arg1?: unknown): boolean {
        return true;
    }

    // 854 obf: g.erc._rjh
    method_6973(arg0: {
        // 854 obf: g._cvs
        shape: number;
        // 854 obf: g._cvv
        field_9140: unknown;
        // 854 obf: g._bfl
        field_9141: number;
    }): number {
        return arg0.shape | ((arg0.field_9140 ? 1 : 0) << 8) | (arg0.field_9141 << 9);
    }

    // 854 obf: g.erc._cwu
    serializeForTransfer(arg0: AssetTransferBuffer): void {
        const var1 = new Array<{
            // 854 obf: g.level
            level: number;
            // 854 obf: g._dau
            field_9158: number;
            // 854 obf: g._cvr
            field_9159: number;
            // 854 obf: g._hcj
            field_8925: number;
            // 854 obf: g._hcl
            field_8926: number;
            // 854 obf: g._pmf
            field_9160: unknown;
            // 854 obf: g._pmg
            field_9161: unknown;
            // 854 obf: g._xe
            hardShadows$0: unknown;
            // 854 obf: g._dbh
            field_9156: unknown;
            // 854 obf: g._rin
            field_9157: number[];
            // 854 obf: g._cab
            faceCount: number;
            // 854 obf: g._cvg
            field_9162: {
                field_9163: unknown;
                level: number;
                field_9164: number;
                field_9165: number;
                angle: number;
                shape: number;
                inRemoveRoofArea: unknown;
                field_9154: boolean;
                field_9166: number;
                field_9167: unknown;
                field_9168: boolean;
                hillchange_mode: number;
                field_9144: unknown;
                field_9169: number;
                field_9124: number;
                field_9170: number;
                field_9171: number;
                field_9158: number;
                field_9159: number;
                field_9172: number;
                tileX$0: number;
                tileZ$0: number;
                field_9142: number;
                field_9143: number;
                active: unknown;
                field_9141: number;
                field_9156: unknown;
            }[];
            // 854 obf: g._pmi
            field_9173: {
                field_9147: number;
                field_9148: Float32Array;
                field_9126: unknown;
                field_9127: unknown;
                field_9128: unknown;
                field_9129: unknown;
                field_9130: unknown;
                field_9149: unknown;
                field_9150: unknown;
                field_9151: unknown;
                field_9152: unknown;
                field_9153: unknown;
            }[];
            // 854 obf: g._pmj
            field_9174: {
                bgsound_random: unknown;
                bgsound_mindelay: unknown;
                bgsound_maxdelay: unknown;
                field_9148: Float32Array;
                field_9126: unknown;
                field_9127: unknown;
                field_9128: unknown;
                field_9129: unknown;
                field_9130: unknown;
                field_9149: unknown;
                field_9150: unknown;
                field_9151: unknown;
                field_9152: unknown;
                field_9153: unknown;
            }[];
            // 854 obf: g._rjl
            field_9175: number;
            // 854 obf: g._rjm
            field_9176: number;
        }>(0);
        const var2 = new Array<{
            // 854 obf: g._hph
            field_9168: boolean;
            // 854 obf: g._ngb
            hillchange_mode: number;
            // 854 obf: g._nfw
            field_9144: unknown;
            // 854 obf: g._cvu
            angle: number;
            // 854 obf: g.level
            level: number;
            // 854 obf: g._cvr
            field_9159: number;
            // 854 obf: g._bfl
            field_9141: number;
            // 854 obf: g._dbh
            field_9156: unknown;
            // 854 obf: g._cvs
            shape: number;
            // 854 obf: g._cvv
            field_9140: unknown;
            // 854 obf: g._cvp
            field_9166: number;
            // 854 obf: g._cvz
            field_9167: unknown;
            // 854 obf: g._internal_dbe
            tileX$0: number;
            // 854 obf: g._dbg
            tileZ$0: number;
            // 854 obf: g._hoe
            field_9177: number;
            // 854 obf: g._rin
            field_9157: number[];
        }>(0);
        for (let var3 = 0; var3 < this.field_9182.length; var3++) {
            const var4 = this.field_9182[var3];
            const var5 = (this.method_6973 as ((arg0: typeof var4) => number) & typeof this.method_6973)(var4);
            const var6 = this.field_9183[var5];
            if (var6 === undefined) {
                throw new Error('2870 ');
            }
            const var7 = var6.method_6881()!.getPrimaryTextureAtlasID();
            const var8 = var6.method_6881()!.getSecondaryTextureAtlasID();
            let var9 = 0;
            let var10 = false;
            const var11 = var6.method_6882();
            for (let var12 = 0; var12 < var11!.length; var12++) {
                if ((var11![var12] as NonNullable<typeof var11>[number] & { field_9004: unknown }).field_9004) {
                    var10 = true;
                }
                var9 += var11![var12].faceCount;
            }
            var4.field_9154 = true;
            if (var4.field_9155) {
                (var2.push as ((arg0: typeof var4) => number) & typeof var2.push)(var4);
                var4.field_9154 = false;
            }
            let var13 = false;
            for (let var14 = 0; var14 < var1.length; var14++) {
                const var15 = var1[var14];
                if (var7 !== -1 && var15.field_8925 !== -1 && var7 !== var15.field_8925) {
                    continue;
                }
                if (var8 !== -1 && var15.field_8926 !== -1 && var8 !== var15.field_8926) {
                    continue;
                }
                if (var4.hardShadows$0 !== var15.hardShadows$0) {
                    continue;
                }
                if (var4.field_9156 !== var15.field_9156) {
                    continue;
                }
                if (var4.field_9157 !== undefined) {
                    const var16 = new Array<number>(0);
                    _rjk: for (let var17 = 0; var17 < var4.field_9157.length; var17++) {
                        if (var15.field_9157 !== undefined) {
                            for (let var18 = 0; var18 < var15.field_9157.length; var18++) {
                                if (var15.field_9157[var18] === var4.field_9157[var17]) {
                                    continue _rjk;
                                }
                            }
                        }
                        var16.push(var4.field_9157[var17]);
                    }
                    if (var16.length > 0) {
                        if (var15.field_9157 !== undefined && var16.length > PointLightConstants.MAX_MODEL_POINTLIGHTS - var15.field_9157.length) {
                            continue;
                        }
                        for (let var19 = 0; var19 < var16.length; var19++) {
                            if (var15.field_9157 === undefined) {
                                var15.field_9157 = new Array<number>(1);
                                var15.field_9157[0] = var16[var19];
                            } else {
                                var15.field_9157.push(var16[var19]);
                            }
                        }
                    }
                }
                if ((var9 + var15.faceCount) * 3 > 65535) {
                    continue;
                }
                var15.faceCount += var9;
                if (var15.field_8925 === -1) {
                    var15.field_8925 = var7;
                }
                if (var15.field_8926 === -1) {
                    var15.field_8926 = var8;
                }
                (var15.field_9162.push as ((arg0: typeof var4) => number) & typeof var15.field_9162.push)(var4);
                this.method_6974(var4, var15.field_9173, var15.field_9174);
                var13 = true;
                break;
            }
            if (!var13) {
                const var20 = new Array<{
                    field_9147: number;
                    field_9148: Float32Array;
                    field_9126: unknown;
                    field_9127: unknown;
                    field_9128: unknown;
                    field_9129: unknown;
                    field_9130: unknown;
                    field_9149: unknown;
                    field_9150: unknown;
                    field_9151: unknown;
                    field_9152: unknown;
                    field_9153: unknown;
                }>(0);
                const var21 = new Array<{
                    // 854 obf: g._dan
                    bgsound_random: unknown;
                    // 854 obf: g._dao
                    bgsound_mindelay: unknown;
                    // 854 obf: g._daq
                    bgsound_maxdelay: unknown;
                    // 854 obf: g._czu
                    field_9148: Float32Array;
                    // 854 obf: g._czw
                    field_9126: unknown;
                    // 854 obf: g._czy
                    field_9127: unknown;
                    // 854 obf: g._daa
                    field_9128: unknown;
                    // 854 obf: g._dac
                    field_9129: unknown;
                    // 854 obf: g._dad
                    field_9130: unknown;
                    // 854 obf: g._daf
                    field_9149: unknown;
                    // 854 obf: g._dah
                    field_9150: unknown;
                    // 854 obf: g._dai
                    field_9151: unknown;
                    // 854 obf: g._dak
                    field_9152: unknown;
                    // 854 obf: g._dam
                    field_9153: unknown;
                }>(0);
                this.method_6974(var4, var20, var21);
                const var22 = {
                    level: var4.level,
                    field_9158: var4.field_9158,
                    field_9159: var4.field_9159,
                    field_8925: var7,
                    field_8926: var8,
                    field_9160: var6.method_6895(),
                    field_9161: var6.method_6894(),
                    hardShadows$0: var4.hardShadows$0,
                    field_9156: var4.field_9156,
                    field_9157: var4.field_9157,
                    faceCount: var9,
                    field_9162: [var4],
                    field_9173: var20,
                    field_9174: var21,
                    field_9175: var4.active ? 1 : 0,
                    field_9176: var4.field_9154 ? 0 : 1
                };
                (var1.push as ((arg0: typeof var22) => number) & typeof var1.push)(var22);
            }
        }
        this.method_6975(var1, arg0);
        this.method_6976(var2, arg0);
    }

    // 854 obf: g.erc._rjn
    method_6974(
        arg0: {
            // 854 obf: g._rip
            bgsound: number;
            // 854 obf: g._ric
            field_9123: number;
            // 854 obf: g._rhy
            field_9124: number;
            // 854 obf: g._rie
            field_9125: number;
            // 854 obf: g._czw
            field_9126: unknown;
            // 854 obf: g._czy
            field_9127: unknown;
            // 854 obf: g._daa
            field_9128: unknown;
            // 854 obf: g._dac
            field_9129: unknown;
            // 854 obf: g._dad
            field_9130: unknown;
            // 854 obf: g._riq
            field_9131: unknown;
            // 854 obf: g._rir
            field_9132: unknown;
            // 854 obf: g._ris
            field_9133: unknown;
            // 854 obf: g._riu
            field_9134: unknown;
            // 854 obf: g._riw
            field_9135: unknown;
            // 854 obf: g._dan
            bgsound_random?: { length: number };
            // 854 obf: g._dao
            bgsound_mindelay: unknown;
            // 854 obf: g._daq
            bgsound_maxdelay: unknown;
            // 854 obf: g._riy
            field_9136: unknown;
            // 854 obf: g._rja
            field_9137: unknown;
            // 854 obf: g._rjc
            field_9138: unknown;
            // 854 obf: g._rje
            field_9139: unknown;
        },
        arg1: {
            field_9147: number;
            field_9148: Float32Array;
            field_9126: unknown;
            field_9127: unknown;
            field_9128: unknown;
            field_9129: unknown;
            field_9130: unknown;
            field_9149: unknown;
            field_9150: unknown;
            field_9151: unknown;
            field_9152: unknown;
            field_9153: unknown;
        }[],
        arg2: {
            bgsound_random: unknown;
            bgsound_mindelay: unknown;
            bgsound_maxdelay: unknown;
            field_9148: Float32Array;
            field_9126: unknown;
            field_9127: unknown;
            field_9128: unknown;
            field_9129: unknown;
            field_9130: unknown;
            field_9149: unknown;
            field_9150: unknown;
            field_9151: unknown;
            field_9152: unknown;
            field_9153: unknown;
        }[]
    ): void {
        if (arg0.bgsound >= 0) {
            const var1: Float32Array = vec3.create();
            var1[0] = arg0.field_9123;
            var1[1] = arg0.field_9124;
            var1[2] = arg0.field_9125;
            const var2 = {
                field_9147: arg0.bgsound,
                field_9148: var1,
                field_9126: arg0.field_9126,
                field_9127: arg0.field_9127,
                field_9128: arg0.field_9128,
                field_9129: arg0.field_9129,
                field_9130: arg0.field_9130,
                field_9149: arg0.field_9131,
                field_9150: arg0.field_9132,
                field_9151: arg0.field_9133,
                field_9152: arg0.field_9134,
                field_9153: arg0.field_9135
            };
            arg1.push(var2);
        }
        if (arg0.bgsound_random !== undefined && arg0.bgsound_random.length > 0) {
            const var3: Float32Array = vec3.create();
            var3[0] = arg0.field_9123;
            var3[1] = arg0.field_9124;
            var3[2] = arg0.field_9125;
            const var4 = {
                bgsound_random: arg0.bgsound_random,
                bgsound_mindelay: arg0.bgsound_mindelay,
                bgsound_maxdelay: arg0.bgsound_maxdelay,
                field_9148: var3,
                field_9126: arg0.field_9126,
                field_9127: arg0.field_9127,
                field_9128: arg0.field_9128,
                field_9129: arg0.field_9129,
                field_9130: arg0.field_9130,
                field_9149: arg0.field_9131,
                field_9150: arg0.field_9136,
                field_9151: arg0.field_9137,
                field_9152: arg0.field_9138,
                field_9153: arg0.field_9139
            };
            arg2.push(var4);
        }
    }

    // 854 obf: g.erc._rjp
    method_6975(
        arg0: {
            field_9162: {
                field_9163: unknown;
                level: number;
                field_9164: number;
                field_9165: number;
                angle: number;
                shape: number;
                inRemoveRoofArea: unknown;
                field_9154: boolean;
                field_9166: number;
                field_9167: unknown;
                field_9168: boolean;
                hillchange_mode: number;
                field_9144: unknown;
                field_9169: number;
                field_9124: number;
                field_9170: number;
                field_9171: number;
                field_9158: number;
                field_9159: number;
                field_9172: number;
                tileX$0: number;
                tileZ$0: number;
                field_9142: number;
                field_9143: number;
                active: unknown;
                field_9141: number;
                field_9156: unknown;
            }[];
            hardShadows$0: unknown;
            field_9156: unknown;
            field_9157: number[];
            field_9173: {
                field_9147: number;
                field_9148: Float32Array;
                field_9126: unknown;
                field_9127: unknown;
                field_9128: unknown;
                field_9129: unknown;
                field_9130: unknown;
                field_9149: unknown;
                field_9150: unknown;
                field_9151: unknown;
                field_9152: unknown;
                field_9153: unknown;
            }[];
            field_9174: {
                bgsound_random: unknown;
                bgsound_mindelay: unknown;
                bgsound_maxdelay: unknown;
                field_9148: Float32Array;
                field_9126: unknown;
                field_9127: unknown;
                field_9128: unknown;
                field_9129: unknown;
                field_9130: unknown;
                field_9149: unknown;
                field_9150: unknown;
                field_9151: unknown;
                field_9152: unknown;
                field_9153: unknown;
            }[];
        }[],
        arg1: AssetTransferBuffer
    ): void {
        const var1 = arg1.getPos();
        arg1.setPos(var1 + 2);
        let var2 = 0;
        for (let var3 = 0; var3 < arg0.length; var3++) {
            const var4 = arg0[var3];
            const var5 = new Array<ModelRT7>(var4.field_9162.length);
            const var6 = new Array<{
                // 854 obf: g._dbc
                active: boolean;
                // 854 obf: g._bfl
                field_9141: number;
                // 854 obf: g._cvs
                shape: number;
                // 854 obf: g._cvu
                angle: number;
                // 854 obf: g._dbh
                field_9156: unknown;
                // 854 obf: g._dbk
                field_9178: boolean;
                // 854 obf: g._das
                field_9049: number;
                // 854 obf: g.level
                level: number;
                // 854 obf: g._dau
                field_9158: number;
                // 854 obf: g._cvr
                field_9159: number;
                // 854 obf: g._dbi
                field_9172: number;
                // 854 obf: g._internal_dbe
                tileX$0: number;
                // 854 obf: g._dbg
                tileZ$0: number;
                // 854 obf: g._daw
                aabb: {
                    serializeToPacket: (arg0: AssetTransferBuffer) => void;
                };
                // 854 obf: g._dba
                field_9179: Float32Array;
                // 854 obf: g._rjr
                field_9180: number;
                // 854 obf: g._rjs
                field_9181: number;
            }>(var4.field_9162.length);
            let var7 = 0;
            for (let var8 = 0; var8 < var4.field_9162.length; var8++) {
                const var9 = var4.field_9162[var8];
                if (var9.field_9163) {
                    var5.length--;
                    var6.length--;
                    var7++;
                    continue;
                }
                const var10 = this.field_9183[(this.method_6973 as ((arg0: typeof var9) => number) & typeof this.method_6973)(var9)];
                const var11 = var9.level + 1;
                const var12 =
                    var11 |
                    (var9.field_9164 << 3) |
                    (var9.field_9165 << 9) |
                    (var9.angle << 15) |
                    (var9.shape << 17) |
                    ((var9.inRemoveRoofArea ? 1 : 0) << 22) |
                    ((var9.field_9154 ? 1 : 0) << 23);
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
                    LocShape.method_6911 as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3: boolean,
                        arg4: typeof field_9764
                    ) => ReturnType<typeof LocShape.method_6911>) &
                        typeof LocShape.method_6911
                )(var9.shape, var9.angle, var9.field_9166, var9.field_9167 as boolean, field_9764);
                if ((field_9764 as typeof field_9764 & { field_9070: number }).field_9070 !== (var9.angle * Math.PI) / 2) {
                    var13.rotate(
                        quat4.fromAngleAxis(field_9767, (field_9764 as typeof field_9764 & { field_9070: number }).field_9070, field_9765),
                        true
                    );
                } else if (var9.angle !== 0) {
                    var13.zoneAngle(var9.angle, true);
                }

                if (var9.field_9168 === false && var9.hillchange_mode !== HillChange.field_8953 && var9.field_9144 !== undefined) {
                    (this.method_6977 as ((arg0: typeof var9, arg1: typeof var13, arg2: number) => void) & typeof this.method_6977)(
                        var9,
                        var13,
                        0
                    );
                }
                field_9766[0] = var9.field_9169 + (field_9764 as typeof field_9764 & { field_9071: number }).field_9071;
                field_9766[1] = var9.field_9124 + var9.field_9170;
                field_9766[2] = var9.field_9171 + (field_9764 as typeof field_9764 & { field_9072: number }).field_9072;
                var13.translate(field_9766);
                var5[var8 - var7] = var13;
                (var6[var8 - var7] as
                    | {
                          // 854 obf: g._dbc
                          active: boolean;
                          // 854 obf: g._bfl
                          field_9141: number;
                          // 854 obf: g._cvs
                          shape: number;
                          // 854 obf: g._cvu
                          angle: number;
                          // 854 obf: g._dbh
                          field_9156: unknown;
                          // 854 obf: g._dbk
                          field_9178: boolean;
                          // 854 obf: g._das
                          field_9049: number;
                          // 854 obf: g.level
                          level: number;
                          // 854 obf: g._dau
                          field_9158: number;
                          // 854 obf: g._cvr
                          field_9159: number;
                          // 854 obf: g._dbi
                          field_9172: number;
                          // 854 obf: g._internal_dbe
                          tileX$0: number;
                          // 854 obf: g._dbg
                          tileZ$0: number;
                          // 854 obf: g._daw
                          aabb: {
                              serializeToPacket: (arg0: AssetTransferBuffer) => void;
                          };
                          // 854 obf: g._dba
                          field_9179: Float32Array;
                          // 854 obf: g._rjr
                          field_9180: number;
                          // 854 obf: g._rjs
                          field_9181: number;
                      }
                    | {
                          field_9049: number;
                          level: number;
                          field_9158: number;
                          field_9159: number;
                          field_9172: number;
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
                          field_9179: Float32Array<ArrayBuffer>;
                          field_9180: number;
                          field_9181: number;
                      }) = {
                    field_9049: var12,
                    level: var9.level,
                    field_9158: var9.field_9158,
                    field_9159: var9.field_9159,
                    field_9172: var9.field_9172,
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
                    field_9179: vec3.create(field_9766),
                    field_9180: var9.field_9142 / MapConstants.FINE_PER_TILE,
                    field_9181: var9.field_9143 / MapConstants.FINE_PER_TILE
                };
                if (var9.active) {
                    var6[var8 - var7].active = true;
                    var6[var8 - var7].field_9141 = var9.field_9141;
                    var6[var8 - var7].shape = var9.shape;
                    var6[var8 - var7].angle = var9.angle;
                    var6[var8 - var7].field_9156 = var9.field_9156;
                }
                if (!var9.field_9154) {
                    var6[var8 - var7].field_9178 = true;
                }
            }
            if (var5.length === 0) {
                continue;
            }
            const var14 = new ModelRT7(undefined, undefined, undefined, undefined, undefined, var5);
            arg1.p1(var14.method_6895() ? 1 : 0);
            arg1.p1(var14.method_6894() ? 1 : 0);
            arg1.p1(var4.hardShadows$0 ? 1 : 0);
            arg1.p1(var4.field_9156 ? 1 : 0);
            if (var4.field_9157 !== undefined) {
                arg1.p2(var4.field_9157.length);
                for (let var15 = 0; var15 < var4.field_9157.length; var15++) {
                    arg1.p2(var4.field_9157[var15]);
                }
            } else {
                arg1.p2(0);
            }
            arg1.p2(var4.field_9173.length);
            for (let var16 = 0; var16 < var4.field_9173.length; var16++) {
                const var17:
                    | {
                          // 854 obf: g._czt
                          field_9147: number;
                          // 854 obf: g._czu
                          field_9148: number[];
                          // 854 obf: g._czw
                          field_9126: number;
                          // 854 obf: g._czy
                          field_9127: number;
                          // 854 obf: g._daa
                          field_9128: number;
                          // 854 obf: g._dac
                          field_9129: number;
                          // 854 obf: g._dad
                          field_9130: number;
                          // 854 obf: g._daf
                          field_9149: number;
                          // 854 obf: g._dah
                          field_9150: number;
                          // 854 obf: g._dai
                          field_9151: number;
                          // 854 obf: g._dak
                          field_9152: number;
                          // 854 obf: g._dam
                          field_9153: number;
                          // 854 obf: g._dan
                          bgsound_random: number[];
                          // 854 obf: g._dao
                          bgsound_mindelay: number;
                          // 854 obf: g._daq
                          bgsound_maxdelay: number;
                      }
                    | {
                          field_9147: number;
                          field_9148: Float32Array;
                          field_9126: unknown;
                          field_9127: unknown;
                          field_9128: unknown;
                          field_9129: unknown;
                          field_9130: unknown;
                          field_9149: unknown;
                          field_9150: unknown;
                          field_9151: unknown;
                          field_9152: unknown;
                          field_9153: unknown;
                      }
                    | {
                          bgsound_random: unknown;
                          bgsound_mindelay: unknown;
                          bgsound_maxdelay: unknown;
                          field_9148: Float32Array;
                          field_9126: unknown;
                          field_9127: unknown;
                          field_9128: unknown;
                          field_9129: unknown;
                          field_9130: unknown;
                          field_9149: unknown;
                          field_9150: unknown;
                          field_9151: unknown;
                          field_9152: unknown;
                          field_9153: unknown;
                      } = var4.field_9173[var16];
                arg1.p2(var17.field_9147);
                arg1.p3(var17.field_9148[0]);
                arg1.p3(var17.field_9148[1]);
                arg1.p3(var17.field_9148[2]);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_9126);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_9127);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_9128);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_9129);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_9130);
                (arg1.p1 as ((arg0: unknown) => void) & typeof arg1.p1)(var17.field_9149);
                (arg1.p1 as ((arg0: unknown) => void) & typeof arg1.p1)(var17.field_9150);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_9151);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_9152);
                arg1.pFloat(var17.field_9153);
            }
            arg1.p2(var4.field_9174.length);
            for (let var18 = 0; var18 < var4.field_9174.length; var18++) {
                const var19:
                    | {
                          // 854 obf: g._czt
                          field_9147: number;
                          // 854 obf: g._czu
                          field_9148: number[];
                          // 854 obf: g._czw
                          field_9126: number;
                          // 854 obf: g._czy
                          field_9127: number;
                          // 854 obf: g._daa
                          field_9128: number;
                          // 854 obf: g._dac
                          field_9129: number;
                          // 854 obf: g._dad
                          field_9130: number;
                          // 854 obf: g._daf
                          field_9149: number;
                          // 854 obf: g._dah
                          field_9150: number;
                          // 854 obf: g._dai
                          field_9151: number;
                          // 854 obf: g._dak
                          field_9152: number;
                          // 854 obf: g._dam
                          field_9153: number;
                          // 854 obf: g._dan
                          bgsound_random: number[];
                          // 854 obf: g._dao
                          bgsound_mindelay: number;
                          // 854 obf: g._daq
                          bgsound_maxdelay: number;
                      }
                    | {
                          field_9147: number;
                          field_9148: Float32Array;
                          field_9126: unknown;
                          field_9127: unknown;
                          field_9128: unknown;
                          field_9129: unknown;
                          field_9130: unknown;
                          field_9149: unknown;
                          field_9150: unknown;
                          field_9151: unknown;
                          field_9152: unknown;
                          field_9153: unknown;
                      }
                    | {
                          bgsound_random: unknown;
                          bgsound_mindelay: unknown;
                          bgsound_maxdelay: unknown;
                          field_9148: Float32Array;
                          field_9126: unknown;
                          field_9127: unknown;
                          field_9128: unknown;
                          field_9129: unknown;
                          field_9130: unknown;
                          field_9149: unknown;
                          field_9150: unknown;
                          field_9151: unknown;
                          field_9152: unknown;
                          field_9153: unknown;
                      } = var4.field_9174[var18];
                arg1.p1((var19.bgsound_random as { length: number }).length);
                for (let var20 = 0; var20 < (var19.bgsound_random as { length: number }).length; var20++) {
                    arg1.p2((var19.bgsound_random as number[])[var20]);
                }
                (arg1.p3 as ((arg0: unknown) => void) & typeof arg1.p3)(var19.bgsound_mindelay);
                (arg1.p3 as ((arg0: unknown) => void) & typeof arg1.p3)(var19.bgsound_maxdelay);
                arg1.p3(var19.field_9148[0]);
                arg1.p3(var19.field_9148[1]);
                arg1.p3(var19.field_9148[2]);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_9126);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_9127);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_9128);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_9129);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_9130);
                (arg1.p1 as ((arg0: unknown) => void) & typeof arg1.p1)(var19.field_9149);
                (arg1.p1 as ((arg0: unknown) => void) & typeof arg1.p1)(var19.field_9150);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_9151);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_9152);
                arg1.pFloat(var19.field_9153);
            }
            arg1.p2(var6.length);
            for (let var21 = 0; var21 < var6.length; var21++) {
                const var22 = var6[var21];
                arg1.p4(var22.field_9049);
                arg1.p1(var22.level);
                arg1.p1(var22.field_9158);
                arg1.p1(var22.field_9159 === undefined ? -1 : var22.field_9159);
                arg1.p2(var22.field_9172);
                arg1.p2(var22.tileX$0);
                arg1.p2(var22.tileZ$0);
                var22.aabb.serializeToPacket(arg1);
                arg1.p2(var22.field_9179[0]);
                arg1.p2(var22.field_9179[1]);
                arg1.p2(var22.field_9179[2]);
                arg1.p1(var22.field_9180);
                arg1.p1(var22.field_9181);
                if (var22.active) {
                    arg1.p1(1);
                    arg1.p4(var22.field_9141);
                    arg1.p1(var22.shape);
                    arg1.p1(var22.angle);
                    arg1.p1(var22.field_9156 ? 1 : 0);
                } else {
                    arg1.p1(0);
                }
                if (var22.field_9178) {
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

    // 854 obf: g.erc._rju
    method_6976(
        arg0: {
            field_9168: boolean;
            hillchange_mode: number;
            field_9144: unknown;
            angle: number;
            level: number;
            field_9159: number;
            field_9141: number;
            field_9156: unknown;
            shape: number;
            field_9140: unknown;
            field_9166: number;
            field_9167: unknown;
            tileX$0: number;
            tileZ$0: number;
            field_9177: number;
            field_9157: number[];
        }[],
        arg1: AssetTransferBuffer
    ): void {
        arg1.p2(arg0.length);
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0[var1];
            let var3 = this.field_9183[this.method_6973(var2)];
            var3 = new (
                ModelRT7 as (new (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined, arg4: typeof var3) => ModelRT7) &
                    typeof ModelRT7
            )(undefined, undefined, undefined, undefined, var3);
            if (var2.field_9168 === false && var2.hillchange_mode !== HillChange.field_8953 && var2.field_9144 !== undefined) {
                (this.method_6977 as ((arg0: typeof var2, arg1: typeof var3, arg2: number) => void) & typeof this.method_6977)(
                    var2,
                    var3,
                    var2.angle
                );
            }
            arg1.p1(var2.level);
            arg1.p1(var2.field_9159 === undefined ? -1 : var2.field_9159);
            arg1.p4(var2.field_9141);
            arg1.p1(var2.field_9156 ? 1 : 0);
            arg1.p1(var2.shape);
            arg1.p1(var2.angle);
            arg1.p1(var2.field_9140 ? 1 : 0);
            arg1.p2(var2.field_9166);
            arg1.p1(var2.field_9167 ? 1 : 0);
            arg1.p2(var2.tileX$0);
            arg1.p2(var2.tileZ$0);
            arg1.p1(var2.field_9177);
            if (var2.field_9157 !== undefined) {
                arg1.p1(var2.field_9157.length);
                for (let var4 = 0; var4 < var2.field_9157.length; var4++) {
                    arg1.p2(var2.field_9157[var4]);
                }
            } else {
                arg1.p1(0);
            }
            var3.serializeToPacket(arg1);
            var3.destroy();
        }
    }

    // 854 obf: g.erc._rjv
    method_6977(
        arg0: {
            // 854 obf: g._nfy
            field_9142: number;
            // 854 obf: g._nga
            field_9143: number;
            // 854 obf: g._nfw
            field_9144: { field_9145: number[][]; field_9146: number[][] };
            // 854 obf: g._rhy
            field_9124: number;
            // 854 obf: g._ngb
            hillchange_mode: number;
            // 854 obf: g._ngd
            hillchange_value: number;
        },
        arg1: ModelRT7,
        arg2: number
    ): void {
        const method_8223 = (arg0_2: number, arg1: number) => {
            const var1 = arg0.field_9142;
            const var2 = arg0.field_9143;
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
                return arg0.field_9144.field_9145[var6][var7] - arg0.field_9124;
            }

            if (var8 === 0) {
                const var10 = arg0.field_9144.field_9145[var6][var7];
                const var11 = arg0.field_9144.field_9145[var6][var7 + 1];
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_9124;
            } else if (var9 === 0) {
                return (
                    (arg0.field_9144.field_9145[var6][var7] * (var5 - var8) + arg0.field_9144.field_9145[var6 + 1][var7] * var8) / var5 -
                    arg0.field_9124
                );
            } else {
                const var10 =
                    (arg0.field_9144.field_9145[var6][var7] * (var5 - var8) + arg0.field_9144.field_9145[var6 + 1][var7] * var8) / var5;
                const var11 =
                    (arg0.field_9144.field_9145[var6][var7 + 1] * (var5 - var8) + arg0.field_9144.field_9145[var6 + 1][var7 + 1] * var8) /
                    var5;
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_9124;
            }
        };

        const method_8224 = (arg0_2: number, arg1: number) => {
            if (arg0.field_9144.field_9146 === undefined) {
                return undefined;
            }
            const var1 = arg0.field_9142;
            const var2 = arg0.field_9143;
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
                return arg0.field_9144.field_9146[var6][var7] - arg0.field_9124;
            }

            if (var8 === 0) {
                const var10 = arg0.field_9144.field_9146[var6][var7];
                const var11 = arg0.field_9144.field_9146[var6][var7 + 1];
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_9124;
            } else if (var9 === 0) {
                return (
                    (arg0.field_9144.field_9146[var6][var7] * (var5 - var8) + arg0.field_9144.field_9146[var6 + 1][var7] * var8) / var5 -
                    arg0.field_9124
                );
            } else {
                const var10 =
                    (arg0.field_9144.field_9146[var6][var7] * (var5 - var8) + arg0.field_9144.field_9146[var6 + 1][var7] * var8) / var5;
                const var11 =
                    (arg0.field_9144.field_9146[var6][var7 + 1] * (var5 - var8) + arg0.field_9144.field_9146[var6 + 1][var7 + 1] * var8) /
                    var5;
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_9124;
            }
        };
        if (arg0.hillchange_mode === HillChange.ROTATE$1) {
            const var3 = (arg0.hillchange_value & 255) * 4;
            const var4 = ((arg0.hillchange_value >> 8) & 255) * 4;
            const var5 = ((arg0.hillchange_value >> 16) & 255) << 2;
            const var6 = ((arg0.hillchange_value >> 24) & 255) << 2;
            const var7 = arg1.method_6893(var3, var4, var5, var6, method_8223);
            if (var7 !== undefined) {
                arg1.transform(var7);
            }
        } else {
            arg1.method_6827(
                arg0.hillchange_mode,
                arg0.hillchange_value,
                method_8223,
                method_8224 as (arg0: number, arg1: number) => number
            );
        }
    }

    // 854 obf: g.erc.tidyup
    tidyup(): void {
        for (const var1 in this.field_9183) {
            const var2 = this.field_9183[var1];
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
