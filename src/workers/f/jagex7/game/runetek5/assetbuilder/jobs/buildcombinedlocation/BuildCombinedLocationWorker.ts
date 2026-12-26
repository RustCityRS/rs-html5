import type { AssetTransferBuffer } from '../../AssetTransferBuffer';
import { MapConstants } from '../../../../../constants/MapConstants';
import { quat4 } from '../../../../../glMatrix/quat4';
import { vec3 } from '../../../../../glMatrix/vec3';
import { PointLightConstants } from '../../../../../graphics/runetek7/lighting/PointLightConstants';
import { HillChange } from '../../../../../graphics/runetek7/model/HillChange';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { LocShape } from '../../../config/loctype/LocShape';
import { LODLevel } from '../../../lod/LODLevel';

// 789 obf: f.erc.d
const field_9556 = {};
// 789 obf: f.erc.c
const field_9557 = quat4.create();
// 789 obf: f.erc.b
const field_9558 = vec3.create();
// 789 obf: f.erc.a
const field_9559 = new Float32Array([0, 1, 0]);

// 789 obf: f.erc
export class BuildCombinedLocationWorker {
    // 789 obf: f.erc._rhr
    field_8974!: {
        field_8946: boolean;
        field_8947: unknown;
        hardShadows$0: unknown;
        field_8948: unknown;
        field_8949: number[];
        level: number;
        field_8950: number;
        field_8951: number;
        active: unknown;
        bgsound: number;
        field_8915: number;
        field_8916: number;
        field_8917: number;
        field_8918: unknown;
        field_8919: unknown;
        field_8920: unknown;
        field_8921: unknown;
        field_8922: unknown;
        field_8923: unknown;
        field_8924: unknown;
        field_8925: unknown;
        field_8926: unknown;
        field_8927: unknown;
        bgsound_random: { length: number };
        bgsound_mindelay: unknown;
        bgsound_maxdelay: unknown;
        field_8928: unknown;
        field_8929: unknown;
        field_8930: unknown;
        field_8931: unknown;
    }[];
    // 789 obf: f.erc._rjf
    field_8975!: ModelRT7[];
    // 789 obf: f.erc._czf
    field_8976: number;
    // 789 obf: f.erc.name
    name!: string;

    // 789 obf: f.erc.<init>
    constructor(arg0: AssetTransferBuffer) {
        this.field_8976 = LODLevel.NONE;
        this.method_6831(arg0);
    }

