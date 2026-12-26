import type { AssetTransferBuffer } from '../../AssetTransferBuffer';
import { MapConstants } from '../../../../../constants/MapConstants';
import { quat4 } from '../../../../../glMatrix/quat4';
import { vec3 } from '../../../../../glMatrix/vec3';
import { PointLightConstants } from '../../../../../graphics/runetek7/lighting/PointLightConstants';
import { HillChange } from '../../../../../graphics/runetek7/model/HillChange';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { LocShape } from '../../../config/loctype/LocShape';
import { LODLevel } from '../../../lod/LODLevel';

// 831 obf: f.erc.d
const field_9828 = {};
// 831 obf: f.erc.c
const field_9829 = quat4.create();
// 831 obf: f.erc.b
const field_9830 = vec3.create();
// 831 obf: f.erc.a
const field_9831 = new Float32Array([0, 1, 0]);

// 831 obf: f.erc
export class BuildCombinedLocationWorker {
    // 831 obf: f.erc._rhr
    field_9246!: {
        field_9218: boolean;
        field_9219: unknown;
        hardShadows$0: unknown;
        field_9220: unknown;
        field_9221: number[];
        level: number;
        field_9222: number;
        field_9223: number;
        active: unknown;
        bgsound: number;
        field_9187: number;
        field_9188: number;
        field_9189: number;
        field_9190: unknown;
        field_9191: unknown;
        field_9192: unknown;
        field_9193: unknown;
        field_9194: unknown;
        field_9195: unknown;
        field_9196: unknown;
        field_9197: unknown;
        field_9198: unknown;
        field_9199: unknown;
        bgsound_random: { length: number };
        bgsound_mindelay: unknown;
        bgsound_maxdelay: unknown;
        field_9200: unknown;
        field_9201: unknown;
        field_9202: unknown;
        field_9203: unknown;
    }[];
    // 831 obf: f.erc._rjf
    field_9247!: ModelRT7[];
    // 831 obf: f.erc._czf
    field_9248: number;
    // 831 obf: f.erc.name
    name!: string;

    // 831 obf: f.erc.<init>
    constructor(arg0: AssetTransferBuffer) {
        this.field_9248 = LODLevel.NONE;
        this.method_6962(arg0);
    }

