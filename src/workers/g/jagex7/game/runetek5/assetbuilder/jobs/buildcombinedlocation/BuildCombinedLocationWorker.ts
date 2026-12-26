import type { AssetTransferBuffer } from '../../AssetTransferBuffer';
import { MapConstants } from '../../../../../constants/MapConstants';
import { quat4 } from '../../../../../glMatrix/quat4';
import { vec3 } from '../../../../../glMatrix/vec3';
import { PointLightConstants } from '../../../../../graphics/runetek7/lighting/PointLightConstants';
import { HillChange } from '../../../../../graphics/runetek7/model/HillChange';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { LocShape } from '../../../config/loctype/LocShape';
import { LODLevel } from '../../../lod/LODLevel';

// 780 obf: g.erc.d
const field_9416 = {};
// 780 obf: g.erc.c
const field_9417 = quat4.create();
// 780 obf: g.erc.b
const field_9418 = vec3.create();
// 780 obf: g.erc.a
const field_9419 = new Float32Array([0, 1, 0]);

// 780 obf: g.erc
export class BuildCombinedLocationWorker {
    // 780 obf: g.erc._rhr
    field_8834!: {
        field_8806: boolean;
        field_8807: unknown;
        hardShadows$0: unknown;
        field_8808: unknown;
        field_8809: number[];
        level: number;
        field_8810: number;
        field_8811: number;
        active: unknown;
        bgsound: number;
        field_8776: number;
        field_8777: number;
        field_8778: number;
        field_8779: unknown;
        _internal_czy: unknown;
        field_8780: unknown;
        field_8781: unknown;
        field_8782: unknown;
        field_8783: unknown;
        field_8784: unknown;
        field_8785: unknown;
        field_8786: unknown;
        field_8787: unknown;
        bgsound_random: { length: number };
        bgsound_mindelay: unknown;
        bgsound_maxdelay: unknown;
        field_8788: unknown;
        field_8789: unknown;
        field_8790: unknown;
        field_8791: unknown;
    }[];
    // 780 obf: g.erc._rjf
    field_8835!: ModelRT7[];
    // 780 obf: g.erc._czf
    field_8836: number;
    // 780 obf: g.erc.name
    name!: string;

    // 780 obf: g.erc.<init>
    constructor(arg0: AssetTransferBuffer) {
        this.field_8836 = LODLevel.NONE;
        this.method_6720(arg0);
    }