    // 789 obf: f.erc._cwf
    method_6831(arg0: AssetTransferBuffer): void {
        this.field_8976 = arg0.g1();
        const var1 = arg0.g2();
        this.field_8974 = new Array<{
            // 789 obf: f._rjj
            field_8946: boolean;
            // 789 obf: f._rig
            field_8947: unknown;
            // 789 obf: f._xe
            hardShadows$0: unknown;
            // 789 obf: f._dbh
            field_8948: unknown;
            // 789 obf: f._rin
            field_8949: number[];
            // 789 obf: f.level
            level: number;
            // 789 obf: f._dau
            field_8950: number;
            // 789 obf: f._cvr
            field_8951: number;
            // 789 obf: f._dbc
            active: unknown;
            // 789 obf: f._rip
            bgsound: number;
            // 789 obf: f._ric
            field_8915: number;
            // 789 obf: f._rhy
            field_8916: number;
            // 789 obf: f._rie
            field_8917: number;
            // 789 obf: f._czw
            field_8918: unknown;
            // 789 obf: f._czy
            field_8919: unknown;
            // 789 obf: f._daa
            field_8920: unknown;
            // 789 obf: f._dac
            field_8921: unknown;
            // 789 obf: f._dad
            field_8922: unknown;
            // 789 obf: f._riq
            field_8923: unknown;
            // 789 obf: f._rir
            field_8924: unknown;
            // 789 obf: f._ris
            field_8925: unknown;
            // 789 obf: f._riu
            field_8926: unknown;
            // 789 obf: f._riw
            field_8927: unknown;
            // 789 obf: f._dan
            bgsound_random: { length: number };
            // 789 obf: f._dao
            bgsound_mindelay: unknown;
            // 789 obf: f._daq
            bgsound_maxdelay: unknown;
            // 789 obf: f._riy
            field_8928: unknown;
            // 789 obf: f._rja
            field_8929: unknown;
            // 789 obf: f._rjc
            field_8930: unknown;
            // 789 obf: f._rje
            field_8931: unknown;
        }>(var1);
        for (let var2 = 0; var2 < var1; var2++) {
            const var3 = (this.field_8974[var2] = {} as {
                field_8946: boolean;
                field_8947: boolean;
                hardShadows$0: boolean;
                field_8948: boolean;
                field_8949: number[];
                level: number;
                field_8950: number;
                field_8951: number;
                active: boolean;
                bgsound: number;
                field_8915: number;
                field_8916: number;
                field_8917: number;
                field_8918: number;
                field_8919: number;
                field_8920: number;
                field_8921: number;
                field_8922: number;
                field_8923: number;
                field_8924: number;
                field_8925: number;
                field_8926: number;
                field_8927: number;
                bgsound_random: { length: number };
                bgsound_mindelay: number;
                bgsound_maxdelay: number;
                field_8928: number;
                field_8929: number;
                field_8930: number;
                field_8931: number;
            });
            (var3 as typeof var3 & { field_8933: number }).field_8933 = arg0.g4();
            var3.level = arg0.g1();
            var3.field_8950 = arg0.g1();
            (var3 as typeof var3 & { field_8956: number }).field_8956 = arg0.g1();
            (var3 as typeof var3 & { field_8957: number }).field_8957 = arg0.g1();
            (var3 as typeof var3 & { field_8961: number }).field_8961 = arg0.g2s();
            var3.field_8916 = arg0.g2s();
            (var3 as typeof var3 & { field_8962: number }).field_8962 = arg0.g2s();
            (var3 as typeof var3 & { field_8963: number }).field_8963 = arg0.g2s();
            (var3 as typeof var3 & { tileX$0: number }).tileX$0 = arg0.g2();
            (var3 as typeof var3 & { tileZ$0: number }).tileZ$0 = arg0.g2();
            var3.field_8915 = arg0.g3();
            var3.field_8917 = arg0.g3();
            (var3 as typeof var3 & { field_8934: number }).field_8934 = arg0.g2();
            (var3 as typeof var3 & { field_8935: number }).field_8935 = arg0.g2();
            (var3 as typeof var3 & { field_8964: number }).field_8964 = arg0.g2();
            (var3 as typeof var3 & { shape: number }).shape = arg0.g1();
            (var3 as typeof var3 & { angle: number }).angle = arg0.g1();
            (var3 as typeof var3 & { field_8977: boolean }).field_8977 = arg0.g1() === 1;
            var3.field_8948 = !(var3 as typeof var3 & { field_8977: unknown }).field_8977;
            var3.field_8951 = arg0.g1s();
            if (var3.field_8951 === -1) {
                (var3.field_8951 as number | undefined) = undefined;
            }
            var3.active = arg0.g1() === 1;
            var3.field_8947 = arg0.g1() === 1;
            var3.hardShadows$0 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_8932: boolean }).field_8932 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_8955: boolean }).field_8955 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_8969: number }).field_8969 = arg0.g1();
            (var3 as typeof var3 & { hillchange_mode: number }).hillchange_mode = arg0.g1();
            (var3 as typeof var3 & { hillchange_value: number }).hillchange_value = arg0.g2s();
            (var3 as typeof var3 & { field_8960: boolean }).field_8960 = arg0.g1() === 1;
            if (arg0.g1() === 1) {
                (var3 as typeof var3 & { field_8936: unknown }).field_8936 = {};
                (var3 as typeof var3 & { field_8936: { field_8937: Int32Array<ArrayBufferLike>[] } }).field_8936.field_8937 =
                    new Array<Int32Array>(arg0.g1());
                const var4 = arg0.g1();
                for (
                    let var5 = 0;
                    var5 < (var3 as typeof var3 & { field_8936: { field_8937: { length: number } } }).field_8936.field_8937.length;
                    var5++
                ) {
                    (var3 as typeof var3 & { field_8936: { field_8937: Int32Array<ArrayBuffer>[] } }).field_8936.field_8937[var5] =
                        new Int32Array(var4);
                    for (let var6 = 0; var6 < var4; var6++) {
                        (var3 as typeof var3 & { field_8936: { field_8937: number[][] } }).field_8936.field_8937[var5][var6] = arg0.g2s();
                    }
                }
            }
            if (arg0.g1() === 1) {
                if ((var3 as typeof var3 & { field_8936: unknown }).field_8936 === undefined) {
                    (var3 as typeof var3 & { field_8936: unknown }).field_8936 = {};
                }
                (var3 as typeof var3 & { field_8936: { field_8938: Int32Array<ArrayBufferLike>[] } }).field_8936.field_8938 =
                    new Array<Int32Array>(arg0.g1());
                const var7 = arg0.g1();
                for (
                    let var8 = 0;
                    var8 < (var3 as typeof var3 & { field_8936: { field_8938: { length: number } } }).field_8936.field_8938.length;
                    var8++
                ) {
                    (var3 as typeof var3 & { field_8936: { field_8938: Int32Array<ArrayBuffer>[] } }).field_8936.field_8938[var8] =
                        new Int32Array(var7);
                    for (let var9 = 0; var9 < var7; var9++) {
                        (var3 as typeof var3 & { field_8936: { field_8938: number[][] } }).field_8936.field_8938[var8][var9] = arg0.g2s();
                    }
                }
            }
            (var3 as typeof var3 & { field_8958: number }).field_8958 = arg0.g2();
            (var3 as typeof var3 & { field_8959: boolean }).field_8959 = arg0.g1() === 1;
            const var10 = arg0.g1();
            if (var10 > 0) {
                var3.field_8949 = new Array<number>(var10);
                for (let var11 = 0; var11 < var10; var11++) {
                    var3.field_8949[var11] = arg0.g2();
                }
            }
            var3.field_8918 = arg0.g2();
            var3.field_8919 = arg0.g2();
            var3.bgsound = arg0.g2();
            var3.field_8923 = arg0.g1();
            var3.field_8920 = arg0.g2();
            var3.field_8921 = arg0.g2();
            var3.field_8922 = arg0.g2();
            var3.field_8924 = arg0.g1();
            var3.field_8925 = arg0.g2();
            var3.field_8926 = arg0.g2();
            var3.field_8927 = arg0.gFloat();
            const var12 = arg0.g1();
            if (var12 > 0) {
                var3.bgsound_random = new Int32Array(var12);
                for (let var13 = 0; var13 < var12; var13++) {
                    (var3 as typeof var3 & { bgsound_random: number[] }).bgsound_random[var13] = arg0.g2();
                }
                var3.bgsound_mindelay = arg0.g3();
                var3.bgsound_maxdelay = arg0.g3();
                (var3 as typeof var3 & { field_8978: number }).field_8978 = arg0.g1();
                var3.field_8928 = arg0.g1();
                var3.field_8929 = arg0.g2();
                var3.field_8930 = arg0.g2();
                var3.field_8931 = arg0.gFloat();
            }
        }
        const var14 = arg0.g2();
        this.field_8975 = new Array<ModelRT7>(var14);
        for (let var15 = 0; var15 < var14; var15++) {
            const var16 = arg0.g4();
            this.field_8975[var16] = new ModelRT7(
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

    // 789 obf: f.erc._cwq
    method_6832(arg0?: unknown, arg1?: unknown, arg2?: unknown): void {}

    // 789 obf: f.erc._cws
    method_6833(arg0?: unknown, arg1?: unknown): void {}

    // 789 obf: f.erc._qf
    service(arg0?: unknown, arg1?: unknown): boolean {
        return true;
    }

    // 789 obf: f.erc._rjh
    method_6834(arg0: {
        // 789 obf: f._cvs
        shape: number;
        // 789 obf: f._cvv
        field_8932: unknown;
        // 789 obf: f._bfl
        field_8933: number;
    }): number {
        return arg0.shape | ((arg0.field_8932 ? 1 : 0) << 8) | (arg0.field_8933 << 9);
    }

    // 789 obf: f.erc._cwu
    serializeForTransfer(arg0: AssetTransferBuffer): void {
        const var1 = new Array<{
            // 789 obf: f.level
            level: number;
            // 789 obf: f._dau
            field_8950: number;
            // 789 obf: f._cvr
            field_8951: number;
            // 789 obf: f._hcj
            field_8717: number;
            // 789 obf: f._hcl
            field_8718: number;
            // 789 obf: f._pmf
            field_8952: unknown;
            // 789 obf: f._pmg
            field_8953: unknown;
            // 789 obf: f._xe
            hardShadows$0: unknown;
            // 789 obf: f._dbh
            field_8948: unknown;
            // 789 obf: f._rin
            field_8949: number[];
            // 789 obf: f._cab
            faceCount: number;
            // 789 obf: f._cvg
            field_8954: {
                field_8955: unknown;
                level: number;
                field_8956: number;
                field_8957: number;
                angle: number;
                shape: number;
                inRemoveRoofArea: unknown;
                field_8946: boolean;
                field_8958: number;
                field_8959: unknown;
                field_8960: boolean;
                hillchange_mode: number;
                field_8936: unknown;
                field_8961: number;
                field_8916: number;
                field_8962: number;
                field_8963: number;
                field_8950: number;
                field_8951: number;
                field_8964: number;
                tileX$0: number;
                tileZ$0: number;
                field_8934: number;
                field_8935: number;
                active: unknown;
                field_8933: number;
                field_8948: unknown;
            }[];
            // 789 obf: f._pmi
            field_8965: {
                field_8939: number;
                field_8940: Float32Array;
                field_8918: unknown;
                field_8919: unknown;
                field_8920: unknown;
                field_8921: unknown;
                field_8922: unknown;
                field_8941: unknown;
                field_8942: unknown;
                field_8943: unknown;
                field_8944: unknown;
                field_8945: unknown;
            }[];
            // 789 obf: f._pmj
            field_8966: {
                bgsound_random: unknown;
                bgsound_mindelay: unknown;
                bgsound_maxdelay: unknown;
                field_8940: Float32Array;
                field_8918: unknown;
                field_8919: unknown;
                field_8920: unknown;
                field_8921: unknown;
                field_8922: unknown;
                field_8941: unknown;
                field_8942: unknown;
                field_8943: unknown;
                field_8944: unknown;
                field_8945: unknown;
            }[];
            // 789 obf: f._rjl
            field_8967: number;
            // 789 obf: f._rjm
            field_8968: number;
        }>(0);
        const var2 = new Array<{
            // 789 obf: f._hph
            field_8960: boolean;
            // 789 obf: f._ngb
            hillchange_mode: number;
            // 789 obf: f._nfw
            field_8936: unknown;
            // 789 obf: f._cvu
            angle: number;
            // 789 obf: f.level
            level: number;
            // 789 obf: f._cvr
            field_8951: number;
            // 789 obf: f._bfl
            field_8933: number;
            // 789 obf: f._dbh
            field_8948: unknown;
            // 789 obf: f._cvs
            shape: number;
            // 789 obf: f._cvv
            field_8932: unknown;
            // 789 obf: f._cvp
            field_8958: number;
            // 789 obf: f._cvz
            field_8959: unknown;
            // 789 obf: f._dbe
            tileX$0: number;
            // 789 obf: f._dbg
            tileZ$0: number;
            // 789 obf: f._hoe
            field_8969: number;
            // 789 obf: f._rin
            field_8949: number[];
        }>(0);
        for (let var3 = 0; var3 < this.field_8974.length; var3++) {
            const var4 = this.field_8974[var3];
            const var5 = (this.method_6834 as ((arg0: typeof var4) => number) & typeof this.method_6834)(var4);
            const var6 = this.field_8975[var5];
            if (var6 === undefined) {
                throw new Error('2870 ');
            }
            const var7 = var6.method_6742()!.getPrimaryTextureAtlasID();
            const var8 = var6.method_6742()!.getSecondaryTextureAtlasID();
            let var9 = 0;
            let var10 = false;
            const var11 = var6.method_6743();
            for (let var12 = 0; var12 < var11!.length; var12++) {
                if ((var11![var12] as NonNullable<typeof var11>[number] & { field_8796: unknown }).field_8796) {
                    var10 = true;
                }
                var9 += var11![var12].faceCount;
            }
            var4.field_8946 = true;
            if (var4.field_8947) {
                (var2.push as ((arg0: typeof var4) => number) & typeof var2.push)(var4);
                var4.field_8946 = false;
            }
            let var13 = false;
            for (let var14 = 0; var14 < var1.length; var14++) {
                const var15 = var1[var14];
                if (var7 !== -1 && var15.field_8717 !== -1 && var7 !== var15.field_8717) {
                    continue;
                }
                if (var8 !== -1 && var15.field_8718 !== -1 && var8 !== var15.field_8718) {
                    continue;
                }
                if (var4.hardShadows$0 !== var15.hardShadows$0) {
                    continue;
                }
                if (var4.field_8948 !== var15.field_8948) {
                    continue;
                }
                if (var4.field_8949 !== undefined) {
                    const var16 = new Array<number>(0);
                    _rjk: for (let var17 = 0; var17 < var4.field_8949.length; var17++) {
                        if (var15.field_8949 !== undefined) {
                            for (let var18 = 0; var18 < var15.field_8949.length; var18++) {
                                if (var15.field_8949[var18] === var4.field_8949[var17]) {
                                    continue _rjk;
                                }
                            }
                        }
                        var16.push(var4.field_8949[var17]);
                    }
                    if (var16.length > 0) {
                        if (var15.field_8949 !== undefined && var16.length > PointLightConstants.MAX_MODEL_POINTLIGHTS - var15.field_8949.length) {
                            continue;
                        }
                        for (let var19 = 0; var19 < var16.length; var19++) {
                            if (var15.field_8949 === undefined) {
                                var15.field_8949 = new Array<number>(1);
                                var15.field_8949[0] = var16[var19];
                            } else {
                                var15.field_8949.push(var16[var19]);
                            }
                        }
                    }
                }
                if ((var9 + var15.faceCount) * 3 > 65535) {
                    continue;
                }
                var15.faceCount += var9;
                if (var15.field_8717 === -1) {
                    var15.field_8717 = var7;
                }
                if (var15.field_8718 === -1) {
                    var15.field_8718 = var8;
                }
                (var15.field_8954.push as ((arg0: typeof var4) => number) & typeof var15.field_8954.push)(var4);
                this.method_6835(var4, var15.field_8965, var15.field_8966);
                var13 = true;
                break;
            }
            if (!var13) {
                const var20 = new Array<{
                    field_8939: number;
                    field_8940: Float32Array;
                    field_8918: unknown;
                    field_8919: unknown;
                    field_8920: unknown;
                    field_8921: unknown;
                    field_8922: unknown;
                    field_8941: unknown;
                    field_8942: unknown;
                    field_8943: unknown;
                    field_8944: unknown;
                    field_8945: unknown;
                }>(0);
                const var21 = new Array<{
                    // 789 obf: f._dan
                    bgsound_random: unknown;
                    // 789 obf: f._dao
                    bgsound_mindelay: unknown;
                    // 789 obf: f._daq
                    bgsound_maxdelay: unknown;
                    // 789 obf: f._czu
                    field_8940: Float32Array;
                    // 789 obf: f._czw
                    field_8918: unknown;
                    // 789 obf: f._czy
                    field_8919: unknown;
                    // 789 obf: f._daa
                    field_8920: unknown;
                    // 789 obf: f._dac
                    field_8921: unknown;
                    // 789 obf: f._dad
                    field_8922: unknown;
                    // 789 obf: f._daf
                    field_8941: unknown;
                    // 789 obf: f._dah
                    field_8942: unknown;
                    // 789 obf: f._dai
                    field_8943: unknown;
                    // 789 obf: f._dak
                    field_8944: unknown;
                    // 789 obf: f._dam
                    field_8945: unknown;
                }>(0);
                this.method_6835(var4, var20, var21);
                const var22 = {
                    level: var4.level,
                    field_8950: var4.field_8950,
                    field_8951: var4.field_8951,
                    field_8717: var7,
                    field_8718: var8,
                    field_8952: var6.method_6756(),
                    field_8953: var6.method_6755(),
                    hardShadows$0: var4.hardShadows$0,
                    field_8948: var4.field_8948,
                    field_8949: var4.field_8949,
                    faceCount: var9,
                    field_8954: [var4],
                    field_8965: var20,
                    field_8966: var21,
                    field_8967: var4.active ? 1 : 0,
                    field_8968: var4.field_8946 ? 0 : 1
                };
                (var1.push as ((arg0: typeof var22) => number) & typeof var1.push)(var22);
            }
        }
        this.method_6836(var1, arg0);
        this.method_6837(var2, arg0);
    }

    // 789 obf: f.erc._rjn
    method_6835(
        arg0: {
            // 789 obf: f._rip
            bgsound: number;
            // 789 obf: f._ric
            field_8915: number;
            // 789 obf: f._rhy
            field_8916: number;
            // 789 obf: f._rie
            field_8917: number;
            // 789 obf: f._czw
            field_8918: unknown;
            // 789 obf: f._czy
            field_8919: unknown;
            // 789 obf: f._daa
            field_8920: unknown;
            // 789 obf: f._dac
            field_8921: unknown;
            // 789 obf: f._dad
            field_8922: unknown;
            // 789 obf: f._riq
            field_8923: unknown;
            // 789 obf: f._rir
            field_8924: unknown;
            // 789 obf: f._ris
            field_8925: unknown;
            // 789 obf: f._riu
            field_8926: unknown;
            // 789 obf: f._riw
            field_8927: unknown;
            // 789 obf: f._dan
            bgsound_random?: { length: number };
            // 789 obf: f._dao
            bgsound_mindelay: unknown;
            // 789 obf: f._daq
            bgsound_maxdelay: unknown;
            // 789 obf: f._riy
            field_8928: unknown;
            // 789 obf: f._rja
            field_8929: unknown;
            // 789 obf: f._rjc
            field_8930: unknown;
            // 789 obf: f._rje
            field_8931: unknown;
        },
        arg1: {
            field_8939: number;
            field_8940: Float32Array;
            field_8918: unknown;
            field_8919: unknown;
            field_8920: unknown;
            field_8921: unknown;
            field_8922: unknown;
            field_8941: unknown;
            field_8942: unknown;
            field_8943: unknown;
            field_8944: unknown;
            field_8945: unknown;
        }[],
        arg2: {
            bgsound_random: unknown;
            bgsound_mindelay: unknown;
            bgsound_maxdelay: unknown;
            field_8940: Float32Array;
            field_8918: unknown;
            field_8919: unknown;
            field_8920: unknown;
            field_8921: unknown;
            field_8922: unknown;
            field_8941: unknown;
            field_8942: unknown;
            field_8943: unknown;
            field_8944: unknown;
            field_8945: unknown;
        }[]
    ): void {
        if (arg0.bgsound >= 0) {
            const var1: Float32Array = vec3.create();
            var1[0] = arg0.field_8915;
            var1[1] = arg0.field_8916;
            var1[2] = arg0.field_8917;
            const var2 = {
                field_8939: arg0.bgsound,
                field_8940: var1,
                field_8918: arg0.field_8918,
                field_8919: arg0.field_8919,
                field_8920: arg0.field_8920,
                field_8921: arg0.field_8921,
                field_8922: arg0.field_8922,
                field_8941: arg0.field_8923,
                field_8942: arg0.field_8924,
                field_8943: arg0.field_8925,
                field_8944: arg0.field_8926,
                field_8945: arg0.field_8927
            };
            arg1.push(var2);
        }
        if (arg0.bgsound_random !== undefined && arg0.bgsound_random.length > 0) {
            const var3: Float32Array = vec3.create();
            var3[0] = arg0.field_8915;
            var3[1] = arg0.field_8916;
            var3[2] = arg0.field_8917;
            const var4 = {
                bgsound_random: arg0.bgsound_random,
                bgsound_mindelay: arg0.bgsound_mindelay,
                bgsound_maxdelay: arg0.bgsound_maxdelay,
                field_8940: var3,
                field_8918: arg0.field_8918,
                field_8919: arg0.field_8919,
                field_8920: arg0.field_8920,
                field_8921: arg0.field_8921,
                field_8922: arg0.field_8922,
                field_8941: arg0.field_8923,
                field_8942: arg0.field_8928,
                field_8943: arg0.field_8929,
                field_8944: arg0.field_8930,
                field_8945: arg0.field_8931
            };
            arg2.push(var4);
        }
    }

    // 789 obf: f.erc._rjp
    method_6836(
        arg0: {
            field_8954: {
                field_8955: unknown;
                level: number;
                field_8956: number;
                field_8957: number;
                angle: number;
                shape: number;
                inRemoveRoofArea: unknown;
                field_8946: boolean;
                field_8958: number;
                field_8959: unknown;
                field_8960: boolean;
                hillchange_mode: number;
                field_8936: unknown;
                field_8961: number;
                field_8916: number;
                field_8962: number;
                field_8963: number;
                field_8950: number;
                field_8951: number;
                field_8964: number;
                tileX$0: number;
                tileZ$0: number;
                field_8934: number;
                field_8935: number;
                active: unknown;
                field_8933: number;
                field_8948: unknown;
            }[];
            hardShadows$0: unknown;
            field_8948: unknown;
            field_8949: number[];
            field_8965: {
                field_8939: number;
                field_8940: Float32Array;
                field_8918: unknown;
                field_8919: unknown;
                field_8920: unknown;
                field_8921: unknown;
                field_8922: unknown;
                field_8941: unknown;
                field_8942: unknown;
                field_8943: unknown;
                field_8944: unknown;
                field_8945: unknown;
            }[];
            field_8966: {
                bgsound_random: unknown;
                bgsound_mindelay: unknown;
                bgsound_maxdelay: unknown;
                field_8940: Float32Array;
                field_8918: unknown;
                field_8919: unknown;
                field_8920: unknown;
                field_8921: unknown;
                field_8922: unknown;
                field_8941: unknown;
                field_8942: unknown;
                field_8943: unknown;
                field_8944: unknown;
                field_8945: unknown;
            }[];
        }[],
        arg1: AssetTransferBuffer
    ): void {
        const var1 = arg1.getPos();
        arg1.setPos(var1 + 2);
        let var2 = 0;
        for (let var3 = 0; var3 < arg0.length; var3++) {
            const var4 = arg0[var3];
            const var5 = new Array<ModelRT7>(var4.field_8954.length);
            const var6 = new Array<{
                // 789 obf: f._dbc
                active: boolean;
                // 789 obf: f._bfl
                field_8933: number;
                // 789 obf: f._cvs
                shape: number;
                // 789 obf: f._cvu
                angle: number;
                // 789 obf: f._dbh
                field_8948: unknown;
                // 789 obf: f._dbk
                field_8970: boolean;
                // 789 obf: f._das
                field_8841: number;
                // 789 obf: f.level
                level: number;
                // 789 obf: f._dau
                field_8950: number;
                // 789 obf: f._cvr
                field_8951: number;
                // 789 obf: f._dbi
                field_8964: number;
                // 789 obf: f._dbe
                tileX$0: number;
                // 789 obf: f._dbg
                tileZ$0: number;
                // 789 obf: f._daw
                aabb: {
                    serializeToPacket: (arg0: AssetTransferBuffer) => void;
                };
                // 789 obf: f._dba
                field_8971: Float32Array;
                // 789 obf: f._rjr
                field_8972: number;
                // 789 obf: f._rjs
                field_8973: number;
            }>(var4.field_8954.length);
            let var7 = 0;
            for (let var8 = 0; var8 < var4.field_8954.length; var8++) {
                const var9 = var4.field_8954[var8];
                if (var9.field_8955) {
                    var5.length--;
                    var6.length--;
                    var7++;
                    continue;
                }
                const var10 = this.field_8975[(this.method_6834 as ((arg0: typeof var9) => number) & typeof this.method_6834)(var9)];
                const var11 = var9.level + 1;
                const var12 =
                    var11 |
                    (var9.field_8956 << 3) |
                    (var9.field_8957 << 9) |
                    (var9.angle << 15) |
                    (var9.shape << 17) |
                    ((var9.inRemoveRoofArea ? 1 : 0) << 22) |
                    ((var9.field_8946 ? 1 : 0) << 23);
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
                    LocShape.method_6772 as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3: boolean,
                        arg4: typeof field_9556
                    ) => ReturnType<typeof LocShape.method_6772>) &
                        typeof LocShape.method_6772
                )(var9.shape, var9.angle, var9.field_8958, var9.field_8959 as boolean, field_9556);
                if ((field_9556 as typeof field_9556 & { field_8862: number }).field_8862 !== (var9.angle * Math.PI) / 2) {
                    var13.rotate(
                        quat4.fromAngleAxis(field_9559, (field_9556 as typeof field_9556 & { field_8862: number }).field_8862, field_9557),
                        true
                    );
                } else if (var9.angle !== 0) {
                    var13.zoneAngle(var9.angle, true);
                }

                if (var9.field_8960 === false && var9.hillchange_mode !== HillChange.field_8745 && var9.field_8936 !== undefined) {
                    (this.method_6838 as ((arg0: typeof var9, arg1: typeof var13, arg2: number) => void) & typeof this.method_6838)(
                        var9,
                        var13,
                        0
                    );
                }
                field_9558[0] = var9.field_8961 + (field_9556 as typeof field_9556 & { field_8863: number }).field_8863;
                field_9558[1] = var9.field_8916 + var9.field_8962;
                field_9558[2] = var9.field_8963 + (field_9556 as typeof field_9556 & { field_8864: number }).field_8864;
                var13.translate(field_9558);
                var5[var8 - var7] = var13;
                (var6[var8 - var7] as
                    | {
                          // 789 obf: f._dbc
                          active: boolean;
                          // 789 obf: f._bfl
                          field_8933: number;
                          // 789 obf: f._cvs
                          shape: number;
                          // 789 obf: f._cvu
                          angle: number;
                          // 789 obf: f._dbh
                          field_8948: unknown;
                          // 789 obf: f._dbk
                          field_8970: boolean;
                          // 789 obf: f._das
                          field_8841: number;
                          // 789 obf: f.level
                          level: number;
                          // 789 obf: f._dau
                          field_8950: number;
                          // 789 obf: f._cvr
                          field_8951: number;
                          // 789 obf: f._dbi
                          field_8964: number;
                          // 789 obf: f._dbe
                          tileX$0: number;
                          // 789 obf: f._dbg
                          tileZ$0: number;
                          // 789 obf: f._daw
                          aabb: {
                              serializeToPacket: (arg0: AssetTransferBuffer) => void;
                          };
                          // 789 obf: f._dba
                          field_8971: Float32Array;
                          // 789 obf: f._rjr
                          field_8972: number;
                          // 789 obf: f._rjs
                          field_8973: number;
                      }
                    | {
                          field_8841: number;
                          level: number;
                          field_8950: number;
                          field_8951: number;
                          field_8964: number;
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
                          field_8971: Float32Array<ArrayBuffer>;
                          field_8972: number;
                          field_8973: number;
                      }) = {
                    field_8841: var12,
                    level: var9.level,
                    field_8950: var9.field_8950,
                    field_8951: var9.field_8951,
                    field_8964: var9.field_8964,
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
                    field_8971: vec3.create(field_9558),
                    field_8972: var9.field_8934 / MapConstants.FINE_PER_TILE,
                    field_8973: var9.field_8935 / MapConstants.FINE_PER_TILE
                };
                if (var9.active) {
                    var6[var8 - var7].active = true;
                    var6[var8 - var7].field_8933 = var9.field_8933;
                    var6[var8 - var7].shape = var9.shape;
                    var6[var8 - var7].angle = var9.angle;
                    var6[var8 - var7].field_8948 = var9.field_8948;
                }
                if (!var9.field_8946) {
                    var6[var8 - var7].field_8970 = true;
                }
            }
            if (var5.length === 0) {
                continue;
            }
            const var14 = new ModelRT7(undefined, undefined, undefined, undefined, undefined, var5);
            arg1.p1(var14.method_6756() ? 1 : 0);
            arg1.p1(var14.method_6755() ? 1 : 0);
            arg1.p1(var4.hardShadows$0 ? 1 : 0);
            arg1.p1(var4.field_8948 ? 1 : 0);
            if (var4.field_8949 !== undefined) {
                arg1.p2(var4.field_8949.length);
                for (let var15 = 0; var15 < var4.field_8949.length; var15++) {
                    arg1.p2(var4.field_8949[var15]);
                }
            } else {
                arg1.p2(0);
            }
            arg1.p2(var4.field_8965.length);
            for (let var16 = 0; var16 < var4.field_8965.length; var16++) {
                const var17:
                    | {
                          // 789 obf: f._czt
                          field_8939: number;
                          // 789 obf: f._czu
                          field_8940: number[];
                          // 789 obf: f._czw
                          field_8918: number;
                          // 789 obf: f._czy
                          field_8919: number;
                          // 789 obf: f._daa
                          field_8920: number;
                          // 789 obf: f._dac
                          field_8921: number;
                          // 789 obf: f._dad
                          field_8922: number;
                          // 789 obf: f._daf
                          field_8941: number;
                          // 789 obf: f._dah
                          field_8942: number;
                          // 789 obf: f._dai
                          field_8943: number;
                          // 789 obf: f._dak
                          field_8944: number;
                          // 789 obf: f._dam
                          field_8945: number;
                          // 789 obf: f._dan
                          bgsound_random: number[];
                          // 789 obf: f._dao
                          bgsound_mindelay: number;
                          // 789 obf: f._daq
                          bgsound_maxdelay: number;
                      }
                    | {
                          field_8939: number;
                          field_8940: Float32Array;
                          field_8918: unknown;
                          field_8919: unknown;
                          field_8920: unknown;
                          field_8921: unknown;
                          field_8922: unknown;
                          field_8941: unknown;
                          field_8942: unknown;
                          field_8943: unknown;
                          field_8944: unknown;
                          field_8945: unknown;
                      }
                    | {
                          bgsound_random: unknown;
                          bgsound_mindelay: unknown;
                          bgsound_maxdelay: unknown;
                          field_8940: Float32Array;
                          field_8918: unknown;
                          field_8919: unknown;
                          field_8920: unknown;
                          field_8921: unknown;
                          field_8922: unknown;
                          field_8941: unknown;
                          field_8942: unknown;
                          field_8943: unknown;
                          field_8944: unknown;
                          field_8945: unknown;
                      } = var4.field_8965[var16];
                arg1.p2(var17.field_8939);
                arg1.p3(var17.field_8940[0]);
                arg1.p3(var17.field_8940[1]);
                arg1.p3(var17.field_8940[2]);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_8918);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_8919);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_8920);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_8921);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_8922);
                (arg1.p1 as ((arg0: unknown) => void) & typeof arg1.p1)(var17.field_8941);
                (arg1.p1 as ((arg0: unknown) => void) & typeof arg1.p1)(var17.field_8942);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_8943);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_8944);
                arg1.pFloat(var17.field_8945);
            }
            arg1.p2(var4.field_8966.length);
            for (let var18 = 0; var18 < var4.field_8966.length; var18++) {
                const var19:
                    | {
                          // 789 obf: f._czt
                          field_8939: number;
                          // 789 obf: f._czu
                          field_8940: number[];
                          // 789 obf: f._czw
                          field_8918: number;
                          // 789 obf: f._czy
                          field_8919: number;
                          // 789 obf: f._daa
                          field_8920: number;
                          // 789 obf: f._dac
                          field_8921: number;
                          // 789 obf: f._dad
                          field_8922: number;
                          // 789 obf: f._daf
                          field_8941: number;
                          // 789 obf: f._dah
                          field_8942: number;
                          // 789 obf: f._dai
                          field_8943: number;
                          // 789 obf: f._dak
                          field_8944: number;
                          // 789 obf: f._dam
                          field_8945: number;
                          // 789 obf: f._dan
                          bgsound_random: number[];
                          // 789 obf: f._dao
                          bgsound_mindelay: number;
                          // 789 obf: f._daq
                          bgsound_maxdelay: number;
                      }
                    | {
                          field_8939: number;
                          field_8940: Float32Array;
                          field_8918: unknown;
                          field_8919: unknown;
                          field_8920: unknown;
                          field_8921: unknown;
                          field_8922: unknown;
                          field_8941: unknown;
                          field_8942: unknown;
                          field_8943: unknown;
                          field_8944: unknown;
                          field_8945: unknown;
                      }
                    | {
                          bgsound_random: unknown;
                          bgsound_mindelay: unknown;
                          bgsound_maxdelay: unknown;
                          field_8940: Float32Array;
                          field_8918: unknown;
                          field_8919: unknown;
                          field_8920: unknown;
                          field_8921: unknown;
                          field_8922: unknown;
                          field_8941: unknown;
                          field_8942: unknown;
                          field_8943: unknown;
                          field_8944: unknown;
                          field_8945: unknown;
                      } = var4.field_8966[var18];
                arg1.p1((var19.bgsound_random as { length: number }).length);
                for (let var20 = 0; var20 < (var19.bgsound_random as { length: number }).length; var20++) {
                    arg1.p2((var19.bgsound_random as number[])[var20]);
                }
                (arg1.p3 as ((arg0: unknown) => void) & typeof arg1.p3)(var19.bgsound_mindelay);
                (arg1.p3 as ((arg0: unknown) => void) & typeof arg1.p3)(var19.bgsound_maxdelay);
                arg1.p3(var19.field_8940[0]);
                arg1.p3(var19.field_8940[1]);
                arg1.p3(var19.field_8940[2]);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_8918);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_8919);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_8920);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_8921);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_8922);
                (arg1.p1 as ((arg0: unknown) => void) & typeof arg1.p1)(var19.field_8941);
                (arg1.p1 as ((arg0: unknown) => void) & typeof arg1.p1)(var19.field_8942);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_8943);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_8944);
                arg1.pFloat(var19.field_8945);
            }
            arg1.p2(var6.length);
            for (let var21 = 0; var21 < var6.length; var21++) {
                const var22 = var6[var21];
                arg1.p4(var22.field_8841);
                arg1.p1(var22.level);
                arg1.p1(var22.field_8950);
                arg1.p1(var22.field_8951 === undefined ? -1 : var22.field_8951);
                arg1.p2(var22.field_8964);
                arg1.p2(var22.tileX$0);
                arg1.p2(var22.tileZ$0);
                var22.aabb.serializeToPacket(arg1);
                arg1.p2(var22.field_8971[0]);
                arg1.p2(var22.field_8971[1]);
                arg1.p2(var22.field_8971[2]);
                arg1.p1(var22.field_8972);
                arg1.p1(var22.field_8973);
                if (var22.active) {
                    arg1.p1(1);
                    arg1.p4(var22.field_8933);
                    arg1.p1(var22.shape);
                    arg1.p1(var22.angle);
                    arg1.p1(var22.field_8948 ? 1 : 0);
                } else {
                    arg1.p1(0);
                }
                if (var22.field_8970) {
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

    // 789 obf: f.erc._rju
    method_6837(
        arg0: {
            field_8960: boolean;
            hillchange_mode: number;
            field_8936: unknown;
            angle: number;
            level: number;
            field_8951: number;
            field_8933: number;
            field_8948: unknown;
            shape: number;
            field_8932: unknown;
            field_8958: number;
            field_8959: unknown;
            tileX$0: number;
            tileZ$0: number;
            field_8969: number;
            field_8949: number[];
        }[],
        arg1: AssetTransferBuffer
    ): void {
        arg1.p2(arg0.length);
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0[var1];
            let var3 = this.field_8975[this.method_6834(var2)];
            var3 = new (
                ModelRT7 as (new (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined, arg4: typeof var3) => ModelRT7) &
                    typeof ModelRT7
            )(undefined, undefined, undefined, undefined, var3);
            if (var2.field_8960 === false && var2.hillchange_mode !== HillChange.field_8745 && var2.field_8936 !== undefined) {
                (this.method_6838 as ((arg0: typeof var2, arg1: typeof var3, arg2: number) => void) & typeof this.method_6838)(
                    var2,
                    var3,
                    var2.angle
                );
            }
            arg1.p1(var2.level);
            arg1.p1(var2.field_8951 === undefined ? -1 : var2.field_8951);
            arg1.p4(var2.field_8933);
            arg1.p1(var2.field_8948 ? 1 : 0);
            arg1.p1(var2.shape);
            arg1.p1(var2.angle);
            arg1.p1(var2.field_8932 ? 1 : 0);
            arg1.p2(var2.field_8958);
            arg1.p1(var2.field_8959 ? 1 : 0);
            arg1.p2(var2.tileX$0);
            arg1.p2(var2.tileZ$0);
            arg1.p1(var2.field_8969);
            if (var2.field_8949 !== undefined) {
                arg1.p1(var2.field_8949.length);
                for (let var4 = 0; var4 < var2.field_8949.length; var4++) {
                    arg1.p2(var2.field_8949[var4]);
                }
            } else {
                arg1.p1(0);
            }
            var3.serializeToPacket(arg1);
            var3.destroy();
        }
    }

    // 789 obf: f.erc._rjv
    method_6838(
        arg0: {
            // 789 obf: f._nfy
            field_8934: number;
            // 789 obf: f._nga
            field_8935: number;
            // 789 obf: f._nfw
            field_8936: { field_8937: number[][]; field_8938: number[][] };
            // 789 obf: f._rhy
            field_8916: number;
            // 789 obf: f._ngb
            hillchange_mode: number;
            // 789 obf: f._ngd
            hillchange_value: number;
        },
        arg1: ModelRT7,
        arg2: number
    ): void {
        const method_8056 = (arg0_2: number, arg1: number) => {
            const var1 = arg0.field_8934;
            const var2 = arg0.field_8935;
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
                return arg0.field_8936.field_8937[var6][var7] - arg0.field_8916;
            }

            if (var8 === 0) {
                const var10 = arg0.field_8936.field_8937[var6][var7];
                const var11 = arg0.field_8936.field_8937[var6][var7 + 1];
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_8916;
            } else if (var9 === 0) {
                return (
                    (arg0.field_8936.field_8937[var6][var7] * (var5 - var8) + arg0.field_8936.field_8937[var6 + 1][var7] * var8) / var5 -
                    arg0.field_8916
                );
            } else {
                const var10 =
                    (arg0.field_8936.field_8937[var6][var7] * (var5 - var8) + arg0.field_8936.field_8937[var6 + 1][var7] * var8) / var5;
                const var11 =
                    (arg0.field_8936.field_8937[var6][var7 + 1] * (var5 - var8) + arg0.field_8936.field_8937[var6 + 1][var7 + 1] * var8) /
                    var5;
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_8916;
            }
        };

        const method_8057 = (arg0_2: number, arg1: number) => {
            if (arg0.field_8936.field_8938 === undefined) {
                return undefined;
            }
            const var1 = arg0.field_8934;
            const var2 = arg0.field_8935;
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
                return arg0.field_8936.field_8938[var6][var7] - arg0.field_8916;
            }

            if (var8 === 0) {
                const var10 = arg0.field_8936.field_8938[var6][var7];
                const var11 = arg0.field_8936.field_8938[var6][var7 + 1];
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_8916;
            } else if (var9 === 0) {
                return (
                    (arg0.field_8936.field_8938[var6][var7] * (var5 - var8) + arg0.field_8936.field_8938[var6 + 1][var7] * var8) / var5 -
                    arg0.field_8916
                );
            } else {
                const var10 =
                    (arg0.field_8936.field_8938[var6][var7] * (var5 - var8) + arg0.field_8936.field_8938[var6 + 1][var7] * var8) / var5;
                const var11 =
                    (arg0.field_8936.field_8938[var6][var7 + 1] * (var5 - var8) + arg0.field_8936.field_8938[var6 + 1][var7 + 1] * var8) /
                    var5;
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_8916;
            }
        };
        if (arg0.hillchange_mode === HillChange.ROTATE$1) {
            const var3 = (arg0.hillchange_value & 255) * 4;
            const var4 = ((arg0.hillchange_value >> 8) & 255) * 4;
            const var5 = ((arg0.hillchange_value >> 16) & 255) << 2;
            const var6 = ((arg0.hillchange_value >> 24) & 255) << 2;
            const var7 = arg1.method_6754(var3, var4, var5, var6, method_8056);
            if (var7 !== undefined) {
                arg1.transform(var7);
            }
        } else {
            arg1.method_6688(
                arg0.hillchange_mode,
                arg0.hillchange_value,
                method_8056,
                method_8057 as (arg0: number, arg1: number) => number
            );
        }
    }

    // 789 obf: f.erc.tidyup
    tidyup(): void {
        for (const var1 in this.field_8975) {
            const var2 = this.field_8975[var1];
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
