import type { AssetTransferBuffer } from '../../AssetTransferBuffer';
import { MapConstants } from '../../../../../constants/MapConstants';
import { quat4 } from '../../../../../glMatrix/quat4';
import { vec3 } from '../../../../../glMatrix/vec3';
import { PointLightConstants } from '../../../../../graphics/runetek7/lighting/PointLightConstants';
import { HillChange } from '../../../../../graphics/runetek7/model/HillChange';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { LocShape } from '../../../config/loctype/LocShape';
import { LODLevel } from '../../../lod/LODLevel';

// 783 obf: g.erc.d
const field_9445 = {};
// 783 obf: g.erc.c
const field_9446 = quat4.create();
// 783 obf: g.erc.b
const field_9447 = vec3.create();
// 783 obf: g.erc.a
const field_9448 = new Float32Array([0, 1, 0]);

// 783 obf: g.erc
export class BuildCombinedLocationWorker {
    // 783 obf: g.erc._rhr
    field_8863!: {
        field_8835: boolean;
        field_8836: unknown;
        hardShadows$0: unknown;
        field_8837: unknown;
        field_8838: number[];
        level: number;
        field_8839: number;
        field_8840: number;
        active: unknown;
        bgsound: number;
        field_8805: number;
        field_8806: number;
        field_8807: number;
        field_8808: unknown;
        field_8809: unknown;
        field_8810: unknown;
        field_8811: unknown;
        field_8812: unknown;
        field_8813: unknown;
        field_8814: unknown;
        field_8815: unknown;
        field_8816: unknown;
        field_8817: unknown;
        bgsound_random: { length: number };
        bgsound_mindelay: unknown;
        bgsound_maxdelay: unknown;
        field_8818: unknown;
        field_8819: unknown;
        field_8820: unknown;
        field_8821: unknown;
    }[];
    // 783 obf: g.erc._rjf
    field_8864!: ModelRT7[];
    // 783 obf: g.erc._czf
    field_8865: number;
    // 783 obf: g.erc.name
    name!: string;

    // 783 obf: g.erc.<init>
    constructor(arg0: AssetTransferBuffer) {
        this.field_8865 = LODLevel.NONE;
        this.method_6747(arg0);
    }