    // 780 obf: g.erc._cwf
    method_6720(arg0: AssetTransferBuffer): void {
        this.field_8836 = arg0.g1();
        const var1 = arg0.g2();
        this.field_8834 = new Array<{
            // 780 obf: g._rjj
            field_8806: boolean;
            // 780 obf: g._rig
            field_8807: unknown;
            // 780 obf: g._xe
            hardShadows$0: unknown;
            // 780 obf: g._dbh
            field_8808: unknown;
            // 780 obf: g._rin
            field_8809: number[];
            // 780 obf: g.level
            level: number;
            // 780 obf: g._dau
            field_8810: number;
            // 780 obf: g._cvr
            field_8811: number;
            // 780 obf: g._dbc
            active: unknown;
            // 780 obf: g._rip
            bgsound: number;
            // 780 obf: g._ric
            field_8776: number;
            // 780 obf: g._rhy
            field_8777: number;
            // 780 obf: g._rie
            field_8778: number;
            // 780 obf: g._czw
            field_8779: unknown;
            // 780 obf: g._internal_czy
            _internal_czy: unknown;
            // 780 obf: g._daa
            field_8780: unknown;
            // 780 obf: g._dac
            field_8781: unknown;
            // 780 obf: g._dad
            field_8782: unknown;
            // 780 obf: g._riq
            field_8783: unknown;
            // 780 obf: g._rir
            field_8784: unknown;
            // 780 obf: g._ris
            field_8785: unknown;
            // 780 obf: g._riu
            field_8786: unknown;
            // 780 obf: g._riw
            field_8787: unknown;
            // 780 obf: g._dan
            bgsound_random: { length: number };
            // 780 obf: g._dao
            bgsound_mindelay: unknown;
            // 780 obf: g._daq
            bgsound_maxdelay: unknown;
            // 780 obf: g._riy
            field_8788: unknown;
            // 780 obf: g._rja
            field_8789: unknown;
            // 780 obf: g._rjc
            field_8790: unknown;
            // 780 obf: g._rje
            field_8791: unknown;
        }>(var1);
        for (let var2 = 0; var2 < var1; var2++) {
            const var3 = (this.field_8834[var2] = {} as {
                field_8806: boolean;
                field_8807: boolean;
                hardShadows$0: boolean;
                field_8808: boolean;
                field_8809: number[];
                level: number;
                field_8810: number;
                field_8811: number;
                active: boolean;
                bgsound: number;
                field_8776: number;
                field_8777: number;
                field_8778: number;
                field_8779: number;
                _internal_czy: number;
                field_8780: number;
                field_8781: number;
                field_8782: number;
                field_8783: number;
                field_8784: number;
                field_8785: number;
                field_8786: number;
                field_8787: number;
                bgsound_random: { length: number };
                bgsound_mindelay: number;
                bgsound_maxdelay: number;
                field_8788: number;
                field_8789: number;
                field_8790: number;
                field_8791: number;
            });
            (var3 as typeof var3 & { field_8793: number }).field_8793 = arg0.g4();
            var3.level = arg0.g1();
            var3.field_8810 = arg0.g1();
            (var3 as typeof var3 & { field_8816: number }).field_8816 = arg0.g1();
            (var3 as typeof var3 & { field_8817: number }).field_8817 = arg0.g1();
            (var3 as typeof var3 & { field_8821: number }).field_8821 = arg0.g2s();
            var3.field_8777 = arg0.g2s();
            (var3 as typeof var3 & { field_8822: number }).field_8822 = arg0.g2s();
            (var3 as typeof var3 & { field_8823: number }).field_8823 = arg0.g2s();
            (var3 as typeof var3 & { tileX$0: number }).tileX$0 = arg0.g2();
            (var3 as typeof var3 & { tileZ$0: number }).tileZ$0 = arg0.g2();
            var3.field_8776 = arg0.g3();
            var3.field_8778 = arg0.g3();
            (var3 as typeof var3 & { field_8794: number }).field_8794 = arg0.g2();
            (var3 as typeof var3 & { field_8795: number }).field_8795 = arg0.g2();
            (var3 as typeof var3 & { field_8824: number }).field_8824 = arg0.g2();
            (var3 as typeof var3 & { shape: number }).shape = arg0.g1();
            (var3 as typeof var3 & { angle: number }).angle = arg0.g1();
            (var3 as typeof var3 & { field_8837: boolean }).field_8837 = arg0.g1() === 1;
            var3.field_8808 = !(var3 as typeof var3 & { field_8837: unknown }).field_8837;
            var3.field_8811 = arg0.g1s();
            if (var3.field_8811 === -1) {
                (var3.field_8811 as number | undefined) = undefined;
            }
            var3.active = arg0.g1() === 1;
            var3.field_8807 = arg0.g1() === 1;
            var3.hardShadows$0 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_8792: boolean }).field_8792 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_8815: boolean }).field_8815 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_8829: number }).field_8829 = arg0.g1();
            (var3 as typeof var3 & { hillchange_mode: number }).hillchange_mode = arg0.g1();
            (var3 as typeof var3 & { hillchange_value: number }).hillchange_value = arg0.g2s();
            (var3 as typeof var3 & { field_8820: boolean }).field_8820 = arg0.g1() === 1;
            if (arg0.g1() === 1) {
                (var3 as typeof var3 & { field_8796: unknown }).field_8796 = {};
                (var3 as typeof var3 & { field_8796: { field_8797: Int32Array<ArrayBufferLike>[] } }).field_8796.field_8797 =
                    new Array<Int32Array>(arg0.g1());
                const var4 = arg0.g1();
                for (
                    let var5 = 0;
                    var5 < (var3 as typeof var3 & { field_8796: { field_8797: { length: number } } }).field_8796.field_8797.length;
                    var5++
                ) {
                    (var3 as typeof var3 & { field_8796: { field_8797: Int32Array<ArrayBuffer>[] } }).field_8796.field_8797[var5] =
                        new Int32Array(var4);
                    for (let var6 = 0; var6 < var4; var6++) {
                        (var3 as typeof var3 & { field_8796: { field_8797: number[][] } }).field_8796.field_8797[var5][var6] = arg0.g2s();
                    }
                }
            }
            if (arg0.g1() === 1) {
                if ((var3 as typeof var3 & { field_8796: unknown }).field_8796 === undefined) {
                    (var3 as typeof var3 & { field_8796: unknown }).field_8796 = {};
                }
                (var3 as typeof var3 & { field_8796: { field_8798: Int32Array<ArrayBufferLike>[] } }).field_8796.field_8798 =
                    new Array<Int32Array>(arg0.g1());
                const var7 = arg0.g1();
                for (
                    let var8 = 0;
                    var8 < (var3 as typeof var3 & { field_8796: { field_8798: { length: number } } }).field_8796.field_8798.length;
                    var8++
                ) {
                    (var3 as typeof var3 & { field_8796: { field_8798: Int32Array<ArrayBuffer>[] } }).field_8796.field_8798[var8] =
                        new Int32Array(var7);
                    for (let var9 = 0; var9 < var7; var9++) {
                        (var3 as typeof var3 & { field_8796: { field_8798: number[][] } }).field_8796.field_8798[var8][var9] = arg0.g2s();
                    }
                }
            }
            (var3 as typeof var3 & { field_8818: number }).field_8818 = arg0.g2();
            (var3 as typeof var3 & { field_8819: boolean }).field_8819 = arg0.g1() === 1;
            const var10 = arg0.g1();
            if (var10 > 0) {
                var3.field_8809 = new Array<number>(var10);
                for (let var11 = 0; var11 < var10; var11++) {
                    var3.field_8809[var11] = arg0.g2();
                }
            }
            var3.field_8779 = arg0.g2();
            var3._internal_czy = arg0.g2();
            var3.bgsound = arg0.g2();
            var3.field_8783 = arg0.g1();
            var3.field_8780 = arg0.g2();
            var3.field_8781 = arg0.g2();
            var3.field_8782 = arg0.g2();
            var3.field_8784 = arg0.g1();
            var3.field_8785 = arg0.g2();
            var3.field_8786 = arg0.g2();
            var3.field_8787 = arg0.gFloat();
            const var12 = arg0.g1();
            if (var12 > 0) {
                var3.bgsound_random = new Int32Array(var12);
                for (let var13 = 0; var13 < var12; var13++) {
                    (var3 as typeof var3 & { bgsound_random: number[] }).bgsound_random[var13] = arg0.g2();
                }
                var3.bgsound_mindelay = arg0.g3();
                var3.bgsound_maxdelay = arg0.g3();
                (var3 as typeof var3 & { field_8838: number }).field_8838 = arg0.g1();
                var3.field_8788 = arg0.g1();
                var3.field_8789 = arg0.g2();
                var3.field_8790 = arg0.g2();
                var3.field_8791 = arg0.gFloat();
            }
        }
        const var14 = arg0.g2();
        this.field_8835 = new Array<ModelRT7>(var14);
        for (let var15 = 0; var15 < var14; var15++) {
            const var16 = arg0.g4();
            this.field_8835[var16] = new ModelRT7(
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

    // 780 obf: g.erc._cwq
    method_6721(arg0?: unknown, arg1?: unknown, arg2?: unknown): void {}

    // 780 obf: g.erc._cws
    method_6722(arg0?: unknown, arg1?: unknown): void {}

    // 780 obf: g.erc._qf
    service(arg0?: unknown, arg1?: unknown): boolean {
        return true;
    }

    // 780 obf: g.erc._rjh
    method_6723(arg0: {
        // 780 obf: g._cvs
        shape: number;
        // 780 obf: g._cvv
        field_8792: unknown;
        // 780 obf: g._bfl
        field_8793: number;
    }): number {
        return arg0.shape | ((arg0.field_8792 ? 1 : 0) << 8) | (arg0.field_8793 << 9);
    }

    // 780 obf: g.erc._cwu
    serializeForTransfer(arg0: AssetTransferBuffer): void {
        const var1 = new Array<{
            // 780 obf: g.level
            level: number;
            // 780 obf: g._dau
            field_8810: number;
            // 780 obf: g._cvr
            field_8811: number;
            // 780 obf: g._hcj
            field_8583: number;
            // 780 obf: g._hcl
            field_8584: number;
            // 780 obf: g._pmf
            field_8812: unknown;
            // 780 obf: g._pmg
            field_8813: unknown;
            // 780 obf: g._xe
            hardShadows$0: unknown;
            // 780 obf: g._dbh
            field_8808: unknown;
            // 780 obf: g._rin
            field_8809: number[];
            // 780 obf: g._cab
            faceCount: number;
            // 780 obf: g._cvg
            field_8814: {
                field_8815: unknown;
                level: number;
                field_8816: number;
                field_8817: number;
                angle: number;
                shape: number;
                inRemoveRoofArea: unknown;
                field_8806: boolean;
                field_8818: number;
                field_8819: unknown;
                field_8820: boolean;
                hillchange_mode: number;
                field_8796: unknown;
                field_8821: number;
                field_8777: number;
                field_8822: number;
                field_8823: number;
                field_8810: number;
                field_8811: number;
                field_8824: number;
                tileX$0: number;
                tileZ$0: number;
                field_8794: number;
                field_8795: number;
                active: unknown;
                field_8793: number;
                field_8808: unknown;
            }[];
            // 780 obf: g._pmi
            field_8825: {
                field_8799: number;
                field_8800: Float32Array;
                field_8779: unknown;
                _internal_czy: unknown;
                field_8780: unknown;
                field_8781: unknown;
                field_8782: unknown;
                field_8801: unknown;
                field_8802: unknown;
                field_8803: unknown;
                field_8804: unknown;
                field_8805: unknown;
            }[];
            // 780 obf: g._pmj
            field_8826: {
                bgsound_random: unknown;
                bgsound_mindelay: unknown;
                bgsound_maxdelay: unknown;
                field_8800: Float32Array;
                field_8779: unknown;
                _internal_czy: unknown;
                field_8780: unknown;
                field_8781: unknown;
                field_8782: unknown;
                field_8801: unknown;
                field_8802: unknown;
                field_8803: unknown;
                field_8804: unknown;
                field_8805: unknown;
            }[];
            // 780 obf: g._rjl
            field_8827: number;
            // 780 obf: g._rjm
            field_8828: number;
        }>(0);
        const var2 = new Array<{
            // 780 obf: g._hph
            field_8820: boolean;
            // 780 obf: g._ngb
            hillchange_mode: number;
            // 780 obf: g._nfw
            field_8796: unknown;
            // 780 obf: g._cvu
            angle: number;
            // 780 obf: g.level
            level: number;
            // 780 obf: g._cvr
            field_8811: number;
            // 780 obf: g._bfl
            field_8793: number;
            // 780 obf: g._dbh
            field_8808: unknown;
            // 780 obf: g._cvs
            shape: number;
            // 780 obf: g._cvv
            field_8792: unknown;
            // 780 obf: g._cvp
            field_8818: number;
            // 780 obf: g._cvz
            field_8819: unknown;
            // 780 obf: g._dbe
            tileX$0: number;
            // 780 obf: g._dbg
            tileZ$0: number;
            // 780 obf: g._hoe
            field_8829: number;
            // 780 obf: g._rin
            field_8809: number[];
        }>(0);
        for (let var3 = 0; var3 < this.field_8834.length; var3++) {
            const var4 = this.field_8834[var3];
            const var5 = (this.method_6723 as ((arg0: typeof var4) => number) & typeof this.method_6723)(var4);
            const var6 = this.field_8835[var5];
            if (var6 === undefined) {
                throw new Error('2870 ');
            }
            const var7 = var6.method_6631()!.getPrimaryTextureAtlasID();
            const var8 = var6.method_6631()!.getSecondaryTextureAtlasID();
            let var9 = 0;
            let var10 = false;
            const var11 = var6.method_6632();
            for (let var12 = 0; var12 < var11!.length; var12++) {
                if ((var11![var12] as NonNullable<typeof var11>[number] & { field_8661: unknown }).field_8661) {
                    var10 = true;
                }
                var9 += var11![var12].faceCount;
            }
            var4.field_8806 = true;
            if (var4.field_8807) {
                (var2.push as ((arg0: typeof var4) => number) & typeof var2.push)(var4);
                var4.field_8806 = false;
            }
            let var13 = false;
            for (let var14 = 0; var14 < var1.length; var14++) {
                const var15 = var1[var14];
                if (var7 !== -1 && var15.field_8583 !== -1 && var7 !== var15.field_8583) {
                    continue;
                }
                if (var8 !== -1 && var15.field_8584 !== -1 && var8 !== var15.field_8584) {
                    continue;
                }
                if (var4.hardShadows$0 !== var15.hardShadows$0) {
                    continue;
                }
                if (var4.field_8808 !== var15.field_8808) {
                    continue;
                }
                if (var4.field_8809 !== undefined) {
                    const var16 = new Array<number>(0);
                    _rjk: for (let var17 = 0; var17 < var4.field_8809.length; var17++) {
                        if (var15.field_8809 !== undefined) {
                            for (let var18 = 0; var18 < var15.field_8809.length; var18++) {
                                if (var15.field_8809[var18] === var4.field_8809[var17]) {
                                    continue _rjk;
                                }
                            }
                        }
                        var16.push(var4.field_8809[var17]);
                    }
                    if (var16.length > 0) {
                        if (var15.field_8809 !== undefined && var16.length > PointLightConstants.MAX_MODEL_POINTLIGHTS - var15.field_8809.length) {
                            continue;
                        }
                        for (let var19 = 0; var19 < var16.length; var19++) {
                            if (var15.field_8809 === undefined) {
                                var15.field_8809 = new Array<number>(1);
                                var15.field_8809[0] = var16[var19];
                            } else {
                                var15.field_8809.push(var16[var19]);
                            }
                        }
                    }
                }
                if ((var9 + var15.faceCount) * 3 > 65535) {
                    continue;
                }
                var15.faceCount += var9;
                if (var15.field_8583 === -1) {
                    var15.field_8583 = var7;
                }
                if (var15.field_8584 === -1) {
                    var15.field_8584 = var8;
                }
                (var15.field_8814.push as ((arg0: typeof var4) => number) & typeof var15.field_8814.push)(var4);
                this.method_6724(var4, var15.field_8825, var15.field_8826);
                var13 = true;
                break;
            }
            if (!var13) {
                const var20 = new Array<{
                    field_8799: number;
                    field_8800: Float32Array;
                    field_8779: unknown;
                    _internal_czy: unknown;
                    field_8780: unknown;
                    field_8781: unknown;
                    field_8782: unknown;
                    field_8801: unknown;
                    field_8802: unknown;
                    field_8803: unknown;
                    field_8804: unknown;
                    field_8805: unknown;
                }>(0);
                const var21 = new Array<{
                    // 780 obf: g._dan
                    bgsound_random: unknown;
                    // 780 obf: g._dao
                    bgsound_mindelay: unknown;
                    // 780 obf: g._daq
                    bgsound_maxdelay: unknown;
                    // 780 obf: g._czu
                    field_8800: Float32Array;
                    // 780 obf: g._czw
                    field_8779: unknown;
                    // 780 obf: g._internal_czy
                    _internal_czy: unknown;
                    // 780 obf: g._daa
                    field_8780: unknown;
                    // 780 obf: g._dac
                    field_8781: unknown;
                    // 780 obf: g._dad
                    field_8782: unknown;
                    // 780 obf: g._daf
                    field_8801: unknown;
                    // 780 obf: g._dah
                    field_8802: unknown;
                    // 780 obf: g._dai
                    field_8803: unknown;
                    // 780 obf: g._dak
                    field_8804: unknown;
                    // 780 obf: g._dam
                    field_8805: unknown;
                }>(0);
                this.method_6724(var4, var20, var21);
                const var22 = {
                    level: var4.level,
                    field_8810: var4.field_8810,
                    field_8811: var4.field_8811,
                    field_8583: var7,
                    field_8584: var8,
                    field_8812: var6.method_6645(),
                    field_8813: var6.method_6644(),
                    hardShadows$0: var4.hardShadows$0,
                    field_8808: var4.field_8808,
                    field_8809: var4.field_8809,
                    faceCount: var9,
                    field_8814: [var4],
                    field_8825: var20,
                    field_8826: var21,
                    field_8827: var4.active ? 1 : 0,
                    field_8828: var4.field_8806 ? 0 : 1
                };
                (var1.push as ((arg0: typeof var22) => number) & typeof var1.push)(var22);
            }
        }
        this.method_6725(var1, arg0);
        this.method_6726(var2, arg0);
    }

    // 780 obf: g.erc._rjn
    method_6724(
        arg0: {
            // 780 obf: g._rip
            bgsound: number;
            // 780 obf: g._ric
            field_8776: number;
            // 780 obf: g._rhy
            field_8777: number;
            // 780 obf: g._rie
            field_8778: number;
            // 780 obf: g._czw
            field_8779: unknown;
            // 780 obf: g._internal_czy
            _internal_czy: unknown;
            // 780 obf: g._daa
            field_8780: unknown;
            // 780 obf: g._dac
            field_8781: unknown;
            // 780 obf: g._dad
            field_8782: unknown;
            // 780 obf: g._riq
            field_8783: unknown;
            // 780 obf: g._rir
            field_8784: unknown;
            // 780 obf: g._ris
            field_8785: unknown;
            // 780 obf: g._riu
            field_8786: unknown;
            // 780 obf: g._riw
            field_8787: unknown;
            // 780 obf: g._dan
            bgsound_random?: { length: number };
            // 780 obf: g._dao
            bgsound_mindelay: unknown;
            // 780 obf: g._daq
            bgsound_maxdelay: unknown;
            // 780 obf: g._riy
            field_8788: unknown;
            // 780 obf: g._rja
            field_8789: unknown;
            // 780 obf: g._rjc
            field_8790: unknown;
            // 780 obf: g._rje
            field_8791: unknown;
        },
        arg1: {
            field_8799: number;
            field_8800: Float32Array;
            field_8779: unknown;
            _internal_czy: unknown;
            field_8780: unknown;
            field_8781: unknown;
            field_8782: unknown;
            field_8801: unknown;
            field_8802: unknown;
            field_8803: unknown;
            field_8804: unknown;
            field_8805: unknown;
        }[],
        arg2: {
            bgsound_random: unknown;
            bgsound_mindelay: unknown;
            bgsound_maxdelay: unknown;
            field_8800: Float32Array;
            field_8779: unknown;
            _internal_czy: unknown;
            field_8780: unknown;
            field_8781: unknown;
            field_8782: unknown;
            field_8801: unknown;
            field_8802: unknown;
            field_8803: unknown;
            field_8804: unknown;
            field_8805: unknown;
        }[]
    ): void {
        if (arg0.bgsound >= 0) {
            const var1: Float32Array = vec3.create();
            var1[0] = arg0.field_8776;
            var1[1] = arg0.field_8777;
            var1[2] = arg0.field_8778;
            const var2 = {
                field_8799: arg0.bgsound,
                field_8800: var1,
                field_8779: arg0.field_8779,
                _internal_czy: arg0._internal_czy,
                field_8780: arg0.field_8780,
                field_8781: arg0.field_8781,
                field_8782: arg0.field_8782,
                field_8801: arg0.field_8783,
                field_8802: arg0.field_8784,
                field_8803: arg0.field_8785,
                field_8804: arg0.field_8786,
                field_8805: arg0.field_8787
            };
            arg1.push(var2);
        }
        if (arg0.bgsound_random !== undefined && arg0.bgsound_random.length > 0) {
            const var3: Float32Array = vec3.create();
            var3[0] = arg0.field_8776;
            var3[1] = arg0.field_8777;
            var3[2] = arg0.field_8778;
            const var4 = {
                bgsound_random: arg0.bgsound_random,
                bgsound_mindelay: arg0.bgsound_mindelay,
                bgsound_maxdelay: arg0.bgsound_maxdelay,
                field_8800: var3,
                field_8779: arg0.field_8779,
                _internal_czy: arg0._internal_czy,
                field_8780: arg0.field_8780,
                field_8781: arg0.field_8781,
                field_8782: arg0.field_8782,
                field_8801: arg0.field_8783,
                field_8802: arg0.field_8788,
                field_8803: arg0.field_8789,
                field_8804: arg0.field_8790,
                field_8805: arg0.field_8791
            };
            arg2.push(var4);
        }
    }

    // 780 obf: g.erc._rjp
    method_6725(
        arg0: {
            field_8814: {
                field_8815: unknown;
                level: number;
                field_8816: number;
                field_8817: number;
                angle: number;
                shape: number;
                inRemoveRoofArea: unknown;
                field_8806: boolean;
                field_8818: number;
                field_8819: unknown;
                field_8820: boolean;
                hillchange_mode: number;
                field_8796: unknown;
                field_8821: number;
                field_8777: number;
                field_8822: number;
                field_8823: number;
                field_8810: number;
                field_8811: number;
                field_8824: number;
                tileX$0: number;
                tileZ$0: number;
                field_8794: number;
                field_8795: number;
                active: unknown;
                field_8793: number;
                field_8808: unknown;
            }[];
            hardShadows$0: unknown;
            field_8808: unknown;
            field_8809: number[];
            field_8825: {
                field_8799: number;
                field_8800: Float32Array;
                field_8779: unknown;
                _internal_czy: unknown;
                field_8780: unknown;
                field_8781: unknown;
                field_8782: unknown;
                field_8801: unknown;
                field_8802: unknown;
                field_8803: unknown;
                field_8804: unknown;
                field_8805: unknown;
            }[];
            field_8826: {
                bgsound_random: unknown;
                bgsound_mindelay: unknown;
                bgsound_maxdelay: unknown;
                field_8800: Float32Array;
                field_8779: unknown;
                _internal_czy: unknown;
                field_8780: unknown;
                field_8781: unknown;
                field_8782: unknown;
                field_8801: unknown;
                field_8802: unknown;
                field_8803: unknown;
                field_8804: unknown;
                field_8805: unknown;
            }[];
        }[],
        arg1: AssetTransferBuffer
    ): void {
        const var1 = arg1.getPos();
        arg1.setPos(var1 + 2);
        let var2 = 0;
        for (let var3 = 0; var3 < arg0.length; var3++) {
            const var4 = arg0[var3];
            const var5 = new Array<ModelRT7>(var4.field_8814.length);
            const var6 = new Array<{
                // 780 obf: g._dbc
                active: boolean;
                // 780 obf: g._bfl
                field_8793: number;
                // 780 obf: g._cvs
                shape: number;
                // 780 obf: g._cvu
                angle: number;
                // 780 obf: g._dbh
                field_8808: unknown;
                // 780 obf: g._dbk
                field_8830: boolean;
                // 780 obf: g._das
                field_8704: number;
                // 780 obf: g.level
                level: number;
                // 780 obf: g._dau
                field_8810: number;
                // 780 obf: g._cvr
                field_8811: number;
                // 780 obf: g._dbi
                field_8824: number;
                // 780 obf: g._dbe
                tileX$0: number;
                // 780 obf: g._dbg
                tileZ$0: number;
                // 780 obf: g._daw
                aabb: {
                    serializeToPacket: (arg0: AssetTransferBuffer) => void;
                };
                // 780 obf: g._dba
                field_8831: Float32Array;
                // 780 obf: g._rjr
                field_8832: number;
                // 780 obf: g._rjs
                field_8833: number;
            }>(var4.field_8814.length);
            let var7 = 0;
            for (let var8 = 0; var8 < var4.field_8814.length; var8++) {
                const var9 = var4.field_8814[var8];
                if (var9.field_8815) {
                    var5.length--;
                    var6.length--;
                    var7++;
                    continue;
                }
                const var10 = this.field_8835[(this.method_6723 as ((arg0: typeof var9) => number) & typeof this.method_6723)(var9)];
                const var11 = var9.level + 1;
                const var12 =
                    var11 |
                    (var9.field_8816 << 3) |
                    (var9.field_8817 << 9) |
                    (var9.angle << 15) |
                    (var9.shape << 17) |
                    ((var9.inRemoveRoofArea ? 1 : 0) << 22) |
                    ((var9.field_8806 ? 1 : 0) << 23);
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
                    LocShape.method_6661 as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3: boolean,
                        arg4: typeof field_9416
                    ) => ReturnType<typeof LocShape.method_6661>) &
                        typeof LocShape.method_6661
                )(var9.shape, var9.angle, var9.field_8818, var9.field_8819 as boolean, field_9416);
                if ((field_9416 as typeof field_9416 & { field_8723: number }).field_8723 !== (var9.angle * Math.PI) / 2) {
                    var13.rotate(
                        quat4.fromAngleAxis(field_9419, (field_9416 as typeof field_9416 & { field_8723: number }).field_8723, field_9417),
                        true
                    );
                } else if (var9.angle !== 0) {
                    var13.zoneAngle(var9.angle, true);
                }

                if (var9.field_8820 === false && var9.hillchange_mode !== HillChange.field_8610 && var9.field_8796 !== undefined) {
                    (this.method_6727 as ((arg0: typeof var9, arg1: typeof var13, arg2: number) => void) & typeof this.method_6727)(
                        var9,
                        var13,
                        0
                    );
                }
                field_9418[0] = var9.field_8821 + (field_9416 as typeof field_9416 & { field_8724: number }).field_8724;
                field_9418[1] = var9.field_8777 + var9.field_8822;
                field_9418[2] = var9.field_8823 + (field_9416 as typeof field_9416 & { field_8725: number }).field_8725;
                var13.translate(field_9418);
                var5[var8 - var7] = var13;
                (var6[var8 - var7] as
                    | {
                          // 780 obf: g._dbc
                          active: boolean;
                          // 780 obf: g._bfl
                          field_8793: number;
                          // 780 obf: g._cvs
                          shape: number;
                          // 780 obf: g._cvu
                          angle: number;
                          // 780 obf: g._dbh
                          field_8808: unknown;
                          // 780 obf: g._dbk
                          field_8830: boolean;
                          // 780 obf: g._das
                          field_8704: number;
                          // 780 obf: g.level
                          level: number;
                          // 780 obf: g._dau
                          field_8810: number;
                          // 780 obf: g._cvr
                          field_8811: number;
                          // 780 obf: g._dbi
                          field_8824: number;
                          // 780 obf: g._dbe
                          tileX$0: number;
                          // 780 obf: g._dbg
                          tileZ$0: number;
                          // 780 obf: g._daw
                          aabb: {
                              serializeToPacket: (arg0: AssetTransferBuffer) => void;
                          };
                          // 780 obf: g._dba
                          field_8831: Float32Array;
                          // 780 obf: g._rjr
                          field_8832: number;
                          // 780 obf: g._rjs
                          field_8833: number;
                      }
                    | {
                          field_8704: number;
                          level: number;
                          field_8810: number;
                          field_8811: number;
                          field_8824: number;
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
                          field_8831: Float32Array<ArrayBuffer>;
                          field_8832: number;
                          field_8833: number;
                      }) = {
                    field_8704: var12,
                    level: var9.level,
                    field_8810: var9.field_8810,
                    field_8811: var9.field_8811,
                    field_8824: var9.field_8824,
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
                    field_8831: vec3.create(field_9418),
                    field_8832: var9.field_8794 / MapConstants.FINE_PER_TILE,
                    field_8833: var9.field_8795 / MapConstants.FINE_PER_TILE
                };
                if (var9.active) {
                    var6[var8 - var7].active = true;
                    var6[var8 - var7].field_8793 = var9.field_8793;
                    var6[var8 - var7].shape = var9.shape;
                    var6[var8 - var7].angle = var9.angle;
                    var6[var8 - var7].field_8808 = var9.field_8808;
                }
                if (!var9.field_8806) {
                    var6[var8 - var7].field_8830 = true;
                }
            }
            if (var5.length === 0) {
                continue;
            }
            const var14 = new ModelRT7(undefined, undefined, undefined, undefined, undefined, var5);
            arg1.p1(var14.method_6645() ? 1 : 0);
            arg1.p1(var14.method_6644() ? 1 : 0);
            arg1.p1(var4.hardShadows$0 ? 1 : 0);
            arg1.p1(var4.field_8808 ? 1 : 0);
            if (var4.field_8809 !== undefined) {
                arg1.p2(var4.field_8809.length);
                for (let var15 = 0; var15 < var4.field_8809.length; var15++) {
                    arg1.p2(var4.field_8809[var15]);
                }
            } else {
                arg1.p2(0);
            }
            arg1.p2(var4.field_8825.length);
            for (let var16 = 0; var16 < var4.field_8825.length; var16++) {
                const var17:
                    | {
                          // 780 obf: g._czt
                          field_8799: number;
                          // 780 obf: g._czu
                          field_8800: number[];
                          // 780 obf: g._czw
                          field_8779: number;
                          // 780 obf: g._internal_czy
                          _internal_czy: number;
                          // 780 obf: g._daa
                          field_8780: number;
                          // 780 obf: g._dac
                          field_8781: number;
                          // 780 obf: g._dad
                          field_8782: number;
                          // 780 obf: g._daf
                          field_8801: number;
                          // 780 obf: g._dah
                          field_8802: number;
                          // 780 obf: g._dai
                          field_8803: number;
                          // 780 obf: g._dak
                          field_8804: number;
                          // 780 obf: g._dam
                          field_8805: number;
                          // 780 obf: g._dan
                          bgsound_random: number[];
                          // 780 obf: g._dao
                          bgsound_mindelay: number;
                          // 780 obf: g._daq
                          bgsound_maxdelay: number;
                      }
                    | {
                          field_8799: number;
                          field_8800: Float32Array;
                          field_8779: unknown;
                          _internal_czy: unknown;
                          field_8780: unknown;
                          field_8781: unknown;
                          field_8782: unknown;
                          field_8801: unknown;
                          field_8802: unknown;
                          field_8803: unknown;
                          field_8804: unknown;
                          field_8805: unknown;
                      }
                    | {
                          bgsound_random: unknown;
                          bgsound_mindelay: unknown;
                          bgsound_maxdelay: unknown;
                          field_8800: Float32Array;
                          field_8779: unknown;
                          _internal_czy: unknown;
                          field_8780: unknown;
                          field_8781: unknown;
                          field_8782: unknown;
                          field_8801: unknown;
                          field_8802: unknown;
                          field_8803: unknown;
                          field_8804: unknown;
                          field_8805: unknown;
                      } = var4.field_8825[var16];
                arg1.p2(var17.field_8799);
                arg1.p3(var17.field_8800[0]);
                arg1.p3(var17.field_8800[1]);
                arg1.p3(var17.field_8800[2]);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_8779);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17._internal_czy);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_8780);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_8781);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_8782);
                (arg1.p1 as ((arg0: unknown) => void) & typeof arg1.p1)(var17.field_8801);
                (arg1.p1 as ((arg0: unknown) => void) & typeof arg1.p1)(var17.field_8802);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_8803);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_8804);
                arg1.pFloat(var17.field_8805);
            }
            arg1.p2(var4.field_8826.length);
            for (let var18 = 0; var18 < var4.field_8826.length; var18++) {
                const var19:
                    | {
                          // 780 obf: g._czt
                          field_8799: number;
                          // 780 obf: g._czu
                          field_8800: number[];
                          // 780 obf: g._czw
                          field_8779: number;
                          // 780 obf: g._internal_czy
                          _internal_czy: number;
                          // 780 obf: g._daa
                          field_8780: number;
                          // 780 obf: g._dac
                          field_8781: number;
                          // 780 obf: g._dad
                          field_8782: number;
                          // 780 obf: g._daf
                          field_8801: number;
                          // 780 obf: g._dah
                          field_8802: number;
                          // 780 obf: g._dai
                          field_8803: number;
                          // 780 obf: g._dak
                          field_8804: number;
                          // 780 obf: g._dam
                          field_8805: number;
                          // 780 obf: g._dan
                          bgsound_random: number[];
                          // 780 obf: g._dao
                          bgsound_mindelay: number;
                          // 780 obf: g._daq
                          bgsound_maxdelay: number;
                      }
                    | {
                          field_8799: number;
                          field_8800: Float32Array;
                          field_8779: unknown;
                          _internal_czy: unknown;
                          field_8780: unknown;
                          field_8781: unknown;
                          field_8782: unknown;
                          field_8801: unknown;
                          field_8802: unknown;
                          field_8803: unknown;
                          field_8804: unknown;
                          field_8805: unknown;
                      }
                    | {
                          bgsound_random: unknown;
                          bgsound_mindelay: unknown;
                          bgsound_maxdelay: unknown;
                          field_8800: Float32Array;
                          field_8779: unknown;
                          _internal_czy: unknown;
                          field_8780: unknown;
                          field_8781: unknown;
                          field_8782: unknown;
                          field_8801: unknown;
                          field_8802: unknown;
                          field_8803: unknown;
                          field_8804: unknown;
                          field_8805: unknown;
                      } = var4.field_8826[var18];
                arg1.p1((var19.bgsound_random as { length: number }).length);
                for (let var20 = 0; var20 < (var19.bgsound_random as { length: number }).length; var20++) {
                    arg1.p2((var19.bgsound_random as number[])[var20]);
                }
                (arg1.p3 as ((arg0: unknown) => void) & typeof arg1.p3)(var19.bgsound_mindelay);
                (arg1.p3 as ((arg0: unknown) => void) & typeof arg1.p3)(var19.bgsound_maxdelay);
                arg1.p3(var19.field_8800[0]);
                arg1.p3(var19.field_8800[1]);
                arg1.p3(var19.field_8800[2]);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_8779);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19._internal_czy);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_8780);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_8781);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_8782);
                (arg1.p1 as ((arg0: unknown) => void) & typeof arg1.p1)(var19.field_8801);
                (arg1.p1 as ((arg0: unknown) => void) & typeof arg1.p1)(var19.field_8802);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_8803);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_8804);
                arg1.pFloat(var19.field_8805);
            }
            arg1.p2(var6.length);
            for (let var21 = 0; var21 < var6.length; var21++) {
                const var22 = var6[var21];
                arg1.p4(var22.field_8704);
                arg1.p1(var22.level);
                arg1.p1(var22.field_8810);
                arg1.p1(var22.field_8811 === undefined ? -1 : var22.field_8811);
                arg1.p2(var22.field_8824);
                arg1.p2(var22.tileX$0);
                arg1.p2(var22.tileZ$0);
                var22.aabb.serializeToPacket(arg1);
                arg1.p2(var22.field_8831[0]);
                arg1.p2(var22.field_8831[1]);
                arg1.p2(var22.field_8831[2]);
                arg1.p1(var22.field_8832);
                arg1.p1(var22.field_8833);
                if (var22.active) {
                    arg1.p1(1);
                    arg1.p4(var22.field_8793);
                    arg1.p1(var22.shape);
                    arg1.p1(var22.angle);
                    arg1.p1(var22.field_8808 ? 1 : 0);
                } else {
                    arg1.p1(0);
                }
                if (var22.field_8830) {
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

    // 780 obf: g.erc._rju
    method_6726(
        arg0: {
            field_8820: boolean;
            hillchange_mode: number;
            field_8796: unknown;
            angle: number;
            level: number;
            field_8811: number;
            field_8793: number;
            field_8808: unknown;
            shape: number;
            field_8792: unknown;
            field_8818: number;
            field_8819: unknown;
            tileX$0: number;
            tileZ$0: number;
            field_8829: number;
            field_8809: number[];
        }[],
        arg1: AssetTransferBuffer
    ): void {
        arg1.p2(arg0.length);
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0[var1];
            let var3 = this.field_8835[this.method_6723(var2)];
            var3 = new (
                ModelRT7 as (new (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined, arg4: typeof var3) => ModelRT7) &
                    typeof ModelRT7
            )(undefined, undefined, undefined, undefined, var3);
            if (var2.field_8820 === false && var2.hillchange_mode !== HillChange.field_8610 && var2.field_8796 !== undefined) {
                (this.method_6727 as ((arg0: typeof var2, arg1: typeof var3, arg2: number) => void) & typeof this.method_6727)(
                    var2,
                    var3,
                    var2.angle
                );
            }
            arg1.p1(var2.level);
            arg1.p1(var2.field_8811 === undefined ? -1 : var2.field_8811);
            arg1.p4(var2.field_8793);
            arg1.p1(var2.field_8808 ? 1 : 0);
            arg1.p1(var2.shape);
            arg1.p1(var2.angle);
            arg1.p1(var2.field_8792 ? 1 : 0);
            arg1.p2(var2.field_8818);
            arg1.p1(var2.field_8819 ? 1 : 0);
            arg1.p2(var2.tileX$0);
            arg1.p2(var2.tileZ$0);
            arg1.p1(var2.field_8829);
            if (var2.field_8809 !== undefined) {
                arg1.p1(var2.field_8809.length);
                for (let var4 = 0; var4 < var2.field_8809.length; var4++) {
                    arg1.p2(var2.field_8809[var4]);
                }
            } else {
                arg1.p1(0);
            }
            var3.serializeToPacket(arg1);
            var3.destroy();
        }
    }

    // 780 obf: g.erc._rjv
    method_6727(
        arg0: {
            // 780 obf: g._nfy
            field_8794: number;
            // 780 obf: g._nga
            field_8795: number;
            // 780 obf: g._nfw
            field_8796: { field_8797: number[][]; field_8798: number[][] };
            // 780 obf: g._rhy
            field_8777: number;
            // 780 obf: g._ngb
            hillchange_mode: number;
            // 780 obf: g._ngd
            hillchange_value: number;
        },
        arg1: ModelRT7,
        arg2: number
    ): void {
        const method_7920 = (arg0_2: number, arg1: number) => {
            const var1 = arg0.field_8794;
            const var2 = arg0.field_8795;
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
                return arg0.field_8796.field_8797[var6][var7] - arg0.field_8777;
            }

            if (var8 === 0) {
                const var10 = arg0.field_8796.field_8797[var6][var7];
                const var11 = arg0.field_8796.field_8797[var6][var7 + 1];
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_8777;
            } else if (var9 === 0) {
                return (
                    (arg0.field_8796.field_8797[var6][var7] * (var5 - var8) + arg0.field_8796.field_8797[var6 + 1][var7] * var8) / var5 -
                    arg0.field_8777
                );
            } else {
                const var10 =
                    (arg0.field_8796.field_8797[var6][var7] * (var5 - var8) + arg0.field_8796.field_8797[var6 + 1][var7] * var8) / var5;
                const var11 =
                    (arg0.field_8796.field_8797[var6][var7 + 1] * (var5 - var8) + arg0.field_8796.field_8797[var6 + 1][var7 + 1] * var8) /
                    var5;
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_8777;
            }
        };

        const method_7921 = (arg0_2: number, arg1: number) => {
            if (arg0.field_8796.field_8798 === undefined) {
                return undefined;
            }
            const var1 = arg0.field_8794;
            const var2 = arg0.field_8795;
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
                return arg0.field_8796.field_8798[var6][var7] - arg0.field_8777;
            }

            if (var8 === 0) {
                const var10 = arg0.field_8796.field_8798[var6][var7];
                const var11 = arg0.field_8796.field_8798[var6][var7 + 1];
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_8777;
            } else if (var9 === 0) {
                return (
                    (arg0.field_8796.field_8798[var6][var7] * (var5 - var8) + arg0.field_8796.field_8798[var6 + 1][var7] * var8) / var5 -
                    arg0.field_8777
                );
            } else {
                const var10 =
                    (arg0.field_8796.field_8798[var6][var7] * (var5 - var8) + arg0.field_8796.field_8798[var6 + 1][var7] * var8) / var5;
                const var11 =
                    (arg0.field_8796.field_8798[var6][var7 + 1] * (var5 - var8) + arg0.field_8796.field_8798[var6 + 1][var7 + 1] * var8) /
                    var5;
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_8777;
            }
        };
        if (arg0.hillchange_mode === HillChange.ROTATE$1) {
            const var3 = (arg0.hillchange_value & 255) * 4;
            const var4 = ((arg0.hillchange_value >> 8) & 255) * 4;
            const var5 = ((arg0.hillchange_value >> 16) & 255) << 2;
            const var6 = ((arg0.hillchange_value >> 24) & 255) << 2;
            const var7 = arg1.method_6643(var3, var4, var5, var6, method_7920);
            if (var7 !== undefined) {
                arg1.transform(var7);
            }
        } else {
            arg1.method_6577(
                arg0.hillchange_mode,
                arg0.hillchange_value,
                method_7920,
                method_7921 as (arg0: number, arg1: number) => number
            );
        }
    }

    // 780 obf: g.erc.tidyup
    tidyup(): void {
        for (const var1 in this.field_8835) {
            const var2 = this.field_8835[var1];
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
