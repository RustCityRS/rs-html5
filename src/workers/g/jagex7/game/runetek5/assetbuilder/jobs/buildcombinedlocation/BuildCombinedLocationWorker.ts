import type { AssetTransferBuffer } from '../../AssetTransferBuffer';
import { MapConstants } from '../../../../../constants/MapConstants';
import { quat4 } from '../../../../../glMatrix/quat4';
import { vec3 } from '../../../../../glMatrix/vec3';
import { PointLightConstants } from '../../../../../graphics/runetek7/lighting/PointLightConstants';
import { HillChange } from '../../../../../graphics/runetek7/model/HillChange';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { LocShape } from '../../../config/loctype/LocShape';
import { LODLevel } from '../../../lod/LODLevel';

// 858 obf: g.erc.d
const field_8042 = {};
// 858 obf: g.erc.c
const field_8043 = quat4.create();
// 858 obf: g.erc.b
const field_8044 = vec3.create();
// 858 obf: g.erc.a
const field_8045 = new Float32Array([0, 1, 0]);

// 858 obf: g.erc
export class BuildCombinedLocationWorker {
    // 858 obf: g.erc._rhr
    field_7460!: {
        field_7432: boolean;
        field_7433: unknown;
        hardShadows$0: unknown;
        field_7434: unknown;
        field_7435: number[];
        level: number;
        field_7436: number;
        field_7437: number;
        active: unknown;
        bgsound: number;
        field_7401: number;
        field_7402: number;
        field_7403: number;
        field_7404: unknown;
        field_7405: unknown;
        field_7406: unknown;
        field_7407: unknown;
        field_7408: unknown;
        field_7409: unknown;
        field_7410: unknown;
        field_7411: unknown;
        field_7412: unknown;
        field_7413: unknown;
        bgsound_random: { length: number };
        bgsound_mindelay: unknown;
        bgsound_maxdelay: unknown;
        field_7414: unknown;
        field_7415: unknown;
        field_7416: unknown;
        field_7417: unknown;
    }[];
    // 858 obf: g.erc._rjf
    field_7461!: ModelRT7[];
    // 858 obf: g.erc._czf
    field_7462: number;
    // 858 obf: g.erc.name
    name!: string;

    // 858 obf: g.erc.<init>
    constructor(arg0: AssetTransferBuffer) {
        this.field_7462 = LODLevel.NONE;
        this.method_5787(arg0);
    }