    // 783 obf: g.erc._cwf
    method_6747(arg0: AssetTransferBuffer): void {
        this.field_8865 = arg0.g1();
        const var1 = arg0.g2();
        this.field_8863 = new Array<{
            // 783 obf: g._rjj
            field_8835: boolean;
            // 783 obf: g._rig
            field_8836: unknown;
            // 783 obf: g._xe
            hardShadows$0: unknown;
            // 783 obf: g._dbh
            field_8837: unknown;
            // 783 obf: g._rin
            field_8838: number[];
            // 783 obf: g.level
            level: number;
            // 783 obf: g._dau
            field_8839: number;
            // 783 obf: g._cvr
            field_8840: number;
            // 783 obf: g._dbc
            active: unknown;
            // 783 obf: g._rip
            bgsound: number;
            // 783 obf: g._ric
            field_8805: number;
            // 783 obf: g._rhy
            field_8806: number;
            // 783 obf: g._rie
            field_8807: number;
            // 783 obf: g._czw
            field_8808: unknown;
            // 783 obf: g._czy
            field_8809: unknown;
            // 783 obf: g._daa
            field_8810: unknown;
            // 783 obf: g._dac
            field_8811: unknown;
            // 783 obf: g._dad
            field_8812: unknown;
            // 783 obf: g._riq
            field_8813: unknown;
            // 783 obf: g._rir
            field_8814: unknown;
            // 783 obf: g._ris
            field_8815: unknown;
            // 783 obf: g._riu
            field_8816: unknown;
            // 783 obf: g._riw
            field_8817: unknown;
            // 783 obf: g._dan
            bgsound_random: { length: number };
            // 783 obf: g._dao
            bgsound_mindelay: unknown;
            // 783 obf: g._daq
            bgsound_maxdelay: unknown;
            // 783 obf: g._riy
            field_8818: unknown;
            // 783 obf: g._rja
            field_8819: unknown;
            // 783 obf: g._rjc
            field_8820: unknown;
            // 783 obf: g._rje
            field_8821: unknown;
        }>(var1);
        for (let var2 = 0; var2 < var1; var2++) {
            const var3 = (this.field_8863[var2] = {} as {
                field_8835: boolean;
                field_8836: boolean;
                hardShadows$0: boolean;
                field_8837: boolean;
                field_8838: number[];
                level: number;
                field_8839: number;
                field_8840: number;
                active: boolean;
                bgsound: number;
                field_8805: number;
                field_8806: number;
                field_8807: number;
                field_8808: number;
                field_8809: number;
                field_8810: number;
                field_8811: number;
                field_8812: number;
                field_8813: number;
                field_8814: number;
                field_8815: number;
                field_8816: number;
                field_8817: number;
                bgsound_random: { length: number };
                bgsound_mindelay: number;
                bgsound_maxdelay: number;
                field_8818: number;
                field_8819: number;
                field_8820: number;
                field_8821: number;
            });
            (var3 as typeof var3 & { field_8823: number }).field_8823 = arg0.g4();
            var3.level = arg0.g1();
            var3.field_8839 = arg0.g1();
            (var3 as typeof var3 & { field_8845: number }).field_8845 = arg0.g1();
            (var3 as typeof var3 & { field_8846: number }).field_8846 = arg0.g1();
            (var3 as typeof var3 & { field_8850: number }).field_8850 = arg0.g2s();
            var3.field_8806 = arg0.g2s();
            (var3 as typeof var3 & { field_8851: number }).field_8851 = arg0.g2s();
            (var3 as typeof var3 & { field_8852: number }).field_8852 = arg0.g2s();
            (var3 as typeof var3 & { tileX$0: number }).tileX$0 = arg0.g2();
            (var3 as typeof var3 & { tileZ$0: number }).tileZ$0 = arg0.g2();
            var3.field_8805 = arg0.g3();
            var3.field_8807 = arg0.g3();
            (var3 as typeof var3 & { field_8824: number }).field_8824 = arg0.g2();
            (var3 as typeof var3 & { field_8825: number }).field_8825 = arg0.g2();
            (var3 as typeof var3 & { field_8853: number }).field_8853 = arg0.g2();
            (var3 as typeof var3 & { shape: number }).shape = arg0.g1();
            (var3 as typeof var3 & { angle: number }).angle = arg0.g1();
            (var3 as typeof var3 & { field_8866: boolean }).field_8866 = arg0.g1() === 1;
            var3.field_8837 = !(var3 as typeof var3 & { field_8866: unknown }).field_8866;
            var3.field_8840 = arg0.g1s();
            if (var3.field_8840 === -1) {
                (var3.field_8840 as number | undefined) = undefined;
            }
            var3.active = arg0.g1() === 1;
            var3.field_8836 = arg0.g1() === 1;
            var3.hardShadows$0 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_8822: boolean }).field_8822 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_8844: boolean }).field_8844 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_8858: number }).field_8858 = arg0.g1();
            (var3 as typeof var3 & { hillchange_mode: number }).hillchange_mode = arg0.g1();
            (var3 as typeof var3 & { hillchange_value: number }).hillchange_value = arg0.g2s();
            (var3 as typeof var3 & { field_8849: boolean }).field_8849 = arg0.g1() === 1;
            if (arg0.g1() === 1) {
                (var3 as typeof var3 & { field_8826: unknown }).field_8826 = {};
                (var3 as typeof var3 & { field_8826: { field_8827: Int32Array<ArrayBufferLike>[] } }).field_8826.field_8827 =
                    new Array<Int32Array>(arg0.g1());
                const var4 = arg0.g1();
                for (
                    let var5 = 0;
                    var5 < (var3 as typeof var3 & { field_8826: { field_8827: { length: number } } }).field_8826.field_8827.length;
                    var5++
                ) {
                    (var3 as typeof var3 & { field_8826: { field_8827: Int32Array<ArrayBuffer>[] } }).field_8826.field_8827[var5] =
                        new Int32Array(var4);
                    for (let var6 = 0; var6 < var4; var6++) {
                        (var3 as typeof var3 & { field_8826: { field_8827: number[][] } }).field_8826.field_8827[var5][var6] = arg0.g2s();
                    }
                }
            }
            if (arg0.g1() === 1) {
                if ((var3 as typeof var3 & { field_8826: unknown }).field_8826 === undefined) {
                    (var3 as typeof var3 & { field_8826: unknown }).field_8826 = {};
                }
                (var3 as typeof var3 & { field_8826: { field_8828: Int32Array<ArrayBufferLike>[] } }).field_8826.field_8828 =
                    new Array<Int32Array>(arg0.g1());
                const var7 = arg0.g1();
                for (
                    let var8 = 0;
                    var8 < (var3 as typeof var3 & { field_8826: { field_8828: { length: number } } }).field_8826.field_8828.length;
                    var8++
                ) {
                    (var3 as typeof var3 & { field_8826: { field_8828: Int32Array<ArrayBuffer>[] } }).field_8826.field_8828[var8] =
                        new Int32Array(var7);
                    for (let var9 = 0; var9 < var7; var9++) {
                        (var3 as typeof var3 & { field_8826: { field_8828: number[][] } }).field_8826.field_8828[var8][var9] = arg0.g2s();
                    }
                }
            }
            (var3 as typeof var3 & { field_8847: number }).field_8847 = arg0.g2();
            (var3 as typeof var3 & { field_8848: boolean }).field_8848 = arg0.g1() === 1;
            const var10 = arg0.g1();
            if (var10 > 0) {
                var3.field_8838 = new Array<number>(var10);
                for (let var11 = 0; var11 < var10; var11++) {
                    var3.field_8838[var11] = arg0.g2();
                }
            }
            var3.field_8808 = arg0.g2();
            var3.field_8809 = arg0.g2();
            var3.bgsound = arg0.g2();
            var3.field_8813 = arg0.g1();
            var3.field_8810 = arg0.g2();
            var3.field_8811 = arg0.g2();
            var3.field_8812 = arg0.g2();
            var3.field_8814 = arg0.g1();
            var3.field_8815 = arg0.g2();
            var3.field_8816 = arg0.g2();
            var3.field_8817 = arg0.gFloat();
            const var12 = arg0.g1();
            if (var12 > 0) {
                var3.bgsound_random = new Int32Array(var12);
                for (let var13 = 0; var13 < var12; var13++) {
                    (var3 as typeof var3 & { bgsound_random: number[] }).bgsound_random[var13] = arg0.g2();
                }
                var3.bgsound_mindelay = arg0.g3();
                var3.bgsound_maxdelay = arg0.g3();
                (var3 as typeof var3 & { field_8867: number }).field_8867 = arg0.g1();
                var3.field_8818 = arg0.g1();
                var3.field_8819 = arg0.g2();
                var3.field_8820 = arg0.g2();
                var3.field_8821 = arg0.gFloat();
            }
        }
        const var14 = arg0.g2();
        this.field_8864 = new Array<ModelRT7>(var14);
        for (let var15 = 0; var15 < var14; var15++) {
            const var16 = arg0.g4();
            this.field_8864[var16] = new ModelRT7(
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

    // 783 obf: g.erc._cwq
    method_6748(arg0?: unknown, arg1?: unknown, arg2?: unknown): void {}

    // 783 obf: g.erc._cws
    method_6749(arg0?: unknown, arg1?: unknown): void {}

    // 783 obf: g.erc._qf
    service(arg0?: unknown, arg1?: unknown): boolean {
        return true;
    }

    // 783 obf: g.erc._rjh
    method_6750(arg0: {
        // 783 obf: g._cvs
        shape: number;
        // 783 obf: g._cvv
        field_8822: unknown;
        // 783 obf: g._bfl
        field_8823: number;
    }): number {
        return arg0.shape | ((arg0.field_8822 ? 1 : 0) << 8) | (arg0.field_8823 << 9);
    }

    // 783 obf: g.erc._cwu
    serializeForTransfer(arg0: AssetTransferBuffer): void {
        const var1 = new Array<{
            // 783 obf: g.level
            level: number;
            // 783 obf: g._dau
            field_8839: number;
            // 783 obf: g._cvr
            field_8840: number;
            // 783 obf: g._hcj
            field_8611: number;
            // 783 obf: g._hcl
            field_8612: number;
            // 783 obf: g._pmf
            field_8841: unknown;
            // 783 obf: g._pmg
            field_8842: unknown;
            // 783 obf: g._xe
            hardShadows$0: unknown;
            // 783 obf: g._dbh
            field_8837: unknown;
            // 783 obf: g._rin
            field_8838: number[];
            // 783 obf: g._cab
            faceCount: number;
            // 783 obf: g._cvg
            field_8843: {
                field_8844: unknown;
                level: number;
                field_8845: number;
                field_8846: number;
                angle: number;
                shape: number;
                inRemoveRoofArea: unknown;
                field_8835: boolean;
                field_8847: number;
                field_8848: unknown;
                field_8849: boolean;
                hillchange_mode: number;
                field_8826: unknown;
                field_8850: number;
                field_8806: number;
                field_8851: number;
                field_8852: number;
                field_8839: number;
                field_8840: number;
                field_8853: number;
                tileX$0: number;
                tileZ$0: number;
                field_8824: number;
                field_8825: number;
                active: unknown;
                field_8823: number;
                field_8837: unknown;
            }[];
            // 783 obf: g._pmi
            field_8854: {
                _internal_czt: number;
                field_8829: Float32Array;
                field_8808: unknown;
                field_8809: unknown;
                field_8810: unknown;
                field_8811: unknown;
                field_8812: unknown;
                field_8830: unknown;
                field_8831: unknown;
                field_8832: unknown;
                field_8833: unknown;
                field_8834: unknown;
            }[];
            // 783 obf: g._pmj
            field_8855: {
                bgsound_random: unknown;
                bgsound_mindelay: unknown;
                bgsound_maxdelay: unknown;
                field_8829: Float32Array;
                field_8808: unknown;
                field_8809: unknown;
                field_8810: unknown;
                field_8811: unknown;
                field_8812: unknown;
                field_8830: unknown;
                field_8831: unknown;
                field_8832: unknown;
                field_8833: unknown;
                field_8834: unknown;
            }[];
            // 783 obf: g._rjl
            field_8856: number;
            // 783 obf: g._rjm
            field_8857: number;
        }>(0);
        const var2 = new Array<{
            // 783 obf: g._hph
            field_8849: boolean;
            // 783 obf: g._ngb
            hillchange_mode: number;
            // 783 obf: g._nfw
            field_8826: unknown;
            // 783 obf: g._cvu
            angle: number;
            // 783 obf: g.level
            level: number;
            // 783 obf: g._cvr
            field_8840: number;
            // 783 obf: g._bfl
            field_8823: number;
            // 783 obf: g._dbh
            field_8837: unknown;
            // 783 obf: g._cvs
            shape: number;
            // 783 obf: g._cvv
            field_8822: unknown;
            // 783 obf: g._cvp
            field_8847: number;
            // 783 obf: g._cvz
            field_8848: unknown;
            // 783 obf: g._dbe
            tileX$0: number;
            // 783 obf: g._dbg
            tileZ$0: number;
            // 783 obf: g._hoe
            field_8858: number;
            // 783 obf: g._rin
            field_8838: number[];
        }>(0);
        for (let var3 = 0; var3 < this.field_8863.length; var3++) {
            const var4 = this.field_8863[var3];
            const var5 = (this.method_6750 as ((arg0: typeof var4) => number) & typeof this.method_6750)(var4);
            const var6 = this.field_8864[var5];
            if (var6 === undefined) {
                throw new Error('2870 ');
            }
            const var7 = var6.method_6658()!.getPrimaryTextureAtlasID();
            const var8 = var6.method_6658()!.getSecondaryTextureAtlasID();
            let var9 = 0;
            let var10 = false;
            const var11 = var6.method_6659();
            for (let var12 = 0; var12 < var11!.length; var12++) {
                if ((var11![var12] as NonNullable<typeof var11>[number] & { field_8690: unknown }).field_8690) {
                    var10 = true;
                }
                var9 += var11![var12].faceCount;
            }
            var4.field_8835 = true;
            if (var4.field_8836) {
                (var2.push as ((arg0: typeof var4) => number) & typeof var2.push)(var4);
                var4.field_8835 = false;
            }
            let var13 = false;
            for (let var14 = 0; var14 < var1.length; var14++) {
                const var15 = var1[var14];
                if (var7 !== -1 && var15.field_8611 !== -1 && var7 !== var15.field_8611) {
                    continue;
                }
                if (var8 !== -1 && var15.field_8612 !== -1 && var8 !== var15.field_8612) {
                    continue;
                }
                if (var4.hardShadows$0 !== var15.hardShadows$0) {
                    continue;
                }
                if (var4.field_8837 !== var15.field_8837) {
                    continue;
                }
                if (var4.field_8838 !== undefined) {
                    const var16 = new Array<number>(0);
                    _rjk: for (let var17 = 0; var17 < var4.field_8838.length; var17++) {
                        if (var15.field_8838 !== undefined) {
                            for (let var18 = 0; var18 < var15.field_8838.length; var18++) {
                                if (var15.field_8838[var18] === var4.field_8838[var17]) {
                                    continue _rjk;
                                }
                            }
                        }
                        var16.push(var4.field_8838[var17]);
                    }
                    if (var16.length > 0) {
                        if (var15.field_8838 !== undefined && var16.length > PointLightConstants.MAX_MODEL_POINTLIGHTS - var15.field_8838.length) {
                            continue;
                        }
                        for (let var19 = 0; var19 < var16.length; var19++) {
                            if (var15.field_8838 === undefined) {
                                var15.field_8838 = new Array<number>(1);
                                var15.field_8838[0] = var16[var19];
                            } else {
                                var15.field_8838.push(var16[var19]);
                            }
                        }
                    }
                }
                if ((var9 + var15.faceCount) * 3 > 65535) {
                    continue;
                }
                var15.faceCount += var9;
                if (var15.field_8611 === -1) {
                    var15.field_8611 = var7;
                }
                if (var15.field_8612 === -1) {
                    var15.field_8612 = var8;
                }
                (var15.field_8843.push as ((arg0: typeof var4) => number) & typeof var15.field_8843.push)(var4);
                this.method_6751(var4, var15.field_8854, var15.field_8855);
                var13 = true;
                break;
            }
            if (!var13) {
                const var20 = new Array<{
                    _internal_czt: number;
                    field_8829: Float32Array;
                    field_8808: unknown;
                    field_8809: unknown;
                    field_8810: unknown;
                    field_8811: unknown;
                    field_8812: unknown;
                    field_8830: unknown;
                    field_8831: unknown;
                    field_8832: unknown;
                    field_8833: unknown;
                    field_8834: unknown;
                }>(0);
                const var21 = new Array<{
                    // 783 obf: g._dan
                    bgsound_random: unknown;
                    // 783 obf: g._dao
                    bgsound_mindelay: unknown;
                    // 783 obf: g._daq
                    bgsound_maxdelay: unknown;
                    // 783 obf: g._czu
                    field_8829: Float32Array;
                    // 783 obf: g._czw
                    field_8808: unknown;
                    // 783 obf: g._czy
                    field_8809: unknown;
                    // 783 obf: g._daa
                    field_8810: unknown;
                    // 783 obf: g._dac
                    field_8811: unknown;
                    // 783 obf: g._dad
                    field_8812: unknown;
                    // 783 obf: g._daf
                    field_8830: unknown;
                    // 783 obf: g._dah
                    field_8831: unknown;
                    // 783 obf: g._dai
                    field_8832: unknown;
                    // 783 obf: g._dak
                    field_8833: unknown;
                    // 783 obf: g._dam
                    field_8834: unknown;
                }>(0);
                this.method_6751(var4, var20, var21);
                const var22 = {
                    level: var4.level,
                    field_8839: var4.field_8839,
                    field_8840: var4.field_8840,
                    field_8611: var7,
                    field_8612: var8,
                    field_8841: var6.method_6672(),
                    field_8842: var6.method_6671(),
                    hardShadows$0: var4.hardShadows$0,
                    field_8837: var4.field_8837,
                    field_8838: var4.field_8838,
                    faceCount: var9,
                    field_8843: [var4],
                    field_8854: var20,
                    field_8855: var21,
                    field_8856: var4.active ? 1 : 0,
                    field_8857: var4.field_8835 ? 0 : 1
                };
                (var1.push as ((arg0: typeof var22) => number) & typeof var1.push)(var22);
            }
        }
        this.method_6752(var1, arg0);
        this.method_6753(var2, arg0);
    }

    // 783 obf: g.erc._rjn
    method_6751(
        arg0: {
            // 783 obf: g._rip
            bgsound: number;
            // 783 obf: g._ric
            field_8805: number;
            // 783 obf: g._rhy
            field_8806: number;
            // 783 obf: g._rie
            field_8807: number;
            // 783 obf: g._czw
            field_8808: unknown;
            // 783 obf: g._czy
            field_8809: unknown;
            // 783 obf: g._daa
            field_8810: unknown;
            // 783 obf: g._dac
            field_8811: unknown;
            // 783 obf: g._dad
            field_8812: unknown;
            // 783 obf: g._riq
            field_8813: unknown;
            // 783 obf: g._rir
            field_8814: unknown;
            // 783 obf: g._ris
            field_8815: unknown;
            // 783 obf: g._riu
            field_8816: unknown;
            // 783 obf: g._riw
            field_8817: unknown;
            // 783 obf: g._dan
            bgsound_random?: { length: number };
            // 783 obf: g._dao
            bgsound_mindelay: unknown;
            // 783 obf: g._daq
            bgsound_maxdelay: unknown;
            // 783 obf: g._riy
            field_8818: unknown;
            // 783 obf: g._rja
            field_8819: unknown;
            // 783 obf: g._rjc
            field_8820: unknown;
            // 783 obf: g._rje
            field_8821: unknown;
        },
        arg1: {
            _internal_czt: number;
            field_8829: Float32Array;
            field_8808: unknown;
            field_8809: unknown;
            field_8810: unknown;
            field_8811: unknown;
            field_8812: unknown;
            field_8830: unknown;
            field_8831: unknown;
            field_8832: unknown;
            field_8833: unknown;
            field_8834: unknown;
        }[],
        arg2: {
            bgsound_random: unknown;
            bgsound_mindelay: unknown;
            bgsound_maxdelay: unknown;
            field_8829: Float32Array;
            field_8808: unknown;
            field_8809: unknown;
            field_8810: unknown;
            field_8811: unknown;
            field_8812: unknown;
            field_8830: unknown;
            field_8831: unknown;
            field_8832: unknown;
            field_8833: unknown;
            field_8834: unknown;
        }[]
    ): void {
        if (arg0.bgsound >= 0) {
            const var1: Float32Array = vec3.create();
            var1[0] = arg0.field_8805;
            var1[1] = arg0.field_8806;
            var1[2] = arg0.field_8807;
            const var2 = {
                _internal_czt: arg0.bgsound,
                field_8829: var1,
                field_8808: arg0.field_8808,
                field_8809: arg0.field_8809,
                field_8810: arg0.field_8810,
                field_8811: arg0.field_8811,
                field_8812: arg0.field_8812,
                field_8830: arg0.field_8813,
                field_8831: arg0.field_8814,
                field_8832: arg0.field_8815,
                field_8833: arg0.field_8816,
                field_8834: arg0.field_8817
            };
            arg1.push(var2);
        }
        if (arg0.bgsound_random !== undefined && arg0.bgsound_random.length > 0) {
            const var3: Float32Array = vec3.create();
            var3[0] = arg0.field_8805;
            var3[1] = arg0.field_8806;
            var3[2] = arg0.field_8807;
            const var4 = {
                bgsound_random: arg0.bgsound_random,
                bgsound_mindelay: arg0.bgsound_mindelay,
                bgsound_maxdelay: arg0.bgsound_maxdelay,
                field_8829: var3,
                field_8808: arg0.field_8808,
                field_8809: arg0.field_8809,
                field_8810: arg0.field_8810,
                field_8811: arg0.field_8811,
                field_8812: arg0.field_8812,
                field_8830: arg0.field_8813,
                field_8831: arg0.field_8818,
                field_8832: arg0.field_8819,
                field_8833: arg0.field_8820,
                field_8834: arg0.field_8821
            };
            arg2.push(var4);
        }
    }

    // 783 obf: g.erc._rjp
    method_6752(
        arg0: {
            field_8843: {
                field_8844: unknown;
                level: number;
                field_8845: number;
                field_8846: number;
                angle: number;
                shape: number;
                inRemoveRoofArea: unknown;
                field_8835: boolean;
                field_8847: number;
                field_8848: unknown;
                field_8849: boolean;
                hillchange_mode: number;
                field_8826: unknown;
                field_8850: number;
                field_8806: number;
                field_8851: number;
                field_8852: number;
                field_8839: number;
                field_8840: number;
                field_8853: number;
                tileX$0: number;
                tileZ$0: number;
                field_8824: number;
                field_8825: number;
                active: unknown;
                field_8823: number;
                field_8837: unknown;
            }[];
            hardShadows$0: unknown;
            field_8837: unknown;
            field_8838: number[];
            field_8854: {
                _internal_czt: number;
                field_8829: Float32Array;
                field_8808: unknown;
                field_8809: unknown;
                field_8810: unknown;
                field_8811: unknown;
                field_8812: unknown;
                field_8830: unknown;
                field_8831: unknown;
                field_8832: unknown;
                field_8833: unknown;
                field_8834: unknown;
            }[];
            field_8855: {
                bgsound_random: unknown;
                bgsound_mindelay: unknown;
                bgsound_maxdelay: unknown;
                field_8829: Float32Array;
                field_8808: unknown;
                field_8809: unknown;
                field_8810: unknown;
                field_8811: unknown;
                field_8812: unknown;
                field_8830: unknown;
                field_8831: unknown;
                field_8832: unknown;
                field_8833: unknown;
                field_8834: unknown;
            }[];
        }[],
        arg1: AssetTransferBuffer
    ): void {
        const var1 = arg1.getPos();
        arg1.setPos(var1 + 2);
        let var2 = 0;
        for (let var3 = 0; var3 < arg0.length; var3++) {
            const var4 = arg0[var3];
            const var5 = new Array<ModelRT7>(var4.field_8843.length);
            const var6 = new Array<{
                // 783 obf: g._dbc
                active: boolean;
                // 783 obf: g._bfl
                field_8823: number;
                // 783 obf: g._cvs
                shape: number;
                // 783 obf: g._cvu
                angle: number;
                // 783 obf: g._dbh
                field_8837: unknown;
                // 783 obf: g._dbk
                field_8859: boolean;
                // 783 obf: g._das
                field_8735: number;
                // 783 obf: g.level
                level: number;
                // 783 obf: g._dau
                field_8839: number;
                // 783 obf: g._cvr
                field_8840: number;
                // 783 obf: g._dbi
                field_8853: number;
                // 783 obf: g._dbe
                tileX$0: number;
                // 783 obf: g._dbg
                tileZ$0: number;
                // 783 obf: g._daw
                aabb: {
                    serializeToPacket: (arg0: AssetTransferBuffer) => void;
                };
                // 783 obf: g._dba
                field_8860: Float32Array;
                // 783 obf: g._rjr
                field_8861: number;
                // 783 obf: g._rjs
                field_8862: number;
            }>(var4.field_8843.length);
            let var7 = 0;
            for (let var8 = 0; var8 < var4.field_8843.length; var8++) {
                const var9 = var4.field_8843[var8];
                if (var9.field_8844) {
                    var5.length--;
                    var6.length--;
                    var7++;
                    continue;
                }
                const var10 = this.field_8864[(this.method_6750 as ((arg0: typeof var9) => number) & typeof this.method_6750)(var9)];
                const var11 = var9.level + 1;
                const var12 =
                    var11 |
                    (var9.field_8845 << 3) |
                    (var9.field_8846 << 9) |
                    (var9.angle << 15) |
                    (var9.shape << 17) |
                    ((var9.inRemoveRoofArea ? 1 : 0) << 22) |
                    ((var9.field_8835 ? 1 : 0) << 23);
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
                    LocShape.method_6688 as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3: boolean,
                        arg4: typeof field_9445
                    ) => ReturnType<typeof LocShape.method_6688>) &
                        typeof LocShape.method_6688
                )(var9.shape, var9.angle, var9.field_8847, var9.field_8848 as boolean, field_9445);
                if ((field_9445 as typeof field_9445 & { field_8752: number }).field_8752 !== (var9.angle * Math.PI) / 2) {
                    var13.rotate(
                        quat4.fromAngleAxis(field_9448, (field_9445 as typeof field_9445 & { field_8752: number }).field_8752, field_9446),
                        true
                    );
                } else if (var9.angle !== 0) {
                    var13.zoneAngle(var9.angle, true);
                }

                if (var9.field_8849 === false && var9.hillchange_mode !== HillChange.field_8639 && var9.field_8826 !== undefined) {
                    (this.method_6754 as ((arg0: typeof var9, arg1: typeof var13, arg2: number) => void) & typeof this.method_6754)(
                        var9,
                        var13,
                        0
                    );
                }
                field_9447[0] = var9.field_8850 + (field_9445 as typeof field_9445 & { field_8753: number }).field_8753;
                field_9447[1] = var9.field_8806 + var9.field_8851;
                field_9447[2] = var9.field_8852 + (field_9445 as typeof field_9445 & { field_8754: number }).field_8754;
                var13.translate(field_9447);
                var5[var8 - var7] = var13;
                (var6[var8 - var7] as
                    | {
                          // 783 obf: g._dbc
                          active: boolean;
                          // 783 obf: g._bfl
                          field_8823: number;
                          // 783 obf: g._cvs
                          shape: number;
                          // 783 obf: g._cvu
                          angle: number;
                          // 783 obf: g._dbh
                          field_8837: unknown;
                          // 783 obf: g._dbk
                          field_8859: boolean;
                          // 783 obf: g._das
                          field_8735: number;
                          // 783 obf: g.level
                          level: number;
                          // 783 obf: g._dau
                          field_8839: number;
                          // 783 obf: g._cvr
                          field_8840: number;
                          // 783 obf: g._dbi
                          field_8853: number;
                          // 783 obf: g._dbe
                          tileX$0: number;
                          // 783 obf: g._dbg
                          tileZ$0: number;
                          // 783 obf: g._daw
                          aabb: {
                              serializeToPacket: (arg0: AssetTransferBuffer) => void;
                          };
                          // 783 obf: g._dba
                          field_8860: Float32Array;
                          // 783 obf: g._rjr
                          field_8861: number;
                          // 783 obf: g._rjs
                          field_8862: number;
                      }
                    | {
                          field_8735: number;
                          level: number;
                          field_8839: number;
                          field_8840: number;
                          field_8853: number;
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
                          field_8860: Float32Array<ArrayBuffer>;
                          field_8861: number;
                          field_8862: number;
                      }) = {
                    field_8735: var12,
                    level: var9.level,
                    field_8839: var9.field_8839,
                    field_8840: var9.field_8840,
                    field_8853: var9.field_8853,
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
                    field_8860: vec3.create(field_9447),
                    field_8861: var9.field_8824 / MapConstants.FINE_PER_TILE,
                    field_8862: var9.field_8825 / MapConstants.FINE_PER_TILE
                };
                if (var9.active) {
                    var6[var8 - var7].active = true;
                    var6[var8 - var7].field_8823 = var9.field_8823;
                    var6[var8 - var7].shape = var9.shape;
                    var6[var8 - var7].angle = var9.angle;
                    var6[var8 - var7].field_8837 = var9.field_8837;
                }
                if (!var9.field_8835) {
                    var6[var8 - var7].field_8859 = true;
                }
            }
            if (var5.length === 0) {
                continue;
            }
            const var14 = new ModelRT7(undefined, undefined, undefined, undefined, undefined, var5);
            arg1.p1(var14.method_6672() ? 1 : 0);
            arg1.p1(var14.method_6671() ? 1 : 0);
            arg1.p1(var4.hardShadows$0 ? 1 : 0);
            arg1.p1(var4.field_8837 ? 1 : 0);
            if (var4.field_8838 !== undefined) {
                arg1.p2(var4.field_8838.length);
                for (let var15 = 0; var15 < var4.field_8838.length; var15++) {
                    arg1.p2(var4.field_8838[var15]);
                }
            } else {
                arg1.p2(0);
            }
            arg1.p2(var4.field_8854.length);
            for (let var16 = 0; var16 < var4.field_8854.length; var16++) {
                const var17:
                    | {
                          // 783 obf: g._internal_czt
                          _internal_czt: number;
                          // 783 obf: g._czu
                          field_8829: number[];
                          // 783 obf: g._czw
                          field_8808: number;
                          // 783 obf: g._czy
                          field_8809: number;
                          // 783 obf: g._daa
                          field_8810: number;
                          // 783 obf: g._dac
                          field_8811: number;
                          // 783 obf: g._dad
                          field_8812: number;
                          // 783 obf: g._daf
                          field_8830: number;
                          // 783 obf: g._dah
                          field_8831: number;
                          // 783 obf: g._dai
                          field_8832: number;
                          // 783 obf: g._dak
                          field_8833: number;
                          // 783 obf: g._dam
                          field_8834: number;
                          // 783 obf: g._dan
                          bgsound_random: number[];
                          // 783 obf: g._dao
                          bgsound_mindelay: number;
                          // 783 obf: g._daq
                          bgsound_maxdelay: number;
                      }
                    | {
                          _internal_czt: number;
                          field_8829: Float32Array;
                          field_8808: unknown;
                          field_8809: unknown;
                          field_8810: unknown;
                          field_8811: unknown;
                          field_8812: unknown;
                          field_8830: unknown;
                          field_8831: unknown;
                          field_8832: unknown;
                          field_8833: unknown;
                          field_8834: unknown;
                      }
                    | {
                          bgsound_random: unknown;
                          bgsound_mindelay: unknown;
                          bgsound_maxdelay: unknown;
                          field_8829: Float32Array;
                          field_8808: unknown;
                          field_8809: unknown;
                          field_8810: unknown;
                          field_8811: unknown;
                          field_8812: unknown;
                          field_8830: unknown;
                          field_8831: unknown;
                          field_8832: unknown;
                          field_8833: unknown;
                          field_8834: unknown;
                      } = var4.field_8854[var16];
                arg1.p2(var17._internal_czt);
                arg1.p3(var17.field_8829[0]);
                arg1.p3(var17.field_8829[1]);
                arg1.p3(var17.field_8829[2]);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_8808);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_8809);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_8810);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_8811);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_8812);
                (arg1.p1 as ((arg0: unknown) => void) & typeof arg1.p1)(var17.field_8830);
                (arg1.p1 as ((arg0: unknown) => void) & typeof arg1.p1)(var17.field_8831);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_8832);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_8833);
                arg1.pFloat(var17.field_8834);
            }
            arg1.p2(var4.field_8855.length);
            for (let var18 = 0; var18 < var4.field_8855.length; var18++) {
                const var19:
                    | {
                          // 783 obf: g._internal_czt
                          _internal_czt: number;
                          // 783 obf: g._czu
                          field_8829: number[];
                          // 783 obf: g._czw
                          field_8808: number;
                          // 783 obf: g._czy
                          field_8809: number;
                          // 783 obf: g._daa
                          field_8810: number;
                          // 783 obf: g._dac
                          field_8811: number;
                          // 783 obf: g._dad
                          field_8812: number;
                          // 783 obf: g._daf
                          field_8830: number;
                          // 783 obf: g._dah
                          field_8831: number;
                          // 783 obf: g._dai
                          field_8832: number;
                          // 783 obf: g._dak
                          field_8833: number;
                          // 783 obf: g._dam
                          field_8834: number;
                          // 783 obf: g._dan
                          bgsound_random: number[];
                          // 783 obf: g._dao
                          bgsound_mindelay: number;
                          // 783 obf: g._daq
                          bgsound_maxdelay: number;
                      }
                    | {
                          _internal_czt: number;
                          field_8829: Float32Array;
                          field_8808: unknown;
                          field_8809: unknown;
                          field_8810: unknown;
                          field_8811: unknown;
                          field_8812: unknown;
                          field_8830: unknown;
                          field_8831: unknown;
                          field_8832: unknown;
                          field_8833: unknown;
                          field_8834: unknown;
                      }
                    | {
                          bgsound_random: unknown;
                          bgsound_mindelay: unknown;
                          bgsound_maxdelay: unknown;
                          field_8829: Float32Array;
                          field_8808: unknown;
                          field_8809: unknown;
                          field_8810: unknown;
                          field_8811: unknown;
                          field_8812: unknown;
                          field_8830: unknown;
                          field_8831: unknown;
                          field_8832: unknown;
                          field_8833: unknown;
                          field_8834: unknown;
                      } = var4.field_8855[var18];
                arg1.p1((var19.bgsound_random as { length: number }).length);
                for (let var20 = 0; var20 < (var19.bgsound_random as { length: number }).length; var20++) {
                    arg1.p2((var19.bgsound_random as number[])[var20]);
                }
                (arg1.p3 as ((arg0: unknown) => void) & typeof arg1.p3)(var19.bgsound_mindelay);
                (arg1.p3 as ((arg0: unknown) => void) & typeof arg1.p3)(var19.bgsound_maxdelay);
                arg1.p3(var19.field_8829[0]);
                arg1.p3(var19.field_8829[1]);
                arg1.p3(var19.field_8829[2]);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_8808);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_8809);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_8810);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_8811);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_8812);
                (arg1.p1 as ((arg0: unknown) => void) & typeof arg1.p1)(var19.field_8830);
                (arg1.p1 as ((arg0: unknown) => void) & typeof arg1.p1)(var19.field_8831);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_8832);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_8833);
                arg1.pFloat(var19.field_8834);
            }
            arg1.p2(var6.length);
            for (let var21 = 0; var21 < var6.length; var21++) {
                const var22 = var6[var21];
                arg1.p4(var22.field_8735);
                arg1.p1(var22.level);
                arg1.p1(var22.field_8839);
                arg1.p1(var22.field_8840 === undefined ? -1 : var22.field_8840);
                arg1.p2(var22.field_8853);
                arg1.p2(var22.tileX$0);
                arg1.p2(var22.tileZ$0);
                var22.aabb.serializeToPacket(arg1);
                arg1.p2(var22.field_8860[0]);
                arg1.p2(var22.field_8860[1]);
                arg1.p2(var22.field_8860[2]);
                arg1.p1(var22.field_8861);
                arg1.p1(var22.field_8862);
                if (var22.active) {
                    arg1.p1(1);
                    arg1.p4(var22.field_8823);
                    arg1.p1(var22.shape);
                    arg1.p1(var22.angle);
                    arg1.p1(var22.field_8837 ? 1 : 0);
                } else {
                    arg1.p1(0);
                }
                if (var22.field_8859) {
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

    // 783 obf: g.erc._rju
    method_6753(
        arg0: {
            field_8849: boolean;
            hillchange_mode: number;
            field_8826: unknown;
            angle: number;
            level: number;
            field_8840: number;
            field_8823: number;
            field_8837: unknown;
            shape: number;
            field_8822: unknown;
            field_8847: number;
            field_8848: unknown;
            tileX$0: number;
            tileZ$0: number;
            field_8858: number;
            field_8838: number[];
        }[],
        arg1: AssetTransferBuffer
    ): void {
        arg1.p2(arg0.length);
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0[var1];
            let var3 = this.field_8864[this.method_6750(var2)];
            var3 = new (
                ModelRT7 as (new (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined, arg4: typeof var3) => ModelRT7) &
                    typeof ModelRT7
            )(undefined, undefined, undefined, undefined, var3);
            if (var2.field_8849 === false && var2.hillchange_mode !== HillChange.field_8639 && var2.field_8826 !== undefined) {
                (this.method_6754 as ((arg0: typeof var2, arg1: typeof var3, arg2: number) => void) & typeof this.method_6754)(
                    var2,
                    var3,
                    var2.angle
                );
            }
            arg1.p1(var2.level);
            arg1.p1(var2.field_8840 === undefined ? -1 : var2.field_8840);
            arg1.p4(var2.field_8823);
            arg1.p1(var2.field_8837 ? 1 : 0);
            arg1.p1(var2.shape);
            arg1.p1(var2.angle);
            arg1.p1(var2.field_8822 ? 1 : 0);
            arg1.p2(var2.field_8847);
            arg1.p1(var2.field_8848 ? 1 : 0);
            arg1.p2(var2.tileX$0);
            arg1.p2(var2.tileZ$0);
            arg1.p1(var2.field_8858);
            if (var2.field_8838 !== undefined) {
                arg1.p1(var2.field_8838.length);
                for (let var4 = 0; var4 < var2.field_8838.length; var4++) {
                    arg1.p2(var2.field_8838[var4]);
                }
            } else {
                arg1.p1(0);
            }
            var3.serializeToPacket(arg1);
            var3.destroy();
        }
    }

    // 783 obf: g.erc._rjv
    method_6754(
        arg0: {
            // 783 obf: g._nfy
            field_8824: number;
            // 783 obf: g._nga
            field_8825: number;
            // 783 obf: g._nfw
            field_8826: { field_8827: number[][]; field_8828: number[][] };
            // 783 obf: g._rhy
            field_8806: number;
            // 783 obf: g._ngb
            hillchange_mode: number;
            // 783 obf: g._ngd
            hillchange_value: number;
        },
        arg1: ModelRT7,
        arg2: number
    ): void {
        const method_7956 = (arg0_2: number, arg1: number) => {
            const var1 = arg0.field_8824;
            const var2 = arg0.field_8825;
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
                return arg0.field_8826.field_8827[var6][var7] - arg0.field_8806;
            }

            if (var8 === 0) {
                const var10 = arg0.field_8826.field_8827[var6][var7];
                const var11 = arg0.field_8826.field_8827[var6][var7 + 1];
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_8806;
            } else if (var9 === 0) {
                return (
                    (arg0.field_8826.field_8827[var6][var7] * (var5 - var8) + arg0.field_8826.field_8827[var6 + 1][var7] * var8) / var5 -
                    arg0.field_8806
                );
            } else {
                const var10 =
                    (arg0.field_8826.field_8827[var6][var7] * (var5 - var8) + arg0.field_8826.field_8827[var6 + 1][var7] * var8) / var5;
                const var11 =
                    (arg0.field_8826.field_8827[var6][var7 + 1] * (var5 - var8) + arg0.field_8826.field_8827[var6 + 1][var7 + 1] * var8) /
                    var5;
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_8806;
            }
        };

        const method_7957 = (arg0_2: number, arg1: number) => {
            if (arg0.field_8826.field_8828 === undefined) {
                return undefined;
            }
            const var1 = arg0.field_8824;
            const var2 = arg0.field_8825;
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
                return arg0.field_8826.field_8828[var6][var7] - arg0.field_8806;
            }

            if (var8 === 0) {
                const var10 = arg0.field_8826.field_8828[var6][var7];
                const var11 = arg0.field_8826.field_8828[var6][var7 + 1];
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_8806;
            } else if (var9 === 0) {
                return (
                    (arg0.field_8826.field_8828[var6][var7] * (var5 - var8) + arg0.field_8826.field_8828[var6 + 1][var7] * var8) / var5 -
                    arg0.field_8806
                );
            } else {
                const var10 =
                    (arg0.field_8826.field_8828[var6][var7] * (var5 - var8) + arg0.field_8826.field_8828[var6 + 1][var7] * var8) / var5;
                const var11 =
                    (arg0.field_8826.field_8828[var6][var7 + 1] * (var5 - var8) + arg0.field_8826.field_8828[var6 + 1][var7 + 1] * var8) /
                    var5;
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_8806;
            }
        };
        if (arg0.hillchange_mode === HillChange.ROTATE$1) {
            const var3 = (arg0.hillchange_value & 255) * 4;
            const var4 = ((arg0.hillchange_value >> 8) & 255) * 4;
            const var5 = ((arg0.hillchange_value >> 16) & 255) << 2;
            const var6 = ((arg0.hillchange_value >> 24) & 255) << 2;
            const var7 = arg1.method_6670(var3, var4, var5, var6, method_7956);
            if (var7 !== undefined) {
                arg1.transform(var7);
            }
        } else {
            arg1.method_6604(
                arg0.hillchange_mode,
                arg0.hillchange_value,
                method_7956,
                method_7957 as (arg0: number, arg1: number) => number
            );
        }
    }

    // 783 obf: g.erc.tidyup
    tidyup(): void {
        for (const var1 in this.field_8864) {
            const var2 = this.field_8864[var1];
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