    // 831 obf: f.erc._cwf
    method_6962(arg0: AssetTransferBuffer): void {
        this.field_9248 = arg0.g1();
        const var1 = arg0.g2();
        this.field_9246 = new Array<{
            // 831 obf: f._rjj
            field_9218: boolean;
            // 831 obf: f._rig
            field_9219: unknown;
            // 831 obf: f._xe
            hardShadows$0: unknown;
            // 831 obf: f._dbh
            field_9220: unknown;
            // 831 obf: f._rin
            field_9221: number[];
            // 831 obf: f.level
            level: number;
            // 831 obf: f._dau
            field_9222: number;
            // 831 obf: f._cvr
            field_9223: number;
            // 831 obf: f._dbc
            active: unknown;
            // 831 obf: f._rip
            bgsound: number;
            // 831 obf: f._ric
            field_9187: number;
            // 831 obf: f._rhy
            field_9188: number;
            // 831 obf: f._rie
            field_9189: number;
            // 831 obf: f._czw
            field_9190: unknown;
            // 831 obf: f._czy
            field_9191: unknown;
            // 831 obf: f._daa
            field_9192: unknown;
            // 831 obf: f._dac
            field_9193: unknown;
            // 831 obf: f._dad
            field_9194: unknown;
            // 831 obf: f._riq
            field_9195: unknown;
            // 831 obf: f._rir
            field_9196: unknown;
            // 831 obf: f._ris
            field_9197: unknown;
            // 831 obf: f._riu
            field_9198: unknown;
            // 831 obf: f._riw
            field_9199: unknown;
            // 831 obf: f._dan
            bgsound_random: { length: number };
            // 831 obf: f._dao
            bgsound_mindelay: unknown;
            // 831 obf: f._daq
            bgsound_maxdelay: unknown;
            // 831 obf: f._riy
            field_9200: unknown;
            // 831 obf: f._rja
            field_9201: unknown;
            // 831 obf: f._rjc
            field_9202: unknown;
            // 831 obf: f._rje
            field_9203: unknown;
        }>(var1);
        for (let var2 = 0; var2 < var1; var2++) {
            const var3 = (this.field_9246[var2] = {} as {
                field_9218: boolean;
                field_9219: boolean;
                hardShadows$0: boolean;
                field_9220: boolean;
                field_9221: number[];
                level: number;
                field_9222: number;
                field_9223: number;
                active: boolean;
                bgsound: number;
                field_9187: number;
                field_9188: number;
                field_9189: number;
                field_9190: number;
                field_9191: number;
                field_9192: number;
                field_9193: number;
                field_9194: number;
                field_9195: number;
                field_9196: number;
                field_9197: number;
                field_9198: number;
                field_9199: number;
                bgsound_random: { length: number };
                bgsound_mindelay: number;
                bgsound_maxdelay: number;
                field_9200: number;
                field_9201: number;
                field_9202: number;
                field_9203: number;
            });
            (var3 as typeof var3 & { field_9205: number }).field_9205 = arg0.g4();
            var3.level = arg0.g1();
            var3.field_9222 = arg0.g1();
            (var3 as typeof var3 & { field_9228: number }).field_9228 = arg0.g1();
            (var3 as typeof var3 & { field_9229: number }).field_9229 = arg0.g1();
            (var3 as typeof var3 & { field_9233: number }).field_9233 = arg0.g2s();
            var3.field_9188 = arg0.g2s();
            (var3 as typeof var3 & { field_9234: number }).field_9234 = arg0.g2s();
            (var3 as typeof var3 & { field_9235: number }).field_9235 = arg0.g2s();
            (var3 as typeof var3 & { tileX$0: number }).tileX$0 = arg0.g2();
            (var3 as typeof var3 & { tileZ$0: number }).tileZ$0 = arg0.g2();
            var3.field_9187 = arg0.g3();
            var3.field_9189 = arg0.g3();
            (var3 as typeof var3 & { field_9206: number }).field_9206 = arg0.g2();
            (var3 as typeof var3 & { field_9207: number }).field_9207 = arg0.g2();
            (var3 as typeof var3 & { field_9236: number }).field_9236 = arg0.g2();
            (var3 as typeof var3 & { shape: number }).shape = arg0.g1();
            (var3 as typeof var3 & { angle: number }).angle = arg0.g1();
            (var3 as typeof var3 & { field_9249: boolean }).field_9249 = arg0.g1() === 1;
            var3.field_9220 = !(var3 as typeof var3 & { field_9249: unknown }).field_9249;
            var3.field_9223 = arg0.g1s();
            if (var3.field_9223 === -1) {
                (var3.field_9223 as number | undefined) = undefined;
            }
            var3.active = arg0.g1() === 1;
            var3.field_9219 = arg0.g1() === 1;
            var3.hardShadows$0 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_9204: boolean }).field_9204 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_9227: boolean }).field_9227 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_9241: number }).field_9241 = arg0.g1();
            (var3 as typeof var3 & { hillchange_mode: number }).hillchange_mode = arg0.g1();
            (var3 as typeof var3 & { hillchange_value: number }).hillchange_value = arg0.g2s();
            (var3 as typeof var3 & { field_9232: boolean }).field_9232 = arg0.g1() === 1;
            if (arg0.g1() === 1) {
                (var3 as typeof var3 & { field_9208: unknown }).field_9208 = {};
                (var3 as typeof var3 & { field_9208: { field_9209: Int32Array<ArrayBufferLike>[] } }).field_9208.field_9209 =
                    new Array<Int32Array>(arg0.g1());
                const var4 = arg0.g1();
                for (
                    let var5 = 0;
                    var5 < (var3 as typeof var3 & { field_9208: { field_9209: { length: number } } }).field_9208.field_9209.length;
                    var5++
                ) {
                    (var3 as typeof var3 & { field_9208: { field_9209: Int32Array<ArrayBuffer>[] } }).field_9208.field_9209[var5] =
                        new Int32Array(var4);
                    for (let var6 = 0; var6 < var4; var6++) {
                        (var3 as typeof var3 & { field_9208: { field_9209: number[][] } }).field_9208.field_9209[var5][var6] = arg0.g2s();
                    }
                }
            }
            if (arg0.g1() === 1) {
                if ((var3 as typeof var3 & { field_9208: unknown }).field_9208 === undefined) {
                    (var3 as typeof var3 & { field_9208: unknown }).field_9208 = {};
                }
                (var3 as typeof var3 & { field_9208: { field_9210: Int32Array<ArrayBufferLike>[] } }).field_9208.field_9210 =
                    new Array<Int32Array>(arg0.g1());
                const var7 = arg0.g1();
                for (
                    let var8 = 0;
                    var8 < (var3 as typeof var3 & { field_9208: { field_9210: { length: number } } }).field_9208.field_9210.length;
                    var8++
                ) {
                    (var3 as typeof var3 & { field_9208: { field_9210: Int32Array<ArrayBuffer>[] } }).field_9208.field_9210[var8] =
                        new Int32Array(var7);
                    for (let var9 = 0; var9 < var7; var9++) {
                        (var3 as typeof var3 & { field_9208: { field_9210: number[][] } }).field_9208.field_9210[var8][var9] = arg0.g2s();
                    }
                }
            }
            (var3 as typeof var3 & { field_9230: number }).field_9230 = arg0.g2();
            (var3 as typeof var3 & { field_9231: boolean }).field_9231 = arg0.g1() === 1;
            const var10 = arg0.g1();
            if (var10 > 0) {
                var3.field_9221 = new Array<number>(var10);
                for (let var11 = 0; var11 < var10; var11++) {
                    var3.field_9221[var11] = arg0.g2();
                }
            }
            var3.field_9190 = arg0.g2();
            var3.field_9191 = arg0.g2();
            var3.bgsound = arg0.g2();
            var3.field_9195 = arg0.g1();
            var3.field_9192 = arg0.g2();
            var3.field_9193 = arg0.g2();
            var3.field_9194 = arg0.g2();
            var3.field_9196 = arg0.g1();
            var3.field_9197 = arg0.g2();
            var3.field_9198 = arg0.g2();
            var3.field_9199 = arg0.gFloat();
            const var12 = arg0.g1();
            if (var12 > 0) {
                var3.bgsound_random = new Int32Array(var12);
                for (let var13 = 0; var13 < var12; var13++) {
                    (var3 as typeof var3 & { bgsound_random: number[] }).bgsound_random[var13] = arg0.g2();
                }
                var3.bgsound_mindelay = arg0.g3();
                var3.bgsound_maxdelay = arg0.g3();
                (var3 as typeof var3 & { field_9250: number }).field_9250 = arg0.g1();
                var3.field_9200 = arg0.g1();
                var3.field_9201 = arg0.g2();
                var3.field_9202 = arg0.g2();
                var3.field_9203 = arg0.gFloat();
            }
        }
        const var14 = arg0.g2();
        this.field_9247 = new Array<ModelRT7>(var14);
        for (let var15 = 0; var15 < var14; var15++) {
            const var16 = arg0.g4();
            this.field_9247[var16] = new ModelRT7(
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

    // 831 obf: f.erc._cwq
    method_6963(arg0?: unknown, arg1?: unknown, arg2?: unknown): void {}

    // 831 obf: f.erc._cws
    method_6964(arg0?: unknown, arg1?: unknown): void {}

    // 831 obf: f.erc._qf
    service(arg0?: unknown, arg1?: unknown): boolean {
        return true;
    }

    // 831 obf: f.erc._rjh
    method_6965(arg0: {
        // 831 obf: f._cvs
        shape: number;
        // 831 obf: f._cvv
        field_9204: unknown;
        // 831 obf: f._bfl
        field_9205: number;
    }): number {
        return arg0.shape | ((arg0.field_9204 ? 1 : 0) << 8) | (arg0.field_9205 << 9);
    }

    // 831 obf: f.erc._cwu
    serializeForTransfer(arg0: AssetTransferBuffer): void {
        const var1 = new Array<{
            // 831 obf: f.level
            level: number;
            // 831 obf: f._dau
            field_9222: number;
            // 831 obf: f._cvr
            field_9223: number;
            // 831 obf: f._hcj
            field_8989: number;
            // 831 obf: f._hcl
            field_8990: number;
            // 831 obf: f._pmf
            field_9224: unknown;
            // 831 obf: f._pmg
            field_9225: unknown;
            // 831 obf: f._xe
            hardShadows$0: unknown;
            // 831 obf: f._dbh
            field_9220: unknown;
            // 831 obf: f._rin
            field_9221: number[];
            // 831 obf: f._cab
            faceCount: number;
            // 831 obf: f._cvg
            field_9226: {
                field_9227: unknown;
                level: number;
                field_9228: number;
                field_9229: number;
                angle: number;
                shape: number;
                inRemoveRoofArea: unknown;
                field_9218: boolean;
                field_9230: number;
                field_9231: unknown;
                field_9232: boolean;
                hillchange_mode: number;
                field_9208: unknown;
                field_9233: number;
                field_9188: number;
                field_9234: number;
                field_9235: number;
                field_9222: number;
                field_9223: number;
                field_9236: number;
                tileX$0: number;
                tileZ$0: number;
                field_9206: number;
                field_9207: number;
                active: unknown;
                field_9205: number;
                field_9220: unknown;
            }[];
            // 831 obf: f._pmi
            field_9237: {
                field_9211: number;
                field_9212: Float32Array;
                field_9190: unknown;
                field_9191: unknown;
                field_9192: unknown;
                field_9193: unknown;
                field_9194: unknown;
                field_9213: unknown;
                field_9214: unknown;
                field_9215: unknown;
                field_9216: unknown;
                field_9217: unknown;
            }[];
            // 831 obf: f._pmj
            field_9238: {
                bgsound_random: unknown;
                bgsound_mindelay: unknown;
                bgsound_maxdelay: unknown;
                field_9212: Float32Array;
                field_9190: unknown;
                field_9191: unknown;
                field_9192: unknown;
                field_9193: unknown;
                field_9194: unknown;
                field_9213: unknown;
                field_9214: unknown;
                field_9215: unknown;
                field_9216: unknown;
                field_9217: unknown;
            }[];
            // 831 obf: f._rjl
            field_9239: number;
            // 831 obf: f._rjm
            field_9240: number;
        }>(0);
        const var2 = new Array<{
            // 831 obf: f._hph
            field_9232: boolean;
            // 831 obf: f._ngb
            hillchange_mode: number;
            // 831 obf: f._nfw
            field_9208: unknown;
            // 831 obf: f._cvu
            angle: number;
            // 831 obf: f.level
            level: number;
            // 831 obf: f._cvr
            field_9223: number;
            // 831 obf: f._bfl
            field_9205: number;
            // 831 obf: f._dbh
            field_9220: unknown;
            // 831 obf: f._cvs
            shape: number;
            // 831 obf: f._cvv
            field_9204: unknown;
            // 831 obf: f._cvp
            field_9230: number;
            // 831 obf: f._cvz
            field_9231: unknown;
            // 831 obf: f._dbe
            tileX$0: number;
            // 831 obf: f._dbg
            tileZ$0: number;
            // 831 obf: f._hoe
            field_9241: number;
            // 831 obf: f._rin
            field_9221: number[];
        }>(0);
        for (let var3 = 0; var3 < this.field_9246.length; var3++) {
            const var4 = this.field_9246[var3];
            const var5 = (this.method_6965 as ((arg0: typeof var4) => number) & typeof this.method_6965)(var4);
            const var6 = this.field_9247[var5];
            if (var6 === undefined) {
                throw new Error('2870 ');
            }
            const var7 = var6.method_6873()!.getPrimaryTextureAtlasID();
            const var8 = var6.method_6873()!.getSecondaryTextureAtlasID();
            let var9 = 0;
            let var10 = false;
            const var11 = var6.method_6874();
            for (let var12 = 0; var12 < var11!.length; var12++) {
                if ((var11![var12] as NonNullable<typeof var11>[number] & { field_9068: unknown }).field_9068) {
                    var10 = true;
                }
                var9 += var11![var12].faceCount;
            }
            var4.field_9218 = true;
            if (var4.field_9219) {
                (var2.push as ((arg0: typeof var4) => number) & typeof var2.push)(var4);
                var4.field_9218 = false;
            }
            let var13 = false;
            for (let var14 = 0; var14 < var1.length; var14++) {
                const var15 = var1[var14];
                if (var7 !== -1 && var15.field_8989 !== -1 && var7 !== var15.field_8989) {
                    continue;
                }
                if (var8 !== -1 && var15.field_8990 !== -1 && var8 !== var15.field_8990) {
                    continue;
                }
                if (var4.hardShadows$0 !== var15.hardShadows$0) {
                    continue;
                }
                if (var4.field_9220 !== var15.field_9220) {
                    continue;
                }
                if (var4.field_9221 !== undefined) {
                    const var16 = new Array<number>(0);
                    _rjk: for (let var17 = 0; var17 < var4.field_9221.length; var17++) {
                        if (var15.field_9221 !== undefined) {
                            for (let var18 = 0; var18 < var15.field_9221.length; var18++) {
                                if (var15.field_9221[var18] === var4.field_9221[var17]) {
                                    continue _rjk;
                                }
                            }
                        }
                        var16.push(var4.field_9221[var17]);
                    }
                    if (var16.length > 0) {
                        if (var15.field_9221 !== undefined && var16.length > PointLightConstants.MAX_MODEL_POINTLIGHTS - var15.field_9221.length) {
                            continue;
                        }
                        for (let var19 = 0; var19 < var16.length; var19++) {
                            if (var15.field_9221 === undefined) {
                                var15.field_9221 = new Array<number>(1);
                                var15.field_9221[0] = var16[var19];
                            } else {
                                var15.field_9221.push(var16[var19]);
                            }
                        }
                    }
                }
                if ((var9 + var15.faceCount) * 3 > 65535) {
                    continue;
                }
                var15.faceCount += var9;
                if (var15.field_8989 === -1) {
                    var15.field_8989 = var7;
                }
                if (var15.field_8990 === -1) {
                    var15.field_8990 = var8;
                }
                (var15.field_9226.push as ((arg0: typeof var4) => number) & typeof var15.field_9226.push)(var4);
                this.method_6966(var4, var15.field_9237, var15.field_9238);
                var13 = true;
                break;
            }
            if (!var13) {
                const var20 = new Array<{
                    field_9211: number;
                    field_9212: Float32Array;
                    field_9190: unknown;
                    field_9191: unknown;
                    field_9192: unknown;
                    field_9193: unknown;
                    field_9194: unknown;
                    field_9213: unknown;
                    field_9214: unknown;
                    field_9215: unknown;
                    field_9216: unknown;
                    field_9217: unknown;
                }>(0);
                const var21 = new Array<{
                    // 831 obf: f._dan
                    bgsound_random: unknown;
                    // 831 obf: f._dao
                    bgsound_mindelay: unknown;
                    // 831 obf: f._daq
                    bgsound_maxdelay: unknown;
                    // 831 obf: f._czu
                    field_9212: Float32Array;
                    // 831 obf: f._czw
                    field_9190: unknown;
                    // 831 obf: f._czy
                    field_9191: unknown;
                    // 831 obf: f._daa
                    field_9192: unknown;
                    // 831 obf: f._dac
                    field_9193: unknown;
                    // 831 obf: f._dad
                    field_9194: unknown;
                    // 831 obf: f._daf
                    field_9213: unknown;
                    // 831 obf: f._dah
                    field_9214: unknown;
                    // 831 obf: f._dai
                    field_9215: unknown;
                    // 831 obf: f._dak
                    field_9216: unknown;
                    // 831 obf: f._dam
                    field_9217: unknown;
                }>(0);
                this.method_6966(var4, var20, var21);
                const var22 = {
                    level: var4.level,
                    field_9222: var4.field_9222,
                    field_9223: var4.field_9223,
                    field_8989: var7,
                    field_8990: var8,
                    field_9224: var6.method_6887(),
                    field_9225: var6.method_6886(),
                    hardShadows$0: var4.hardShadows$0,
                    field_9220: var4.field_9220,
                    field_9221: var4.field_9221,
                    faceCount: var9,
                    field_9226: [var4],
                    field_9237: var20,
                    field_9238: var21,
                    field_9239: var4.active ? 1 : 0,
                    field_9240: var4.field_9218 ? 0 : 1
                };
                (var1.push as ((arg0: typeof var22) => number) & typeof var1.push)(var22);
            }
        }
        this.method_6967(var1, arg0);
        this.method_6968(var2, arg0);
    }

    // 831 obf: f.erc._rjn
    method_6966(
        arg0: {
            // 831 obf: f._rip
            bgsound: number;
            // 831 obf: f._ric
            field_9187: number;
            // 831 obf: f._rhy
            field_9188: number;
            // 831 obf: f._rie
            field_9189: number;
            // 831 obf: f._czw
            field_9190: unknown;
            // 831 obf: f._czy
            field_9191: unknown;
            // 831 obf: f._daa
            field_9192: unknown;
            // 831 obf: f._dac
            field_9193: unknown;
            // 831 obf: f._dad
            field_9194: unknown;
            // 831 obf: f._riq
            field_9195: unknown;
            // 831 obf: f._rir
            field_9196: unknown;
            // 831 obf: f._ris
            field_9197: unknown;
            // 831 obf: f._riu
            field_9198: unknown;
            // 831 obf: f._riw
            field_9199: unknown;
            // 831 obf: f._dan
            bgsound_random?: { length: number };
            // 831 obf: f._dao
            bgsound_mindelay: unknown;
            // 831 obf: f._daq
            bgsound_maxdelay: unknown;
            // 831 obf: f._riy
            field_9200: unknown;
            // 831 obf: f._rja
            field_9201: unknown;
            // 831 obf: f._rjc
            field_9202: unknown;
            // 831 obf: f._rje
            field_9203: unknown;
        },
        arg1: {
            field_9211: number;
            field_9212: Float32Array;
            field_9190: unknown;
            field_9191: unknown;
            field_9192: unknown;
            field_9193: unknown;
            field_9194: unknown;
            field_9213: unknown;
            field_9214: unknown;
            field_9215: unknown;
            field_9216: unknown;
            field_9217: unknown;
        }[],
        arg2: {
            bgsound_random: unknown;
            bgsound_mindelay: unknown;
            bgsound_maxdelay: unknown;
            field_9212: Float32Array;
            field_9190: unknown;
            field_9191: unknown;
            field_9192: unknown;
            field_9193: unknown;
            field_9194: unknown;
            field_9213: unknown;
            field_9214: unknown;
            field_9215: unknown;
            field_9216: unknown;
            field_9217: unknown;
        }[]
    ): void {
        if (arg0.bgsound >= 0) {
            const var1: Float32Array = vec3.create();
            var1[0] = arg0.field_9187;
            var1[1] = arg0.field_9188;
            var1[2] = arg0.field_9189;
            const var2 = {
                field_9211: arg0.bgsound,
                field_9212: var1,
                field_9190: arg0.field_9190,
                field_9191: arg0.field_9191,
                field_9192: arg0.field_9192,
                field_9193: arg0.field_9193,
                field_9194: arg0.field_9194,
                field_9213: arg0.field_9195,
                field_9214: arg0.field_9196,
                field_9215: arg0.field_9197,
                field_9216: arg0.field_9198,
                field_9217: arg0.field_9199
            };
            arg1.push(var2);
        }
        if (arg0.bgsound_random !== undefined && arg0.bgsound_random.length > 0) {
            const var3: Float32Array = vec3.create();
            var3[0] = arg0.field_9187;
            var3[1] = arg0.field_9188;
            var3[2] = arg0.field_9189;
            const var4 = {
                bgsound_random: arg0.bgsound_random,
                bgsound_mindelay: arg0.bgsound_mindelay,
                bgsound_maxdelay: arg0.bgsound_maxdelay,
                field_9212: var3,
                field_9190: arg0.field_9190,
                field_9191: arg0.field_9191,
                field_9192: arg0.field_9192,
                field_9193: arg0.field_9193,
                field_9194: arg0.field_9194,
                field_9213: arg0.field_9195,
                field_9214: arg0.field_9200,
                field_9215: arg0.field_9201,
                field_9216: arg0.field_9202,
                field_9217: arg0.field_9203
            };
            arg2.push(var4);
        }
    }

    // 831 obf: f.erc._rjp
    method_6967(
        arg0: {
            field_9226: {
                field_9227: unknown;
                level: number;
                field_9228: number;
                field_9229: number;
                angle: number;
                shape: number;
                inRemoveRoofArea: unknown;
                field_9218: boolean;
                field_9230: number;
                field_9231: unknown;
                field_9232: boolean;
                hillchange_mode: number;
                field_9208: unknown;
                field_9233: number;
                field_9188: number;
                field_9234: number;
                field_9235: number;
                field_9222: number;
                field_9223: number;
                field_9236: number;
                tileX$0: number;
                tileZ$0: number;
                field_9206: number;
                field_9207: number;
                active: unknown;
                field_9205: number;
                field_9220: unknown;
            }[];
            hardShadows$0: unknown;
            field_9220: unknown;
            field_9221: number[];
            field_9237: {
                field_9211: number;
                field_9212: Float32Array;
                field_9190: unknown;
                field_9191: unknown;
                field_9192: unknown;
                field_9193: unknown;
                field_9194: unknown;
                field_9213: unknown;
                field_9214: unknown;
                field_9215: unknown;
                field_9216: unknown;
                field_9217: unknown;
            }[];
            field_9238: {
                bgsound_random: unknown;
                bgsound_mindelay: unknown;
                bgsound_maxdelay: unknown;
                field_9212: Float32Array;
                field_9190: unknown;
                field_9191: unknown;
                field_9192: unknown;
                field_9193: unknown;
                field_9194: unknown;
                field_9213: unknown;
                field_9214: unknown;
                field_9215: unknown;
                field_9216: unknown;
                field_9217: unknown;
            }[];
        }[],
        arg1: AssetTransferBuffer
    ): void {
        const var1 = arg1.getPos();
        arg1.setPos(var1 + 2);
        let var2 = 0;
        for (let var3 = 0; var3 < arg0.length; var3++) {
            const var4 = arg0[var3];
            const var5 = new Array<ModelRT7>(var4.field_9226.length);
            const var6 = new Array<{
                // 831 obf: f._dbc
                active: boolean;
                // 831 obf: f._bfl
                field_9205: number;
                // 831 obf: f._cvs
                shape: number;
                // 831 obf: f._cvu
                angle: number;
                // 831 obf: f._dbh
                field_9220: unknown;
                // 831 obf: f._dbk
                field_9242: boolean;
                // 831 obf: f._das
                field_9113: number;
                // 831 obf: f.level
                level: number;
                // 831 obf: f._dau
                field_9222: number;
                // 831 obf: f._cvr
                field_9223: number;
                // 831 obf: f._dbi
                field_9236: number;
                // 831 obf: f._dbe
                tileX$0: number;
                // 831 obf: f._dbg
                tileZ$0: number;
                // 831 obf: f._daw
                aabb: {
                    serializeToPacket: (arg0: AssetTransferBuffer) => void;
                };
                // 831 obf: f._dba
                field_9243: Float32Array;
                // 831 obf: f._rjr
                field_9244: number;
                // 831 obf: f._rjs
                field_9245: number;
            }>(var4.field_9226.length);
            let var7 = 0;
            for (let var8 = 0; var8 < var4.field_9226.length; var8++) {
                const var9 = var4.field_9226[var8];
                if (var9.field_9227) {
                    var5.length--;
                    var6.length--;
                    var7++;
                    continue;
                }
                const var10 = this.field_9247[(this.method_6965 as ((arg0: typeof var9) => number) & typeof this.method_6965)(var9)];
                const var11 = var9.level + 1;
                const var12 =
                    var11 |
                    (var9.field_9228 << 3) |
                    (var9.field_9229 << 9) |
                    (var9.angle << 15) |
                    (var9.shape << 17) |
                    ((var9.inRemoveRoofArea ? 1 : 0) << 22) |
                    ((var9.field_9218 ? 1 : 0) << 23);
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
                    LocShape.method_6903 as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3: boolean,
                        arg4: typeof field_9828
                    ) => ReturnType<typeof LocShape.method_6903>) &
                        typeof LocShape.method_6903
                )(var9.shape, var9.angle, var9.field_9230, var9.field_9231 as boolean, field_9828);
                if ((field_9828 as typeof field_9828 & { field_9134: number }).field_9134 !== (var9.angle * Math.PI) / 2) {
                    var13.rotate(
                        quat4.fromAngleAxis(field_9831, (field_9828 as typeof field_9828 & { field_9134: number }).field_9134, field_9829),
                        true
                    );
                } else if (var9.angle !== 0) {
                    var13.zoneAngle(var9.angle, true);
                }

                if (var9.field_9232 === false && var9.hillchange_mode !== HillChange.field_9017 && var9.field_9208 !== undefined) {
                    (this.method_6969 as ((arg0: typeof var9, arg1: typeof var13, arg2: number) => void) & typeof this.method_6969)(
                        var9,
                        var13,
                        0
                    );
                }
                field_9830[0] = var9.field_9233 + (field_9828 as typeof field_9828 & { field_9135: number }).field_9135;
                field_9830[1] = var9.field_9188 + var9.field_9234;
                field_9830[2] = var9.field_9235 + (field_9828 as typeof field_9828 & { field_9136: number }).field_9136;
                var13.translate(field_9830);
                var5[var8 - var7] = var13;
                (var6[var8 - var7] as
                    | {
                          // 831 obf: f._dbc
                          active: boolean;
                          // 831 obf: f._bfl
                          field_9205: number;
                          // 831 obf: f._cvs
                          shape: number;
                          // 831 obf: f._cvu
                          angle: number;
                          // 831 obf: f._dbh
                          field_9220: unknown;
                          // 831 obf: f._dbk
                          field_9242: boolean;
                          // 831 obf: f._das
                          field_9113: number;
                          // 831 obf: f.level
                          level: number;
                          // 831 obf: f._dau
                          field_9222: number;
                          // 831 obf: f._cvr
                          field_9223: number;
                          // 831 obf: f._dbi
                          field_9236: number;
                          // 831 obf: f._dbe
                          tileX$0: number;
                          // 831 obf: f._dbg
                          tileZ$0: number;
                          // 831 obf: f._daw
                          aabb: {
                              serializeToPacket: (arg0: AssetTransferBuffer) => void;
                          };
                          // 831 obf: f._dba
                          field_9243: Float32Array;
                          // 831 obf: f._rjr
                          field_9244: number;
                          // 831 obf: f._rjs
                          field_9245: number;
                      }
                    | {
                          field_9113: number;
                          level: number;
                          field_9222: number;
                          field_9223: number;
                          field_9236: number;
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
                          field_9243: Float32Array<ArrayBuffer>;
                          field_9244: number;
                          field_9245: number;
                      }) = {
                    field_9113: var12,
                    level: var9.level,
                    field_9222: var9.field_9222,
                    field_9223: var9.field_9223,
                    field_9236: var9.field_9236,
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
                    field_9243: vec3.create(field_9830),
                    field_9244: var9.field_9206 / MapConstants.FINE_PER_TILE,
                    field_9245: var9.field_9207 / MapConstants.FINE_PER_TILE
                };
                if (var9.active) {
                    var6[var8 - var7].active = true;
                    var6[var8 - var7].field_9205 = var9.field_9205;
                    var6[var8 - var7].shape = var9.shape;
                    var6[var8 - var7].angle = var9.angle;
                    var6[var8 - var7].field_9220 = var9.field_9220;
                }
                if (!var9.field_9218) {
                    var6[var8 - var7].field_9242 = true;
                }
            }
            if (var5.length === 0) {
                continue;
            }
            const var14 = new ModelRT7(undefined, undefined, undefined, undefined, undefined, var5);
            arg1.p1(var14.method_6887() ? 1 : 0);
            arg1.p1(var14.method_6886() ? 1 : 0);
            arg1.p1(var4.hardShadows$0 ? 1 : 0);
            arg1.p1(var4.field_9220 ? 1 : 0);
            if (var4.field_9221 !== undefined) {
                arg1.p2(var4.field_9221.length);
                for (let var15 = 0; var15 < var4.field_9221.length; var15++) {
                    arg1.p2(var4.field_9221[var15]);
                }
            } else {
                arg1.p2(0);
            }
            arg1.p2(var4.field_9237.length);
            for (let var16 = 0; var16 < var4.field_9237.length; var16++) {
                const var17:
                    | {
                          // 831 obf: f._czt
                          field_9211: number;
                          // 831 obf: f._czu
                          field_9212: number[];
                          // 831 obf: f._czw
                          field_9190: number;
                          // 831 obf: f._czy
                          field_9191: number;
                          // 831 obf: f._daa
                          field_9192: number;
                          // 831 obf: f._dac
                          field_9193: number;
                          // 831 obf: f._dad
                          field_9194: number;
                          // 831 obf: f._daf
                          field_9213: number;
                          // 831 obf: f._dah
                          field_9214: number;
                          // 831 obf: f._dai
                          field_9215: number;
                          // 831 obf: f._dak
                          field_9216: number;
                          // 831 obf: f._dam
                          field_9217: number;
                          // 831 obf: f._dan
                          bgsound_random: number[];
                          // 831 obf: f._dao
                          bgsound_mindelay: number;
                          // 831 obf: f._daq
                          bgsound_maxdelay: number;
                      }
                    | {
                          field_9211: number;
                          field_9212: Float32Array;
                          field_9190: unknown;
                          field_9191: unknown;
                          field_9192: unknown;
                          field_9193: unknown;
                          field_9194: unknown;
                          field_9213: unknown;
                          field_9214: unknown;
                          field_9215: unknown;
                          field_9216: unknown;
                          field_9217: unknown;
                      }
                    | {
                          bgsound_random: unknown;
                          bgsound_mindelay: unknown;
                          bgsound_maxdelay: unknown;
                          field_9212: Float32Array;
                          field_9190: unknown;
                          field_9191: unknown;
                          field_9192: unknown;
                          field_9193: unknown;
                          field_9194: unknown;
                          field_9213: unknown;
                          field_9214: unknown;
                          field_9215: unknown;
                          field_9216: unknown;
                          field_9217: unknown;
                      } = var4.field_9237[var16];
                arg1.p2(var17.field_9211);
                arg1.p3(var17.field_9212[0]);
                arg1.p3(var17.field_9212[1]);
                arg1.p3(var17.field_9212[2]);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_9190);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_9191);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_9192);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_9193);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_9194);
                (arg1.p1 as ((arg0: unknown) => void) & typeof arg1.p1)(var17.field_9213);
                (arg1.p1 as ((arg0: unknown) => void) & typeof arg1.p1)(var17.field_9214);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_9215);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_9216);
                arg1.pFloat(var17.field_9217);
            }
            arg1.p2(var4.field_9238.length);
            for (let var18 = 0; var18 < var4.field_9238.length; var18++) {
                const var19:
                    | {
                          // 831 obf: f._czt
                          field_9211: number;
                          // 831 obf: f._czu
                          field_9212: number[];
                          // 831 obf: f._czw
                          field_9190: number;
                          // 831 obf: f._czy
                          field_9191: number;
                          // 831 obf: f._daa
                          field_9192: number;
                          // 831 obf: f._dac
                          field_9193: number;
                          // 831 obf: f._dad
                          field_9194: number;
                          // 831 obf: f._daf
                          field_9213: number;
                          // 831 obf: f._dah
                          field_9214: number;
                          // 831 obf: f._dai
                          field_9215: number;
                          // 831 obf: f._dak
                          field_9216: number;
                          // 831 obf: f._dam
                          field_9217: number;
                          // 831 obf: f._dan
                          bgsound_random: number[];
                          // 831 obf: f._dao
                          bgsound_mindelay: number;
                          // 831 obf: f._daq
                          bgsound_maxdelay: number;
                      }
                    | {
                          field_9211: number;
                          field_9212: Float32Array;
                          field_9190: unknown;
                          field_9191: unknown;
                          field_9192: unknown;
                          field_9193: unknown;
                          field_9194: unknown;
                          field_9213: unknown;
                          field_9214: unknown;
                          field_9215: unknown;
                          field_9216: unknown;
                          field_9217: unknown;
                      }
                    | {
                          bgsound_random: unknown;
                          bgsound_mindelay: unknown;
                          bgsound_maxdelay: unknown;
                          field_9212: Float32Array;
                          field_9190: unknown;
                          field_9191: unknown;
                          field_9192: unknown;
                          field_9193: unknown;
                          field_9194: unknown;
                          field_9213: unknown;
                          field_9214: unknown;
                          field_9215: unknown;
                          field_9216: unknown;
                          field_9217: unknown;
                      } = var4.field_9238[var18];
                arg1.p1((var19.bgsound_random as { length: number }).length);
                for (let var20 = 0; var20 < (var19.bgsound_random as { length: number }).length; var20++) {
                    arg1.p2((var19.bgsound_random as number[])[var20]);
                }
                (arg1.p3 as ((arg0: unknown) => void) & typeof arg1.p3)(var19.bgsound_mindelay);
                (arg1.p3 as ((arg0: unknown) => void) & typeof arg1.p3)(var19.bgsound_maxdelay);
                arg1.p3(var19.field_9212[0]);
                arg1.p3(var19.field_9212[1]);
                arg1.p3(var19.field_9212[2]);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_9190);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_9191);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_9192);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_9193);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_9194);
                (arg1.p1 as ((arg0: unknown) => void) & typeof arg1.p1)(var19.field_9213);
                (arg1.p1 as ((arg0: unknown) => void) & typeof arg1.p1)(var19.field_9214);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_9215);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_9216);
                arg1.pFloat(var19.field_9217);
            }
            arg1.p2(var6.length);
            for (let var21 = 0; var21 < var6.length; var21++) {
                const var22 = var6[var21];
                arg1.p4(var22.field_9113);
                arg1.p1(var22.level);
                arg1.p1(var22.field_9222);
                arg1.p1(var22.field_9223 === undefined ? -1 : var22.field_9223);
                arg1.p2(var22.field_9236);
                arg1.p2(var22.tileX$0);
                arg1.p2(var22.tileZ$0);
                var22.aabb.serializeToPacket(arg1);
                arg1.p2(var22.field_9243[0]);
                arg1.p2(var22.field_9243[1]);
                arg1.p2(var22.field_9243[2]);
                arg1.p1(var22.field_9244);
                arg1.p1(var22.field_9245);
                if (var22.active) {
                    arg1.p1(1);
                    arg1.p4(var22.field_9205);
                    arg1.p1(var22.shape);
                    arg1.p1(var22.angle);
                    arg1.p1(var22.field_9220 ? 1 : 0);
                } else {
                    arg1.p1(0);
                }
                if (var22.field_9242) {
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

    // 831 obf: f.erc._rju
    method_6968(
        arg0: {
            field_9232: boolean;
            hillchange_mode: number;
            field_9208: unknown;
            angle: number;
            level: number;
            field_9223: number;
            field_9205: number;
            field_9220: unknown;
            shape: number;
            field_9204: unknown;
            field_9230: number;
            field_9231: unknown;
            tileX$0: number;
            tileZ$0: number;
            field_9241: number;
            field_9221: number[];
        }[],
        arg1: AssetTransferBuffer
    ): void {
        arg1.p2(arg0.length);
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0[var1];
            let var3 = this.field_9247[this.method_6965(var2)];
            var3 = new (
                ModelRT7 as (new (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined, arg4: typeof var3) => ModelRT7) &
                    typeof ModelRT7
            )(undefined, undefined, undefined, undefined, var3);
            if (var2.field_9232 === false && var2.hillchange_mode !== HillChange.field_9017 && var2.field_9208 !== undefined) {
                (this.method_6969 as ((arg0: typeof var2, arg1: typeof var3, arg2: number) => void) & typeof this.method_6969)(
                    var2,
                    var3,
                    var2.angle
                );
            }
            arg1.p1(var2.level);
            arg1.p1(var2.field_9223 === undefined ? -1 : var2.field_9223);
            arg1.p4(var2.field_9205);
            arg1.p1(var2.field_9220 ? 1 : 0);
            arg1.p1(var2.shape);
            arg1.p1(var2.angle);
            arg1.p1(var2.field_9204 ? 1 : 0);
            arg1.p2(var2.field_9230);
            arg1.p1(var2.field_9231 ? 1 : 0);
            arg1.p2(var2.tileX$0);
            arg1.p2(var2.tileZ$0);
            arg1.p1(var2.field_9241);
            if (var2.field_9221 !== undefined) {
                arg1.p1(var2.field_9221.length);
                for (let var4 = 0; var4 < var2.field_9221.length; var4++) {
                    arg1.p2(var2.field_9221[var4]);
                }
            } else {
                arg1.p1(0);
            }
            var3.serializeToPacket(arg1);
            var3.destroy();
        }
    }

    // 831 obf: f.erc._rjv
    method_6969(
        arg0: {
            // 831 obf: f._nfy
            field_9206: number;
            // 831 obf: f._nga
            field_9207: number;
            // 831 obf: f._nfw
            field_9208: { field_9209: number[][]; field_9210: number[][] };
            // 831 obf: f._rhy
            field_9188: number;
            // 831 obf: f._ngb
            hillchange_mode: number;
            // 831 obf: f._ngd
            hillchange_value: number;
        },
        arg1: ModelRT7,
        arg2: number
    ): void {
        const method_8209 = (arg0_2: number, arg1: number) => {
            const var1 = arg0.field_9206;
            const var2 = arg0.field_9207;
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
                return arg0.field_9208.field_9209[var6][var7] - arg0.field_9188;
            }

            if (var8 === 0) {
                const var10 = arg0.field_9208.field_9209[var6][var7];
                const var11 = arg0.field_9208.field_9209[var6][var7 + 1];
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_9188;
            } else if (var9 === 0) {
                return (
                    (arg0.field_9208.field_9209[var6][var7] * (var5 - var8) + arg0.field_9208.field_9209[var6 + 1][var7] * var8) / var5 -
                    arg0.field_9188
                );
            } else {
                const var10 =
                    (arg0.field_9208.field_9209[var6][var7] * (var5 - var8) + arg0.field_9208.field_9209[var6 + 1][var7] * var8) / var5;
                const var11 =
                    (arg0.field_9208.field_9209[var6][var7 + 1] * (var5 - var8) + arg0.field_9208.field_9209[var6 + 1][var7 + 1] * var8) /
                    var5;
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_9188;
            }
        };

        const method_8210 = (arg0_2: number, arg1: number) => {
            if (arg0.field_9208.field_9210 === undefined) {
                return undefined;
            }
            const var1 = arg0.field_9206;
            const var2 = arg0.field_9207;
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
                return arg0.field_9208.field_9210[var6][var7] - arg0.field_9188;
            }

            if (var8 === 0) {
                const var10 = arg0.field_9208.field_9210[var6][var7];
                const var11 = arg0.field_9208.field_9210[var6][var7 + 1];
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_9188;
            } else if (var9 === 0) {
                return (
                    (arg0.field_9208.field_9210[var6][var7] * (var5 - var8) + arg0.field_9208.field_9210[var6 + 1][var7] * var8) / var5 -
                    arg0.field_9188
                );
            } else {
                const var10 =
                    (arg0.field_9208.field_9210[var6][var7] * (var5 - var8) + arg0.field_9208.field_9210[var6 + 1][var7] * var8) / var5;
                const var11 =
                    (arg0.field_9208.field_9210[var6][var7 + 1] * (var5 - var8) + arg0.field_9208.field_9210[var6 + 1][var7 + 1] * var8) /
                    var5;
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_9188;
            }
        };
        if (arg0.hillchange_mode === HillChange.ROTATE$1) {
            const var3 = (arg0.hillchange_value & 255) * 4;
            const var4 = ((arg0.hillchange_value >> 8) & 255) * 4;
            const var5 = ((arg0.hillchange_value >> 16) & 255) << 2;
            const var6 = ((arg0.hillchange_value >> 24) & 255) << 2;
            const var7 = arg1.method_6885(var3, var4, var5, var6, method_8209);
            if (var7 !== undefined) {
                arg1.transform(var7);
            }
        } else {
            arg1.method_6819(
                arg0.hillchange_mode,
                arg0.hillchange_value,
                method_8209,
                method_8210 as (arg0: number, arg1: number) => number
            );
        }
    }

    // 831 obf: f.erc.tidyup
    tidyup(): void {
        for (const var1 in this.field_9247) {
            const var2 = this.field_9247[var1];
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