    // 858 obf: g.erc._cwf
    method_5787(arg0: AssetTransferBuffer): void {
        this.field_7462 = arg0.g1();
        const var1 = arg0.g2();
        this.field_7460 = new Array<{
            // 858 obf: g._rjj
            field_7432: boolean;
            // 858 obf: g._rig
            field_7433: unknown;
            // 858 obf: g._xe
            hardShadows$0: unknown;
            // 858 obf: g._dbh
            field_7434: unknown;
            // 858 obf: g._rin
            field_7435: number[];
            // 858 obf: g.level
            level: number;
            // 858 obf: g._dau
            field_7436: number;
            // 858 obf: g._cvr
            field_7437: number;
            // 858 obf: g._dbc
            active: unknown;
            // 858 obf: g._rip
            bgsound: number;
            // 858 obf: g._ric
            field_7401: number;
            // 858 obf: g._rhy
            field_7402: number;
            // 858 obf: g._rie
            field_7403: number;
            // 858 obf: g._czw
            field_7404: unknown;
            // 858 obf: g._czy
            field_7405: unknown;
            // 858 obf: g._daa
            field_7406: unknown;
            // 858 obf: g._dac
            field_7407: unknown;
            // 858 obf: g._dad
            field_7408: unknown;
            // 858 obf: g._riq
            field_7409: unknown;
            // 858 obf: g._rir
            field_7410: unknown;
            // 858 obf: g._ris
            field_7411: unknown;
            // 858 obf: g._riu
            field_7412: unknown;
            // 858 obf: g._riw
            field_7413: unknown;
            // 858 obf: g._dan
            bgsound_random: { length: number };
            // 858 obf: g._dao
            bgsound_mindelay: unknown;
            // 858 obf: g._daq
            bgsound_maxdelay: unknown;
            // 858 obf: g._riy
            field_7414: unknown;
            // 858 obf: g._rja
            field_7415: unknown;
            // 858 obf: g._rjc
            field_7416: unknown;
            // 858 obf: g._rje
            field_7417: unknown;
        }>(var1);
        for (let var2 = 0; var2 < var1; var2++) {
            const var3 = (this.field_7460[var2] = {} as {
                field_7432: boolean;
                field_7433: boolean;
                hardShadows$0: boolean;
                field_7434: boolean;
                field_7435: number[];
                level: number;
                field_7436: number;
                field_7437: number;
                active: boolean;
                bgsound: number;
                field_7401: number;
                field_7402: number;
                field_7403: number;
                field_7404: number;
                field_7405: number;
                field_7406: number;
                field_7407: number;
                field_7408: number;
                field_7409: number;
                field_7410: number;
                field_7411: number;
                field_7412: number;
                field_7413: number;
                bgsound_random: { length: number };
                bgsound_mindelay: number;
                bgsound_maxdelay: number;
                field_7414: number;
                field_7415: number;
                field_7416: number;
                field_7417: number;
            });
            (var3 as typeof var3 & { field_7419: number }).field_7419 = arg0.g4();
            var3.level = arg0.g1();
            var3.field_7436 = arg0.g1();
            (var3 as typeof var3 & { field_7442: number }).field_7442 = arg0.g1();
            (var3 as typeof var3 & { field_7443: number }).field_7443 = arg0.g1();
            (var3 as typeof var3 & { field_7447: number }).field_7447 = arg0.g2s();
            var3.field_7402 = arg0.g2s();
            (var3 as typeof var3 & { field_7448: number }).field_7448 = arg0.g2s();
            (var3 as typeof var3 & { field_7449: number }).field_7449 = arg0.g2s();
            (var3 as typeof var3 & { tileX$0: number }).tileX$0 = arg0.g2();
            (var3 as typeof var3 & { tileZ$0: number }).tileZ$0 = arg0.g2();
            var3.field_7401 = arg0.g3();
            var3.field_7403 = arg0.g3();
            (var3 as typeof var3 & { field_7420: number }).field_7420 = arg0.g2();
            (var3 as typeof var3 & { field_7421: number }).field_7421 = arg0.g2();
            (var3 as typeof var3 & { field_7450: number }).field_7450 = arg0.g2();
            (var3 as typeof var3 & { shape: number }).shape = arg0.g1();
            (var3 as typeof var3 & { angle: number }).angle = arg0.g1();
            (var3 as typeof var3 & { field_7463: boolean }).field_7463 = arg0.g1() === 1;
            var3.field_7434 = !(var3 as typeof var3 & { field_7463: unknown }).field_7463;
            var3.field_7437 = arg0.g1s();
            if (var3.field_7437 === -1) {
                (var3.field_7437 as number | undefined) = undefined;
            }
            var3.active = arg0.g1() === 1;
            var3.field_7433 = arg0.g1() === 1;
            var3.hardShadows$0 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_7418: boolean }).field_7418 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_7441: boolean }).field_7441 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_7455: number }).field_7455 = arg0.g1();
            (var3 as typeof var3 & { hillchange_mode: number }).hillchange_mode = arg0.g1();
            (var3 as typeof var3 & { hillchange_value: number }).hillchange_value = arg0.g2s();
            (var3 as typeof var3 & { field_7446: boolean }).field_7446 = arg0.g1() === 1;
            if (arg0.g1() === 1) {
                (var3 as typeof var3 & { field_7422: unknown }).field_7422 = {};
                (var3 as typeof var3 & { field_7422: { field_7423: Int32Array<ArrayBufferLike>[] } }).field_7422.field_7423 =
                    new Array<Int32Array>(arg0.g1());
                const var4 = arg0.g1();
                for (
                    let var5 = 0;
                    var5 < (var3 as typeof var3 & { field_7422: { field_7423: { length: number } } }).field_7422.field_7423.length;
                    var5++
                ) {
                    (var3 as typeof var3 & { field_7422: { field_7423: Int32Array<ArrayBuffer>[] } }).field_7422.field_7423[var5] =
                        new Int32Array(var4);
                    for (let var6 = 0; var6 < var4; var6++) {
                        (var3 as typeof var3 & { field_7422: { field_7423: number[][] } }).field_7422.field_7423[var5][var6] = arg0.g2s();
                    }
                }
            }
            if (arg0.g1() === 1) {
                if ((var3 as typeof var3 & { field_7422: unknown }).field_7422 === undefined) {
                    (var3 as typeof var3 & { field_7422: unknown }).field_7422 = {};
                }
                (var3 as typeof var3 & { field_7422: { field_7424: Int32Array<ArrayBufferLike>[] } }).field_7422.field_7424 =
                    new Array<Int32Array>(arg0.g1());
                const var7 = arg0.g1();
                for (
                    let var8 = 0;
                    var8 < (var3 as typeof var3 & { field_7422: { field_7424: { length: number } } }).field_7422.field_7424.length;
                    var8++
                ) {
                    (var3 as typeof var3 & { field_7422: { field_7424: Int32Array<ArrayBuffer>[] } }).field_7422.field_7424[var8] =
                        new Int32Array(var7);
                    for (let var9 = 0; var9 < var7; var9++) {
                        (var3 as typeof var3 & { field_7422: { field_7424: number[][] } }).field_7422.field_7424[var8][var9] = arg0.g2s();
                    }
                }
            }
            (var3 as typeof var3 & { field_7444: number }).field_7444 = arg0.g2();
            (var3 as typeof var3 & { field_7445: boolean }).field_7445 = arg0.g1() === 1;
            const var10 = arg0.g1();
            if (var10 > 0) {
                var3.field_7435 = new Array<number>(var10);
                for (let var11 = 0; var11 < var10; var11++) {
                    var3.field_7435[var11] = arg0.g2();
                }
            }
            var3.field_7404 = arg0.g2();
            var3.field_7405 = arg0.g2();
            var3.bgsound = arg0.g2();
            var3.field_7409 = arg0.g1();
            var3.field_7406 = arg0.g2();
            var3.field_7407 = arg0.g2();
            var3.field_7408 = arg0.g2();
            var3.field_7410 = arg0.g1();
            var3.field_7411 = arg0.g2();
            var3.field_7412 = arg0.g2();
            var3.field_7413 = arg0.gFloat();
            const var12 = arg0.g1();
            if (var12 > 0) {
                var3.bgsound_random = new Int32Array(var12);
                for (let var13 = 0; var13 < var12; var13++) {
                    (var3 as typeof var3 & { bgsound_random: number[] }).bgsound_random[var13] = arg0.g2();
                }
                var3.bgsound_mindelay = arg0.g3();
                var3.bgsound_maxdelay = arg0.g3();
                (var3 as typeof var3 & { field_7464: number }).field_7464 = arg0.g1();
                var3.field_7414 = arg0.g1();
                var3.field_7415 = arg0.g2();
                var3.field_7416 = arg0.g2();
                var3.field_7417 = arg0.gFloat();
            }
        }
        const var14 = arg0.g2();
        this.field_7461 = new Array<ModelRT7>(var14);
        for (let var15 = 0; var15 < var14; var15++) {
            const var16 = arg0.g4();
            this.field_7461[var16] = new ModelRT7(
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

    // 858 obf: g.erc._cwq
    method_5788(arg0?: unknown, arg1?: unknown, arg2?: unknown): void {}

    // 858 obf: g.erc._cws
    method_5789(arg0?: unknown, arg1?: unknown): void {}

    // 858 obf: g.erc._qf
    service(arg0?: unknown, arg1?: unknown): boolean {
        return true;
    }

    // 858 obf: g.erc._rjh
    method_5790(arg0: {
        // 858 obf: g._cvs
        shape: number;
        // 858 obf: g._cvv
        field_7418: unknown;
        // 858 obf: g._bfl
        field_7419: number;
    }): number {
        return arg0.shape | ((arg0.field_7418 ? 1 : 0) << 8) | (arg0.field_7419 << 9);
    }

    // 858 obf: g.erc._cwu
    serializeForTransfer(arg0: AssetTransferBuffer): void {
        const var1 = new Array<{
            // 858 obf: g.level
            level: number;
            // 858 obf: g._dau
            field_7436: number;
            // 858 obf: g._cvr
            field_7437: number;
            // 858 obf: g._hcj
            field_7203: number;
            // 858 obf: g._hcl
            field_7204: number;
            // 858 obf: g._pmf
            field_7438: unknown;
            // 858 obf: g._pmg
            field_7439: unknown;
            // 858 obf: g._xe
            hardShadows$0: unknown;
            // 858 obf: g._dbh
            field_7434: unknown;
            // 858 obf: g._rin
            field_7435: number[];
            // 858 obf: g._cab
            faceCount: number;
            // 858 obf: g._cvg
            field_7440: {
                field_7441: unknown;
                level: number;
                field_7442: number;
                field_7443: number;
                angle: number;
                shape: number;
                inRemoveRoofArea: unknown;
                field_7432: boolean;
                field_7444: number;
                field_7445: unknown;
                field_7446: boolean;
                hillchange_mode: number;
                field_7422: unknown;
                field_7447: number;
                field_7402: number;
                field_7448: number;
                field_7449: number;
                field_7436: number;
                field_7437: number;
                field_7450: number;
                tileX$0: number;
                tileZ$0: number;
                field_7420: number;
                field_7421: number;
                active: unknown;
                field_7419: number;
                field_7434: unknown;
            }[];
            // 858 obf: g._pmi
            field_7451: {
                field_7425: number;
                field_7426: Float32Array;
                field_7404: unknown;
                field_7405: unknown;
                field_7406: unknown;
                field_7407: unknown;
                field_7408: unknown;
                field_7427: unknown;
                field_7428: unknown;
                field_7429: unknown;
                field_7430: unknown;
                field_7431: unknown;
            }[];
            // 858 obf: g._pmj
            field_7452: {
                bgsound_random: unknown;
                bgsound_mindelay: unknown;
                bgsound_maxdelay: unknown;
                field_7426: Float32Array;
                field_7404: unknown;
                field_7405: unknown;
                field_7406: unknown;
                field_7407: unknown;
                field_7408: unknown;
                field_7427: unknown;
                field_7428: unknown;
                field_7429: unknown;
                field_7430: unknown;
                field_7431: unknown;
            }[];
            // 858 obf: g._rjl
            field_7453: number;
            // 858 obf: g._rjm
            field_7454: number;
        }>(0);
        const var2 = new Array<{
            // 858 obf: g._hph
            field_7446: boolean;
            // 858 obf: g._ngb
            hillchange_mode: number;
            // 858 obf: g._nfw
            field_7422: unknown;
            // 858 obf: g._cvu
            angle: number;
            // 858 obf: g.level
            level: number;
            // 858 obf: g._cvr
            field_7437: number;
            // 858 obf: g._bfl
            field_7419: number;
            // 858 obf: g._dbh
            field_7434: unknown;
            // 858 obf: g._cvs
            shape: number;
            // 858 obf: g._cvv
            field_7418: unknown;
            // 858 obf: g._cvp
            field_7444: number;
            // 858 obf: g._cvz
            field_7445: unknown;
            // 858 obf: g._dbe
            tileX$0: number;
            // 858 obf: g._dbg
            tileZ$0: number;
            // 858 obf: g._hoe
            field_7455: number;
            // 858 obf: g._rin
            field_7435: number[];
        }>(0);
        for (let var3 = 0; var3 < this.field_7460.length; var3++) {
            const var4 = this.field_7460[var3];
            const var5 = (this.method_5790 as ((arg0: typeof var4) => number) & typeof this.method_5790)(var4);
            const var6 = this.field_7461[var5];
            if (var6 === undefined) {
                throw new Error('2870 ');
            }
            const var7 = var6.method_5698()!.getPrimaryTextureAtlasID();
            const var8 = var6.method_5698()!.getSecondaryTextureAtlasID();
            let var9 = 0;
            let var10 = false;
            const var11 = var6.method_5699();
            for (let var12 = 0; var12 < var11!.length; var12++) {
                if ((var11![var12] as NonNullable<typeof var11>[number] & { field_7282: unknown }).field_7282) {
                    var10 = true;
                }
                var9 += var11![var12].faceCount;
            }
            var4.field_7432 = true;
            if (var4.field_7433) {
                (var2.push as ((arg0: typeof var4) => number) & typeof var2.push)(var4);
                var4.field_7432 = false;
            }
            let var13 = false;
            for (let var14 = 0; var14 < var1.length; var14++) {
                const var15 = var1[var14];
                if (var7 !== -1 && var15.field_7203 !== -1 && var7 !== var15.field_7203) {
                    continue;
                }
                if (var8 !== -1 && var15.field_7204 !== -1 && var8 !== var15.field_7204) {
                    continue;
                }
                if (var4.hardShadows$0 !== var15.hardShadows$0) {
                    continue;
                }
                if (var4.field_7434 !== var15.field_7434) {
                    continue;
                }
                if (var4.field_7435 !== undefined) {
                    const var16 = new Array<number>(0);
                    _rjk: for (let var17 = 0; var17 < var4.field_7435.length; var17++) {
                        if (var15.field_7435 !== undefined) {
                            for (let var18 = 0; var18 < var15.field_7435.length; var18++) {
                                if (var15.field_7435[var18] === var4.field_7435[var17]) {
                                    continue _rjk;
                                }
                            }
                        }
                        var16.push(var4.field_7435[var17]);
                    }
                    if (var16.length > 0) {
                        if (var15.field_7435 !== undefined && var16.length > PointLightConstants.MAX_MODEL_POINTLIGHTS - var15.field_7435.length) {
                            continue;
                        }
                        for (let var19 = 0; var19 < var16.length; var19++) {
                            if (var15.field_7435 === undefined) {
                                var15.field_7435 = new Array<number>(1);
                                var15.field_7435[0] = var16[var19];
                            } else {
                                var15.field_7435.push(var16[var19]);
                            }
                        }
                    }
                }
                if ((var9 + var15.faceCount) * 3 > 65535) {
                    continue;
                }
                var15.faceCount += var9;
                if (var15.field_7203 === -1) {
                    var15.field_7203 = var7;
                }
                if (var15.field_7204 === -1) {
                    var15.field_7204 = var8;
                }
                (var15.field_7440.push as ((arg0: typeof var4) => number) & typeof var15.field_7440.push)(var4);
                this.method_5791(var4, var15.field_7451, var15.field_7452);
                var13 = true;
                break;
            }
            if (!var13) {
                const var20 = new Array<{
                    field_7425: number;
                    field_7426: Float32Array;
                    field_7404: unknown;
                    field_7405: unknown;
                    field_7406: unknown;
                    field_7407: unknown;
                    field_7408: unknown;
                    field_7427: unknown;
                    field_7428: unknown;
                    field_7429: unknown;
                    field_7430: unknown;
                    field_7431: unknown;
                }>(0);
                const var21 = new Array<{
                    // 858 obf: g._dan
                    bgsound_random: unknown;
                    // 858 obf: g._dao
                    bgsound_mindelay: unknown;
                    // 858 obf: g._daq
                    bgsound_maxdelay: unknown;
                    // 858 obf: g._czu
                    field_7426: Float32Array;
                    // 858 obf: g._czw
                    field_7404: unknown;
                    // 858 obf: g._czy
                    field_7405: unknown;
                    // 858 obf: g._daa
                    field_7406: unknown;
                    // 858 obf: g._dac
                    field_7407: unknown;
                    // 858 obf: g._dad
                    field_7408: unknown;
                    // 858 obf: g._daf
                    field_7427: unknown;
                    // 858 obf: g._dah
                    field_7428: unknown;
                    // 858 obf: g._dai
                    field_7429: unknown;
                    // 858 obf: g._dak
                    field_7430: unknown;
                    // 858 obf: g._dam
                    field_7431: unknown;
                }>(0);
                this.method_5791(var4, var20, var21);
                const var22 = {
                    level: var4.level,
                    field_7436: var4.field_7436,
                    field_7437: var4.field_7437,
                    field_7203: var7,
                    field_7204: var8,
                    field_7438: var6.method_5712(),
                    field_7439: var6.method_5711(),
                    hardShadows$0: var4.hardShadows$0,
                    field_7434: var4.field_7434,
                    field_7435: var4.field_7435,
                    faceCount: var9,
                    field_7440: [var4],
                    field_7451: var20,
                    field_7452: var21,
                    field_7453: var4.active ? 1 : 0,
                    field_7454: var4.field_7432 ? 0 : 1
                };
                (var1.push as ((arg0: typeof var22) => number) & typeof var1.push)(var22);
            }
        }
        this.method_5792(var1, arg0);
        this.method_5793(var2, arg0);
    }

    // 858 obf: g.erc._rjn
    method_5791(
        arg0: {
            // 858 obf: g._rip
            bgsound: number;
            // 858 obf: g._ric
            field_7401: number;
            // 858 obf: g._rhy
            field_7402: number;
            // 858 obf: g._rie
            field_7403: number;
            // 858 obf: g._czw
            field_7404: unknown;
            // 858 obf: g._czy
            field_7405: unknown;
            // 858 obf: g._daa
            field_7406: unknown;
            // 858 obf: g._dac
            field_7407: unknown;
            // 858 obf: g._dad
            field_7408: unknown;
            // 858 obf: g._riq
            field_7409: unknown;
            // 858 obf: g._rir
            field_7410: unknown;
            // 858 obf: g._ris
            field_7411: unknown;
            // 858 obf: g._riu
            field_7412: unknown;
            // 858 obf: g._riw
            field_7413: unknown;
            // 858 obf: g._dan
            bgsound_random?: { length: number };
            // 858 obf: g._dao
            bgsound_mindelay: unknown;
            // 858 obf: g._daq
            bgsound_maxdelay: unknown;
            // 858 obf: g._riy
            field_7414: unknown;
            // 858 obf: g._rja
            field_7415: unknown;
            // 858 obf: g._rjc
            field_7416: unknown;
            // 858 obf: g._rje
            field_7417: unknown;
        },
        arg1: {
            field_7425: number;
            field_7426: Float32Array;
            field_7404: unknown;
            field_7405: unknown;
            field_7406: unknown;
            field_7407: unknown;
            field_7408: unknown;
            field_7427: unknown;
            field_7428: unknown;
            field_7429: unknown;
            field_7430: unknown;
            field_7431: unknown;
        }[],
        arg2: {
            bgsound_random: unknown;
            bgsound_mindelay: unknown;
            bgsound_maxdelay: unknown;
            field_7426: Float32Array;
            field_7404: unknown;
            field_7405: unknown;
            field_7406: unknown;
            field_7407: unknown;
            field_7408: unknown;
            field_7427: unknown;
            field_7428: unknown;
            field_7429: unknown;
            field_7430: unknown;
            field_7431: unknown;
        }[]
    ): void {
        if (arg0.bgsound >= 0) {
            const var1: Float32Array = vec3.create();
            var1[0] = arg0.field_7401;
            var1[1] = arg0.field_7402;
            var1[2] = arg0.field_7403;
            const var2 = {
                field_7425: arg0.bgsound,
                field_7426: var1,
                field_7404: arg0.field_7404,
                field_7405: arg0.field_7405,
                field_7406: arg0.field_7406,
                field_7407: arg0.field_7407,
                field_7408: arg0.field_7408,
                field_7427: arg0.field_7409,
                field_7428: arg0.field_7410,
                field_7429: arg0.field_7411,
                field_7430: arg0.field_7412,
                field_7431: arg0.field_7413
            };
            arg1.push(var2);
        }
        if (arg0.bgsound_random !== undefined && arg0.bgsound_random.length > 0) {
            const var3: Float32Array = vec3.create();
            var3[0] = arg0.field_7401;
            var3[1] = arg0.field_7402;
            var3[2] = arg0.field_7403;
            const var4 = {
                bgsound_random: arg0.bgsound_random,
                bgsound_mindelay: arg0.bgsound_mindelay,
                bgsound_maxdelay: arg0.bgsound_maxdelay,
                field_7426: var3,
                field_7404: arg0.field_7404,
                field_7405: arg0.field_7405,
                field_7406: arg0.field_7406,
                field_7407: arg0.field_7407,
                field_7408: arg0.field_7408,
                field_7427: arg0.field_7409,
                field_7428: arg0.field_7414,
                field_7429: arg0.field_7415,
                field_7430: arg0.field_7416,
                field_7431: arg0.field_7417
            };
            arg2.push(var4);
        }
    }

    // 858 obf: g.erc._rjp
    method_5792(
        arg0: {
            field_7440: {
                field_7441: unknown;
                level: number;
                field_7442: number;
                field_7443: number;
                angle: number;
                shape: number;
                inRemoveRoofArea: unknown;
                field_7432: boolean;
                field_7444: number;
                field_7445: unknown;
                field_7446: boolean;
                hillchange_mode: number;
                field_7422: unknown;
                field_7447: number;
                field_7402: number;
                field_7448: number;
                field_7449: number;
                field_7436: number;
                field_7437: number;
                field_7450: number;
                tileX$0: number;
                tileZ$0: number;
                field_7420: number;
                field_7421: number;
                active: unknown;
                field_7419: number;
                field_7434: unknown;
            }[];
            hardShadows$0: unknown;
            field_7434: unknown;
            field_7435: number[];
            field_7451: {
                field_7425: number;
                field_7426: Float32Array;
                field_7404: unknown;
                field_7405: unknown;
                field_7406: unknown;
                field_7407: unknown;
                field_7408: unknown;
                field_7427: unknown;
                field_7428: unknown;
                field_7429: unknown;
                field_7430: unknown;
                field_7431: unknown;
            }[];
            field_7452: {
                bgsound_random: unknown;
                bgsound_mindelay: unknown;
                bgsound_maxdelay: unknown;
                field_7426: Float32Array;
                field_7404: unknown;
                field_7405: unknown;
                field_7406: unknown;
                field_7407: unknown;
                field_7408: unknown;
                field_7427: unknown;
                field_7428: unknown;
                field_7429: unknown;
                field_7430: unknown;
                field_7431: unknown;
            }[];
        }[],
        arg1: AssetTransferBuffer
    ): void {
        const var1 = arg1.getPos();
        arg1.setPos(var1 + 2);
        let var2 = 0;
        for (let var3 = 0; var3 < arg0.length; var3++) {
            const var4 = arg0[var3];
            const var5 = new Array<ModelRT7>(var4.field_7440.length);
            const var6 = new Array<{
                // 858 obf: g._dbc
                active: boolean;
                // 858 obf: g._bfl
                field_7419: number;
                // 858 obf: g._cvs
                shape: number;
                // 858 obf: g._cvu
                angle: number;
                // 858 obf: g._dbh
                field_7434: unknown;
                // 858 obf: g._dbk
                field_7456: boolean;
                // 858 obf: g._das
                field_7327: number;
                // 858 obf: g.level
                level: number;
                // 858 obf: g._dau
                field_7436: number;
                // 858 obf: g._cvr
                field_7437: number;
                // 858 obf: g._dbi
                field_7450: number;
                // 858 obf: g._dbe
                tileX$0: number;
                // 858 obf: g._dbg
                tileZ$0: number;
                // 858 obf: g._daw
                aabb: {
                    serializeToPacket: (arg0: AssetTransferBuffer) => void;
                };
                // 858 obf: g._dba
                field_7457: Float32Array;
                // 858 obf: g._rjr
                field_7458: number;
                // 858 obf: g._rjs
                field_7459: number;
            }>(var4.field_7440.length);
            let var7 = 0;
            for (let var8 = 0; var8 < var4.field_7440.length; var8++) {
                const var9 = var4.field_7440[var8];
                if (var9.field_7441) {
                    var5.length--;
                    var6.length--;
                    var7++;
                    continue;
                }
                const var10 = this.field_7461[(this.method_5790 as ((arg0: typeof var9) => number) & typeof this.method_5790)(var9)];
                const var11 = var9.level + 1;
                const var12 =
                    var11 |
                    (var9.field_7442 << 3) |
                    (var9.field_7443 << 9) |
                    (var9.angle << 15) |
                    (var9.shape << 17) |
                    ((var9.inRemoveRoofArea ? 1 : 0) << 22) |
                    ((var9.field_7432 ? 1 : 0) << 23);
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
                    LocShape.method_5728 as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3: boolean,
                        arg4: typeof field_8042
                    ) => ReturnType<typeof LocShape.method_5728>) &
                        typeof LocShape.method_5728
                )(var9.shape, var9.angle, var9.field_7444, var9.field_7445 as boolean, field_8042);
                if ((field_8042 as typeof field_8042 & { field_7348: number }).field_7348 !== (var9.angle * Math.PI) / 2) {
                    var13.rotate(
                        quat4.fromAngleAxis(field_8045, (field_8042 as typeof field_8042 & { field_7348: number }).field_7348, field_8043),
                        true
                    );
                } else if (var9.angle !== 0) {
                    var13.zoneAngle(var9.angle, true);
                }

                if (var9.field_7446 === false && var9.hillchange_mode !== HillChange.field_7231 && var9.field_7422 !== undefined) {
                    (this.method_5794 as ((arg0: typeof var9, arg1: typeof var13, arg2: number) => void) & typeof this.method_5794)(
                        var9,
                        var13,
                        0
                    );
                }
                field_8044[0] = var9.field_7447 + (field_8042 as typeof field_8042 & { field_7349: number }).field_7349;
                field_8044[1] = var9.field_7402 + var9.field_7448;
                field_8044[2] = var9.field_7449 + (field_8042 as typeof field_8042 & { field_7350: number }).field_7350;
                var13.translate(field_8044);
                var5[var8 - var7] = var13;
                (var6[var8 - var7] as
                    | {
                          // 858 obf: g._dbc
                          active: boolean;
                          // 858 obf: g._bfl
                          field_7419: number;
                          // 858 obf: g._cvs
                          shape: number;
                          // 858 obf: g._cvu
                          angle: number;
                          // 858 obf: g._dbh
                          field_7434: unknown;
                          // 858 obf: g._dbk
                          field_7456: boolean;
                          // 858 obf: g._das
                          field_7327: number;
                          // 858 obf: g.level
                          level: number;
                          // 858 obf: g._dau
                          field_7436: number;
                          // 858 obf: g._cvr
                          field_7437: number;
                          // 858 obf: g._dbi
                          field_7450: number;
                          // 858 obf: g._dbe
                          tileX$0: number;
                          // 858 obf: g._dbg
                          tileZ$0: number;
                          // 858 obf: g._daw
                          aabb: {
                              serializeToPacket: (arg0: AssetTransferBuffer) => void;
                          };
                          // 858 obf: g._dba
                          field_7457: Float32Array;
                          // 858 obf: g._rjr
                          field_7458: number;
                          // 858 obf: g._rjs
                          field_7459: number;
                      }
                    | {
                          field_7327: number;
                          level: number;
                          field_7436: number;
                          field_7437: number;
                          field_7450: number;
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
                          field_7457: Float32Array<ArrayBuffer>;
                          field_7458: number;
                          field_7459: number;
                      }) = {
                    field_7327: var12,
                    level: var9.level,
                    field_7436: var9.field_7436,
                    field_7437: var9.field_7437,
                    field_7450: var9.field_7450,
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
                    field_7457: vec3.create(field_8044),
                    field_7458: var9.field_7420 / MapConstants.FINE_PER_TILE,
                    field_7459: var9.field_7421 / MapConstants.FINE_PER_TILE
                };
                if (var9.active) {
                    var6[var8 - var7].active = true;
                    var6[var8 - var7].field_7419 = var9.field_7419;
                    var6[var8 - var7].shape = var9.shape;
                    var6[var8 - var7].angle = var9.angle;
                    var6[var8 - var7].field_7434 = var9.field_7434;
                }
                if (!var9.field_7432) {
                    var6[var8 - var7].field_7456 = true;
                }
            }
            if (var5.length === 0) {
                continue;
            }
            const var14 = new ModelRT7(undefined, undefined, undefined, undefined, undefined, var5);
            arg1.p1(var14.method_5712() ? 1 : 0);
            arg1.p1(var14.method_5711() ? 1 : 0);
            arg1.p1(var4.hardShadows$0 ? 1 : 0);
            arg1.p1(var4.field_7434 ? 1 : 0);
            if (var4.field_7435 !== undefined) {
                arg1.p2(var4.field_7435.length);
                for (let var15 = 0; var15 < var4.field_7435.length; var15++) {
                    arg1.p2(var4.field_7435[var15]);
                }
            } else {
                arg1.p2(0);
            }
            arg1.p2(var4.field_7451.length);
            for (let var16 = 0; var16 < var4.field_7451.length; var16++) {
                const var17:
                    | {
                          // 858 obf: g._czt
                          field_7425: number;
                          // 858 obf: g._czu
                          field_7426: number[];
                          // 858 obf: g._czw
                          field_7404: number;
                          // 858 obf: g._czy
                          field_7405: number;
                          // 858 obf: g._daa
                          field_7406: number;
                          // 858 obf: g._dac
                          field_7407: number;
                          // 858 obf: g._dad
                          field_7408: number;
                          // 858 obf: g._daf
                          field_7427: number;
                          // 858 obf: g._dah
                          field_7428: number;
                          // 858 obf: g._dai
                          field_7429: number;
                          // 858 obf: g._dak
                          field_7430: number;
                          // 858 obf: g._dam
                          field_7431: number;
                          // 858 obf: g._dan
                          bgsound_random: number[];
                          // 858 obf: g._dao
                          bgsound_mindelay: number;
                          // 858 obf: g._daq
                          bgsound_maxdelay: number;
                      }
                    | {
                          field_7425: number;
                          field_7426: Float32Array;
                          field_7404: unknown;
                          field_7405: unknown;
                          field_7406: unknown;
                          field_7407: unknown;
                          field_7408: unknown;
                          field_7427: unknown;
                          field_7428: unknown;
                          field_7429: unknown;
                          field_7430: unknown;
                          field_7431: unknown;
                      }
                    | {
                          bgsound_random: unknown;
                          bgsound_mindelay: unknown;
                          bgsound_maxdelay: unknown;
                          field_7426: Float32Array;
                          field_7404: unknown;
                          field_7405: unknown;
                          field_7406: unknown;
                          field_7407: unknown;
                          field_7408: unknown;
                          field_7427: unknown;
                          field_7428: unknown;
                          field_7429: unknown;
                          field_7430: unknown;
                          field_7431: unknown;
                      } = var4.field_7451[var16];
                arg1.p2(var17.field_7425);
                arg1.p3(var17.field_7426[0]);
                arg1.p3(var17.field_7426[1]);
                arg1.p3(var17.field_7426[2]);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_7404);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_7405);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_7406);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_7407);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_7408);
                (arg1.p1 as ((arg0: unknown) => void) & typeof arg1.p1)(var17.field_7427);
                (arg1.p1 as ((arg0: unknown) => void) & typeof arg1.p1)(var17.field_7428);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_7429);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_7430);
                arg1.pFloat(var17.field_7431);
            }
            arg1.p2(var4.field_7452.length);
            for (let var18 = 0; var18 < var4.field_7452.length; var18++) {
                const var19:
                    | {
                          // 858 obf: g._czt
                          field_7425: number;
                          // 858 obf: g._czu
                          field_7426: number[];
                          // 858 obf: g._czw
                          field_7404: number;
                          // 858 obf: g._czy
                          field_7405: number;
                          // 858 obf: g._daa
                          field_7406: number;
                          // 858 obf: g._dac
                          field_7407: number;
                          // 858 obf: g._dad
                          field_7408: number;
                          // 858 obf: g._daf
                          field_7427: number;
                          // 858 obf: g._dah
                          field_7428: number;
                          // 858 obf: g._dai
                          field_7429: number;
                          // 858 obf: g._dak
                          field_7430: number;
                          // 858 obf: g._dam
                          field_7431: number;
                          // 858 obf: g._dan
                          bgsound_random: number[];
                          // 858 obf: g._dao
                          bgsound_mindelay: number;
                          // 858 obf: g._daq
                          bgsound_maxdelay: number;
                      }
                    | {
                          field_7425: number;
                          field_7426: Float32Array;
                          field_7404: unknown;
                          field_7405: unknown;
                          field_7406: unknown;
                          field_7407: unknown;
                          field_7408: unknown;
                          field_7427: unknown;
                          field_7428: unknown;
                          field_7429: unknown;
                          field_7430: unknown;
                          field_7431: unknown;
                      }
                    | {
                          bgsound_random: unknown;
                          bgsound_mindelay: unknown;
                          bgsound_maxdelay: unknown;
                          field_7426: Float32Array;
                          field_7404: unknown;
                          field_7405: unknown;
                          field_7406: unknown;
                          field_7407: unknown;
                          field_7408: unknown;
                          field_7427: unknown;
                          field_7428: unknown;
                          field_7429: unknown;
                          field_7430: unknown;
                          field_7431: unknown;
                      } = var4.field_7452[var18];
                arg1.p1((var19.bgsound_random as { length: number }).length);
                for (let var20 = 0; var20 < (var19.bgsound_random as { length: number }).length; var20++) {
                    arg1.p2((var19.bgsound_random as number[])[var20]);
                }
                (arg1.p3 as ((arg0: unknown) => void) & typeof arg1.p3)(var19.bgsound_mindelay);
                (arg1.p3 as ((arg0: unknown) => void) & typeof arg1.p3)(var19.bgsound_maxdelay);
                arg1.p3(var19.field_7426[0]);
                arg1.p3(var19.field_7426[1]);
                arg1.p3(var19.field_7426[2]);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_7404);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_7405);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_7406);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_7407);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_7408);
                (arg1.p1 as ((arg0: unknown) => void) & typeof arg1.p1)(var19.field_7427);
                (arg1.p1 as ((arg0: unknown) => void) & typeof arg1.p1)(var19.field_7428);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_7429);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_7430);
                arg1.pFloat(var19.field_7431);
            }
            arg1.p2(var6.length);
            for (let var21 = 0; var21 < var6.length; var21++) {
                const var22 = var6[var21];
                arg1.p4(var22.field_7327);
                arg1.p1(var22.level);
                arg1.p1(var22.field_7436);
                arg1.p1(var22.field_7437 === undefined ? -1 : var22.field_7437);
                arg1.p2(var22.field_7450);
                arg1.p2(var22.tileX$0);
                arg1.p2(var22.tileZ$0);
                var22.aabb.serializeToPacket(arg1);
                arg1.p2(var22.field_7457[0]);
                arg1.p2(var22.field_7457[1]);
                arg1.p2(var22.field_7457[2]);
                arg1.p1(var22.field_7458);
                arg1.p1(var22.field_7459);
                if (var22.active) {
                    arg1.p1(1);
                    arg1.p4(var22.field_7419);
                    arg1.p1(var22.shape);
                    arg1.p1(var22.angle);
                    arg1.p1(var22.field_7434 ? 1 : 0);
                } else {
                    arg1.p1(0);
                }
                if (var22.field_7456) {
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

    // 858 obf: g.erc._rju
    method_5793(
        arg0: {
            field_7446: boolean;
            hillchange_mode: number;
            field_7422: unknown;
            angle: number;
            level: number;
            field_7437: number;
            field_7419: number;
            field_7434: unknown;
            shape: number;
            field_7418: unknown;
            field_7444: number;
            field_7445: unknown;
            tileX$0: number;
            tileZ$0: number;
            field_7455: number;
            field_7435: number[];
        }[],
        arg1: AssetTransferBuffer
    ): void {
        arg1.p2(arg0.length);
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0[var1];
            let var3 = this.field_7461[this.method_5790(var2)];
            var3 = new (
                ModelRT7 as (new (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined, arg4: typeof var3) => ModelRT7) &
                    typeof ModelRT7
            )(undefined, undefined, undefined, undefined, var3);
            if (var2.field_7446 === false && var2.hillchange_mode !== HillChange.field_7231 && var2.field_7422 !== undefined) {
                (this.method_5794 as ((arg0: typeof var2, arg1: typeof var3, arg2: number) => void) & typeof this.method_5794)(
                    var2,
                    var3,
                    var2.angle
                );
            }
            arg1.p1(var2.level);
            arg1.p1(var2.field_7437 === undefined ? -1 : var2.field_7437);
            arg1.p4(var2.field_7419);
            arg1.p1(var2.field_7434 ? 1 : 0);
            arg1.p1(var2.shape);
            arg1.p1(var2.angle);
            arg1.p1(var2.field_7418 ? 1 : 0);
            arg1.p2(var2.field_7444);
            arg1.p1(var2.field_7445 ? 1 : 0);
            arg1.p2(var2.tileX$0);
            arg1.p2(var2.tileZ$0);
            arg1.p1(var2.field_7455);
            if (var2.field_7435 !== undefined) {
                arg1.p1(var2.field_7435.length);
                for (let var4 = 0; var4 < var2.field_7435.length; var4++) {
                    arg1.p2(var2.field_7435[var4]);
                }
            } else {
                arg1.p1(0);
            }
            var3.serializeToPacket(arg1);
            var3.destroy();
        }
    }

    // 858 obf: g.erc._rjv
    method_5794(
        arg0: {
            // 858 obf: g._nfy
            field_7420: number;
            // 858 obf: g._nga
            field_7421: number;
            // 858 obf: g._nfw
            field_7422: { field_7423: number[][]; field_7424: number[][] };
            // 858 obf: g._rhy
            field_7402: number;
            // 858 obf: g._ngb
            hillchange_mode: number;
            // 858 obf: g._ngd
            hillchange_value: number;
        },
        arg1: ModelRT7,
        arg2: number
    ): void {
        const method_6935 = (arg0_2: number, arg1: number) => {
            const var1 = arg0.field_7420;
            const var2 = arg0.field_7421;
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
                return arg0.field_7422.field_7423[var6][var7] - arg0.field_7402;
            }

            if (var8 === 0) {
                const var10 = arg0.field_7422.field_7423[var6][var7];
                const var11 = arg0.field_7422.field_7423[var6][var7 + 1];
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_7402;
            } else if (var9 === 0) {
                return (
                    (arg0.field_7422.field_7423[var6][var7] * (var5 - var8) + arg0.field_7422.field_7423[var6 + 1][var7] * var8) / var5 -
                    arg0.field_7402
                );
            } else {
                const var10 =
                    (arg0.field_7422.field_7423[var6][var7] * (var5 - var8) + arg0.field_7422.field_7423[var6 + 1][var7] * var8) / var5;
                const var11 =
                    (arg0.field_7422.field_7423[var6][var7 + 1] * (var5 - var8) + arg0.field_7422.field_7423[var6 + 1][var7 + 1] * var8) /
                    var5;
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_7402;
            }
        };

        const method_6936 = (arg0_2: number, arg1: number) => {
            if (arg0.field_7422.field_7424 === undefined) {
                return undefined;
            }
            const var1 = arg0.field_7420;
            const var2 = arg0.field_7421;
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
                return arg0.field_7422.field_7424[var6][var7] - arg0.field_7402;
            }

            if (var8 === 0) {
                const var10 = arg0.field_7422.field_7424[var6][var7];
                const var11 = arg0.field_7422.field_7424[var6][var7 + 1];
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_7402;
            } else if (var9 === 0) {
                return (
                    (arg0.field_7422.field_7424[var6][var7] * (var5 - var8) + arg0.field_7422.field_7424[var6 + 1][var7] * var8) / var5 -
                    arg0.field_7402
                );
            } else {
                const var10 =
                    (arg0.field_7422.field_7424[var6][var7] * (var5 - var8) + arg0.field_7422.field_7424[var6 + 1][var7] * var8) / var5;
                const var11 =
                    (arg0.field_7422.field_7424[var6][var7 + 1] * (var5 - var8) + arg0.field_7422.field_7424[var6 + 1][var7 + 1] * var8) /
                    var5;
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_7402;
            }
        };
        if (arg0.hillchange_mode === HillChange.ROTATE$1) {
            const var3 = (arg0.hillchange_value & 255) * 4;
            const var4 = ((arg0.hillchange_value >> 8) & 255) * 4;
            const var5 = ((arg0.hillchange_value >> 16) & 255) << 2;
            const var6 = ((arg0.hillchange_value >> 24) & 255) << 2;
            const var7 = arg1.method_5710(var3, var4, var5, var6, method_6935);
            if (var7 !== undefined) {
                arg1.transform(var7);
            }
        } else {
            arg1.method_5644(
                arg0.hillchange_mode,
                arg0.hillchange_value,
                method_6935,
                method_6936 as (arg0: number, arg1: number) => number
            );
        }
    }

    // 858 obf: g.erc.tidyup
    tidyup(): void {
        for (const var1 in this.field_7461) {
            const var2 = this.field_7461[var1];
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
