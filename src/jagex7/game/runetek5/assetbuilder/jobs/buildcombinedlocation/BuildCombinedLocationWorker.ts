import type { Packet } from '../../../../../bytepacking/Packet';
import { MapConstants } from '../../../../../constants/MapConstants';
import { quat4 } from '../../../../../glMatrix/quat4';
import { vec3 } from '../../../../../glMatrix/vec3';
import { PointLightConstants } from '../../../../../graphics/runetek7/lighting/PointLightConstants';
import { HillChange } from '../../../../../graphics/runetek7/model/HillChange';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { LocShape } from '../../../config/loctype/LocShape';
import { LODLevel } from '../../../lod/LODLevel';

// 789 obf: bootstrap.bjc.d
const field_6092 = {};
// 789 obf: bootstrap.bjc.c
const field_6093 = quat4.create();
// 789 obf: bootstrap.bjc.b
const field_6094 = vec3.create();
// 789 obf: bootstrap.bjc.a
const field_6095 = new Float32Array([0, 1, 0]);

// 789 obf: bootstrap.bjc
export class BuildCombinedLocationWorker {
    // 789 obf: bootstrap.bjc._vyo
    field_3662!: {
        field_3649: boolean;
        field_3650: unknown;
        field_1629: unknown;
        field_3268: unknown;
        field_3651: unknown[];
        level: number;
        field_3576: unknown;
        field_1411: number;
        field_3145: unknown;
        bgsound: number;
        field_3644: number;
        field_3645: number;
        field_3646: number;
        field_3647: unknown;
        field_3648: unknown;
        field_3584: unknown;
        field_3586: unknown;
        field_3587: unknown;
        field_3166: unknown;
        field_3167: unknown;
        field_3168: unknown;
        field_3169: unknown;
        field_3170: unknown;
        bgsound_random: { length: number };
        bgsound_mindelay: unknown;
        bgsound_maxdelay: unknown;
        field_3172: unknown;
        field_3173: unknown;
        field_3174: unknown;
        field_3175: unknown;
    }[];
    // 789 obf: bootstrap.bjc._wab
    field_3663!: ModelRT7[];
    // 789 obf: bootstrap.bjc._fsb
    field_1413: number;
    // 789 obf: bootstrap.bjc.name
    name!: string;

    // 789 obf: bootstrap.bjc.<init>
    constructor(arg0: Packet) {
        this.field_1413 = LODLevel.field_1405;
        this.method_2687(arg0);
    }

    // 789 obf: bootstrap.bjc._nby
    method_2687(arg0: Packet): void {
        this.field_1413 = arg0.g1();
        const var1 = arg0.method_46();
        this.field_3662 = new Array<{
            // 789 obf: bootstrap._wae
            field_3649: boolean;
            // 789 obf: bootstrap._vzc
            field_3650: unknown;
            // 789 obf: bootstrap._hck
            field_1629: unknown;
            // 789 obf: bootstrap._duo
            field_3268: unknown;
            // 789 obf: bootstrap._vzj
            field_3651: unknown[];
            // 789 obf: bootstrap.level
            level: number;
            // 789 obf: bootstrap._nft
            field_3576: unknown;
            // 789 obf: bootstrap._fqy
            field_1411: number;
            // 789 obf: bootstrap._gww
            field_3145: unknown;
            // 789 obf: bootstrap._vzl
            bgsound: number;
            // 789 obf: bootstrap._vyz
            field_3644: number;
            // 789 obf: bootstrap._vyu
            field_3645: number;
            // 789 obf: bootstrap._vzb
            field_3646: number;
            // 789 obf: bootstrap._net
            field_3647: unknown;
            // 789 obf: bootstrap._nev
            field_3648: unknown;
            // 789 obf: bootstrap._ney
            field_3584: unknown;
            // 789 obf: bootstrap._nfa
            field_3586: unknown;
            // 789 obf: bootstrap._nfc
            field_3587: unknown;
            // 789 obf: bootstrap._vzn
            field_3166: unknown;
            // 789 obf: bootstrap._vzo
            field_3167: unknown;
            // 789 obf: bootstrap._vzq
            field_3168: unknown;
            // 789 obf: bootstrap._vzr
            field_3169: unknown;
            // 789 obf: bootstrap._vzt
            field_3170: unknown;
            // 789 obf: bootstrap._nfl
            bgsound_random: { length: number };
            // 789 obf: bootstrap._nfn
            bgsound_mindelay: unknown;
            // 789 obf: bootstrap._nfp
            bgsound_maxdelay: unknown;
            // 789 obf: bootstrap._vzv
            field_3172: unknown;
            // 789 obf: bootstrap._vzw
            field_3173: unknown;
            // 789 obf: bootstrap._vzy
            field_3174: unknown;
            // 789 obf: bootstrap._vzz
            field_3175: unknown;
        }>(var1);
        for (let var2 = 0; var2 < var1; var2++) {
            const var3 = (this.field_3662[var2] = {} as {
                field_3649: boolean;
                field_3650: boolean;
                field_1629: boolean;
                field_3268: boolean;
                field_3651: unknown[];
                level: number;
                field_3576: number;
                field_1411: number;
                field_3145: boolean;
                bgsound: number;
                field_3644: number;
                field_3645: number;
                field_3646: number;
                field_3647: unknown;
                field_3648: unknown;
                field_3584: unknown;
                field_3586: unknown;
                field_3587: unknown;
                field_3166: number;
                field_3167: number;
                field_3168: unknown;
                field_3169: unknown;
                field_3170: unknown;
                bgsound_random: { length: number };
                bgsound_mindelay: number;
                bgsound_maxdelay: number;
                field_3172: number;
                field_3173: unknown;
                field_3174: unknown;
                field_3175: unknown;
            });
            (var3 as typeof var3 & { field_2516: number }).field_2516 = arg0.g4();
            var3.level = arg0.g1();
            var3.field_3576 = arg0.g1();
            (var3 as typeof var3 & { field_3653: number }).field_3653 = arg0.g1();
            (var3 as typeof var3 & { field_3654: number }).field_3654 = arg0.g1();
            (var3 as typeof var3 & { field_3656: number }).field_3656 = arg0.method_292();
            var3.field_3645 = arg0.method_292();
            (var3 as typeof var3 & { field_3657: number }).field_3657 = arg0.method_292();
            (var3 as typeof var3 & { field_3658: number }).field_3658 = arg0.method_292();
            (var3 as typeof var3 & { field_2517: number }).field_2517 = arg0.method_46();
            (var3 as typeof var3 & { field_2518: number }).field_2518 = arg0.method_46();
            var3.field_3644 = arg0.g3();
            var3.field_3646 = arg0.g3();
            (var3 as typeof var3 & { locationWidth: number }).locationWidth = arg0.method_46();
            (var3 as typeof var3 & { locationLength: number }).locationLength = arg0.method_46();
            (var3 as typeof var3 & { field_3269: number }).field_3269 = arg0.method_46();
            (var3 as typeof var3 & { field_2011: number }).field_2011 = arg0.g1();
            (var3 as typeof var3 & { angle: number }).angle = arg0.g1();
            (var3 as typeof var3 & { field_3561: boolean }).field_3561 = arg0.g1() === 1;
            var3.field_3268 = !(var3 as typeof var3 & { field_3561: unknown }).field_3561;
            var3.field_1411 = arg0.method_48();
            if (var3.field_1411 === -1) {
                (var3.field_1411 as number | undefined) = undefined;
            }
            var3.field_3145 = arg0.g1() === 1;
            var3.field_3650 = arg0.g1() === 1;
            var3.field_1629 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_3115: boolean }).field_3115 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_3652: boolean }).field_3652 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_3661: number }).field_3661 = arg0.g1();
            (var3 as typeof var3 & { hillChangeMode: number }).hillChangeMode = arg0.g1();
            (var3 as typeof var3 & { hillChangeValue: number }).hillChangeValue = arg0.method_292();
            (var3 as typeof var3 & { field_3655: boolean }).field_3655 = arg0.g1() === 1;
            if (arg0.g1() === 1) {
                (var3 as typeof var3 & { contourHeights: unknown }).contourHeights = {};
                (var3 as typeof var3 & { contourHeights: { floorHeights: Int32Array<ArrayBufferLike>[] } }).contourHeights.floorHeights =
                    new Array<Int32Array>(arg0.g1());
                const var4 = arg0.g1();
                for (
                    let var5 = 0;
                    var5 <
                    (var3 as typeof var3 & { contourHeights: { floorHeights: { length: number } } }).contourHeights.floorHeights.length;
                    var5++
                ) {
                    (var3 as typeof var3 & { contourHeights: { floorHeights: Int32Array<ArrayBuffer>[] } }).contourHeights.floorHeights[
                        var5
                    ] = new Int32Array(var4);
                    for (let var6 = 0; var6 < var4; var6++) {
                        (var3 as typeof var3 & { contourHeights: { floorHeights: unknown[][] } }).contourHeights.floorHeights[var5][var6] =
                            arg0.method_292();
                    }
                }
            }
            if (arg0.g1() === 1) {
                if ((var3 as typeof var3 & { contourHeights: unknown }).contourHeights === undefined) {
                    (var3 as typeof var3 & { contourHeights: unknown }).contourHeights = {};
                }
                (
                    var3 as typeof var3 & { contourHeights: { ceilingHeights: Int32Array<ArrayBufferLike>[] } }
                ).contourHeights.ceilingHeights = new Array<Int32Array>(arg0.g1());
                const var7 = arg0.g1();
                for (
                    let var8 = 0;
                    var8 <
                    (var3 as typeof var3 & { contourHeights: { ceilingHeights: { length: number } } }).contourHeights.ceilingHeights.length;
                    var8++
                ) {
                    (var3 as typeof var3 & { contourHeights: { ceilingHeights: Int32Array<ArrayBuffer>[] } }).contourHeights.ceilingHeights[
                        var8
                    ] = new Int32Array(var7);
                    for (let var9 = 0; var9 < var7; var9++) {
                        (var3 as typeof var3 & { contourHeights: { ceilingHeights: unknown[][] } }).contourHeights.ceilingHeights[var8][
                            var9
                        ] = arg0.method_292();
                    }
                }
            }
            (var3 as typeof var3 & { field_3563: number }).field_3563 = arg0.method_46();
            (var3 as typeof var3 & { field_3562: boolean }).field_3562 = arg0.g1() === 1;
            const var10 = arg0.g1();
            if (var10 > 0) {
                var3.field_3651 = new Array<unknown>(var10);
                for (let var11 = 0; var11 < var10; var11++) {
                    var3.field_3651[var11] = arg0.method_46();
                }
            }
            var3.field_3647 = arg0.method_46();
            var3.field_3648 = arg0.method_46();
            var3.bgsound = arg0.method_46();
            var3.field_3166 = arg0.g1();
            var3.field_3584 = arg0.method_46();
            var3.field_3586 = arg0.method_46();
            var3.field_3587 = arg0.method_46();
            var3.field_3167 = arg0.g1();
            var3.field_3168 = arg0.method_46();
            var3.field_3169 = arg0.method_46();
            var3.field_3170 = arg0.method_47();
            const var12 = arg0.g1();
            if (var12 > 0) {
                var3.bgsound_random = new Int32Array(var12);
                for (let var13 = 0; var13 < var12; var13++) {
                    (var3 as typeof var3 & { bgsound_random: unknown[] }).bgsound_random[var13] = arg0.method_46();
                }
                var3.bgsound_mindelay = arg0.g3();
                var3.bgsound_maxdelay = arg0.g3();
                (var3 as typeof var3 & { field_3171: number }).field_3171 = arg0.g1();
                var3.field_3172 = arg0.g1();
                var3.field_3173 = arg0.method_46();
                var3.field_3174 = arg0.method_46();
                var3.field_3175 = arg0.method_47();
            }
        }
        const var14 = arg0.method_46();
        this.field_3663 = new Array<ModelRT7>(var14);
        for (let var15 = 0; var15 < var14; var15++) {
            const var16 = arg0.g4();
            this.field_3663[var16] = new ModelRT7(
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

    // 789 obf: bootstrap.bjc._htg
    method_2688(arg0?: unknown, arg1?: unknown, arg2?: unknown): void {}

    // 789 obf: bootstrap.bjc._htj
    method_2689(arg0?: unknown, arg1?: unknown): void {}

    // 789 obf: bootstrap.bjc._ph
    method_138(arg0?: unknown, arg1?: unknown): boolean {
        return true;
    }

    // 789 obf: bootstrap.bjc._wac
    method_3294(arg0: {
        // 789 obf: bootstrap._duk
        field_2011: number;
        // 789 obf: bootstrap._fqz
        field_3115: unknown;
        // 789 obf: bootstrap._zg
        field_2516: number;
    }): number {
        return arg0.field_2011 | ((arg0.field_3115 ? 1 : 0) << 8) | (arg0.field_2516 << 9);
    }

    // 789 obf: bootstrap.bjc._dqk
    method_2678(arg0: {
        // 789 obf: bootstrap._iuo
        getPos: () => unknown;

        // 789 obf: bootstrap._iun
        setPos: (arg0: unknown) => void;

        // 789 obf: bootstrap._gfd
        method_187: (arg0: unknown) => void;

        // 789 obf: bootstrap._gfe
        method_186: (arg0: unknown) => void;

        // 789 obf: bootstrap._iuu
        method_280: (arg0: unknown) => void;

        // 789 obf: bootstrap._ivb
        method_285: (arg0: unknown) => void;

        // 789 obf: bootstrap._iuv
        method_196: (arg0: number) => void;

        // 789 obf: bootstrap._ivi
        method_289: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        const var1 = new Array<{
            // 789 obf: bootstrap.level
            level: number;
            // 789 obf: bootstrap._nft
            field_3576: unknown;
            // 789 obf: bootstrap._fqy
            field_1411: number;
            // 789 obf: bootstrap._prv
            primaryTextureAtlasID: number;
            // 789 obf: bootstrap._prx
            secondaryTextureAtlasID: number;
            // 789 obf: bootstrap._jkx
            field_3573: unknown;
            // 789 obf: bootstrap._jkz
            field_3572: unknown;
            // 789 obf: bootstrap._hck
            field_1629: unknown;
            // 789 obf: bootstrap._duo
            field_3268: unknown;
            // 789 obf: bootstrap._vzj
            field_3651: unknown[];
            // 789 obf: bootstrap._bnk
            faceCount: number;
            // 789 obf: bootstrap._ikr
            field_3564: {
                field_3652: unknown;
                level: number;
                field_3653: number;
                field_3654: number;
                angle: number;
                field_2011: number;
                inRemoveRoofArea: unknown;
                field_3649: boolean;
                field_3563: number;
                field_3562: unknown;
                field_3655: boolean;
                hillChangeMode: number;
                contourHeights: unknown;
                field_3656: number;
                field_3645: number;
                field_3657: number;
                field_3658: number;
                field_3576: unknown;
                field_1411: number;
                field_3269: unknown;
                field_2517: unknown;
                field_2518: unknown;
                locationWidth: number;
                locationLength: number;
                field_3145: unknown;
                field_2516: number;
                field_3268: unknown;
            }[];
            // 789 obf: bootstrap._jlb
            field_3582: {
                field_3583: number;
                field_3588: Float32Array;
                field_3647: unknown;
                field_3648: unknown;
                field_3584: unknown;
                field_3586: unknown;
                field_3587: unknown;
                field_3585: unknown;
                field_3589: unknown;
                field_3590: unknown;
                field_3591: unknown;
                field_3592: unknown;
            }[];
            // 789 obf: bootstrap._jlc
            field_3593: {
                bgsound_random: unknown;
                bgsound_mindelay: unknown;
                bgsound_maxdelay: unknown;
                field_3588: Float32Array;
                field_3647: unknown;
                field_3648: unknown;
                field_3584: unknown;
                field_3586: unknown;
                field_3587: unknown;
                field_3585: unknown;
                field_3589: unknown;
                field_3590: unknown;
                field_3591: unknown;
                field_3592: unknown;
            }[];
            // 789 obf: bootstrap._wah
            field_3659: number;
            // 789 obf: bootstrap._wai
            field_3660: number;
        }>(0);
        const var2 = new Array<{
            // 789 obf: bootstrap._frt
            field_3655: boolean;
            // 789 obf: bootstrap._hoe
            hillChangeMode: number;
            // 789 obf: bootstrap._hny
            contourHeights: unknown;
            // 789 obf: bootstrap._dum
            angle: number;
            // 789 obf: bootstrap.level
            level: number;
            // 789 obf: bootstrap._fqy
            field_1411: number;
            // 789 obf: bootstrap._zg
            field_2516: number;
            // 789 obf: bootstrap._duo
            field_3268: unknown;
            // 789 obf: bootstrap._duk
            field_2011: number;
            // 789 obf: bootstrap._fqz
            field_3115: unknown;
            // 789 obf: bootstrap._fpv
            field_3563: unknown;
            // 789 obf: bootstrap._fpx
            field_3562: unknown;
            // 789 obf: bootstrap._hpg
            field_2517: unknown;
            // 789 obf: bootstrap._hph
            field_2518: unknown;
            // 789 obf: bootstrap._fqk
            field_3661: unknown;
            // 789 obf: bootstrap._vzj
            field_3651: unknown[];
        }>(0);
        for (let var3 = 0; var3 < this.field_3662.length; var3++) {
            const var4 = this.field_3662[var3];
            const var5 = (this.method_3294 as ((arg0: typeof var4) => number) & typeof this.method_3294)(var4);
            const var6 = this.field_3663[var5];
            if (var6 === undefined) {
                throw new Error('1318 ');
            }
            const var7 = var6.method_1004()!.method_555();
            const var8 = var6.method_1004()!.method_556();
            let var9 = 0;
            let var10 = false;
            const var11 = var6.method_1006();
            for (let var12 = 0; var12 < var11!.length; var12++) {
                if ((var11![var12] as NonNullable<typeof var11>[number] & { field_1069: unknown }).field_1069) {
                    var10 = true;
                }
                var9 += var11![var12].faceCount;
            }
            var4.field_3649 = true;
            if (var4.field_3650) {
                (var2.push as ((arg0: typeof var4) => number) & typeof var2.push)(var4);
                var4.field_3649 = false;
            }
            let var13 = false;
            for (let var14 = 0; var14 < var1.length; var14++) {
                const var15 = var1[var14];
                if (var7 !== -1 && var15.primaryTextureAtlasID !== -1 && var7 !== var15.primaryTextureAtlasID) {
                    continue;
                }
                if (var8 !== -1 && var15.secondaryTextureAtlasID !== -1 && var8 !== var15.secondaryTextureAtlasID) {
                    continue;
                }
                if (var4.field_1629 !== var15.field_1629) {
                    continue;
                }
                if (var4.field_3268 !== var15.field_3268) {
                    continue;
                }
                if (var4.field_3651 !== undefined) {
                    const var16 = new Array<unknown>(0);
                    _waf: for (let var17 = 0; var17 < var4.field_3651.length; var17++) {
                        if (var15.field_3651 !== undefined) {
                            for (let var18 = 0; var18 < var15.field_3651.length; var18++) {
                                if (var15.field_3651[var18] === var4.field_3651[var17]) {
                                    continue _waf;
                                }
                            }
                        }
                        var16.push(var4.field_3651[var17]);
                    }
                    if (var16.length > 0) {
                        if (var15.field_3651 !== undefined && var16.length > PointLightConstants.field_631 - var15.field_3651.length) {
                            continue;
                        }
                        for (let var19 = 0; var19 < var16.length; var19++) {
                            if (var15.field_3651 === undefined) {
                                var15.field_3651 = new Array<unknown>(1);
                                var15.field_3651[0] = var16[var19];
                            } else {
                                var15.field_3651.push(var16[var19]);
                            }
                        }
                    }
                }
                if ((var9 + var15.faceCount) * 3 > 65535) {
                    continue;
                }
                var15.faceCount += var9;
                if (var15.primaryTextureAtlasID === -1) {
                    var15.primaryTextureAtlasID = var7;
                }
                if (var15.secondaryTextureAtlasID === -1) {
                    var15.secondaryTextureAtlasID = var8;
                }
                (var15.field_3564.push as ((arg0: typeof var4) => number) & typeof var15.field_3564.push)(var4);
                this.method_3295(var4, var15.field_3582, var15.field_3593);
                var13 = true;
                break;
            }
            if (!var13) {
                const var20 = new Array<{
                    field_3583: number;
                    field_3588: Float32Array;
                    field_3647: unknown;
                    field_3648: unknown;
                    field_3584: unknown;
                    field_3586: unknown;
                    field_3587: unknown;
                    field_3585: unknown;
                    field_3589: unknown;
                    field_3590: unknown;
                    field_3591: unknown;
                    field_3592: unknown;
                }>(0);
                const var21 = new Array<{
                    // 789 obf: bootstrap._nfl
                    bgsound_random: unknown;
                    // 789 obf: bootstrap._nfn
                    bgsound_mindelay: unknown;
                    // 789 obf: bootstrap._nfp
                    bgsound_maxdelay: unknown;
                    // 789 obf: bootstrap._ner
                    field_3588: Float32Array;
                    // 789 obf: bootstrap._net
                    field_3647: unknown;
                    // 789 obf: bootstrap._nev
                    field_3648: unknown;
                    // 789 obf: bootstrap._ney
                    field_3584: unknown;
                    // 789 obf: bootstrap._nfa
                    field_3586: unknown;
                    // 789 obf: bootstrap._nfc
                    field_3587: unknown;
                    // 789 obf: bootstrap._nfd
                    field_3585: unknown;
                    // 789 obf: bootstrap._nff
                    field_3589: unknown;
                    // 789 obf: bootstrap._nfh
                    field_3590: unknown;
                    // 789 obf: bootstrap._nfi
                    field_3591: unknown;
                    // 789 obf: bootstrap._nfj
                    field_3592: unknown;
                }>(0);
                this.method_3295(var4, var20, var21);
                const var22 = {
                    level: var4.level,
                    field_3576: var4.field_3576,
                    field_1411: var4.field_1411,
                    primaryTextureAtlasID: var7,
                    secondaryTextureAtlasID: var8,
                    field_3573: var6.method_1021(),
                    field_3572: var6.method_1020(),
                    field_1629: var4.field_1629,
                    field_3268: var4.field_3268,
                    field_3651: var4.field_3651,
                    faceCount: var9,
                    field_3564: [var4],
                    field_3582: var20,
                    field_3593: var21,
                    field_3659: var4.field_3145 ? 1 : 0,
                    field_3660: var4.field_3649 ? 0 : 1
                };
                (var1.push as ((arg0: typeof var22) => number) & typeof var1.push)(var22);
            }
        }
        this.method_3296(var1, arg0);
        this.method_3297(var2, arg0);
    }

    // 789 obf: bootstrap.bjc._waj
    method_3295(
        arg0: {
            // 789 obf: bootstrap._vzl
            bgsound: number;
            // 789 obf: bootstrap._vyz
            field_3644: number;
            // 789 obf: bootstrap._vyu
            field_3645: number;
            // 789 obf: bootstrap._vzb
            field_3646: number;
            // 789 obf: bootstrap._net
            field_3647: unknown;
            // 789 obf: bootstrap._nev
            field_3648: unknown;
            // 789 obf: bootstrap._ney
            field_3584: unknown;
            // 789 obf: bootstrap._nfa
            field_3586: unknown;
            // 789 obf: bootstrap._nfc
            field_3587: unknown;
            // 789 obf: bootstrap._vzn
            field_3166: unknown;
            // 789 obf: bootstrap._vzo
            field_3167: unknown;
            // 789 obf: bootstrap._vzq
            field_3168: unknown;
            // 789 obf: bootstrap._vzr
            field_3169: unknown;
            // 789 obf: bootstrap._vzt
            field_3170: unknown;
            // 789 obf: bootstrap._nfl
            bgsound_random?: { length: number };
            // 789 obf: bootstrap._nfn
            bgsound_mindelay: unknown;
            // 789 obf: bootstrap._nfp
            bgsound_maxdelay: unknown;
            // 789 obf: bootstrap._vzv
            field_3172: unknown;
            // 789 obf: bootstrap._vzw
            field_3173: unknown;
            // 789 obf: bootstrap._vzy
            field_3174: unknown;
            // 789 obf: bootstrap._vzz
            field_3175: unknown;
        },
        arg1: {
            field_3583: number;
            field_3588: Float32Array;
            field_3647: unknown;
            field_3648: unknown;
            field_3584: unknown;
            field_3586: unknown;
            field_3587: unknown;
            field_3585: unknown;
            field_3589: unknown;
            field_3590: unknown;
            field_3591: unknown;
            field_3592: unknown;
        }[],
        arg2: {
            bgsound_random: unknown;
            bgsound_mindelay: unknown;
            bgsound_maxdelay: unknown;
            field_3588: Float32Array;
            field_3647: unknown;
            field_3648: unknown;
            field_3584: unknown;
            field_3586: unknown;
            field_3587: unknown;
            field_3585: unknown;
            field_3589: unknown;
            field_3590: unknown;
            field_3591: unknown;
            field_3592: unknown;
        }[]
    ): void {
        if (arg0.bgsound >= 0) {
            const var1: Float32Array = vec3.create();
            var1[0] = arg0.field_3644;
            var1[1] = arg0.field_3645;
            var1[2] = arg0.field_3646;
            const var2 = {
                field_3583: arg0.bgsound,
                field_3588: var1,
                field_3647: arg0.field_3647,
                field_3648: arg0.field_3648,
                field_3584: arg0.field_3584,
                field_3586: arg0.field_3586,
                field_3587: arg0.field_3587,
                field_3585: arg0.field_3166,
                field_3589: arg0.field_3167,
                field_3590: arg0.field_3168,
                field_3591: arg0.field_3169,
                field_3592: arg0.field_3170
            };
            arg1.push(var2);
        }
        if (arg0.bgsound_random !== undefined && arg0.bgsound_random.length > 0) {
            const var3: Float32Array = vec3.create();
            var3[0] = arg0.field_3644;
            var3[1] = arg0.field_3645;
            var3[2] = arg0.field_3646;
            const var4 = {
                bgsound_random: arg0.bgsound_random,
                bgsound_mindelay: arg0.bgsound_mindelay,
                bgsound_maxdelay: arg0.bgsound_maxdelay,
                field_3588: var3,
                field_3647: arg0.field_3647,
                field_3648: arg0.field_3648,
                field_3584: arg0.field_3584,
                field_3586: arg0.field_3586,
                field_3587: arg0.field_3587,
                field_3585: arg0.field_3166,
                field_3589: arg0.field_3172,
                field_3590: arg0.field_3173,
                field_3591: arg0.field_3174,
                field_3592: arg0.field_3175
            };
            arg2.push(var4);
        }
    }

    // 789 obf: bootstrap.bjc._wal
    method_3296(
        arg0: {
            field_3564: {
                field_3652: unknown;
                level: number;
                field_3653: number;
                field_3654: number;
                angle: number;
                field_2011: number;
                inRemoveRoofArea: unknown;
                field_3649: boolean;
                field_3563: number;
                field_3562: unknown;
                field_3655: boolean;
                hillChangeMode: number;
                contourHeights: unknown;
                field_3656: number;
                field_3645: number;
                field_3657: number;
                field_3658: number;
                field_3576: unknown;
                field_1411: number;
                field_3269: unknown;
                field_2517: unknown;
                field_2518: unknown;
                locationWidth: number;
                locationLength: number;
                field_3145: unknown;
                field_2516: number;
                field_3268: unknown;
            }[];
            field_1629: unknown;
            field_3268: unknown;
            field_3651: unknown[];
            field_3582: {
                field_3583: number;
                field_3588: Float32Array;
                field_3647: unknown;
                field_3648: unknown;
                field_3584: unknown;
                field_3586: unknown;
                field_3587: unknown;
                field_3585: unknown;
                field_3589: unknown;
                field_3590: unknown;
                field_3591: unknown;
                field_3592: unknown;
            }[];
            field_3593: {
                bgsound_random: unknown;
                bgsound_mindelay: unknown;
                bgsound_maxdelay: unknown;
                field_3588: Float32Array;
                field_3647: unknown;
                field_3648: unknown;
                field_3584: unknown;
                field_3586: unknown;
                field_3587: unknown;
                field_3585: unknown;
                field_3589: unknown;
                field_3590: unknown;
                field_3591: unknown;
                field_3592: unknown;
            }[];
        }[],
        arg1: {
            // 789 obf: bootstrap._iuo
            getPos: () => unknown;

            // 789 obf: bootstrap._iun
            setPos: (arg0: unknown) => void;

            // 789 obf: bootstrap._gfd
            method_187: (arg0: unknown) => void;

            // 789 obf: bootstrap._gfe
            method_186: (arg0: unknown) => void;

            // 789 obf: bootstrap._iuu
            method_280: (arg0: unknown) => void;

            // 789 obf: bootstrap._ivb
            method_285: (arg0: unknown) => void;

            // 789 obf: bootstrap._iuv
            method_196: (arg0: number) => void;

            // 789 obf: bootstrap._ivi
            method_289: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
        }
    ): void {
        const var1 = arg1.getPos();
        arg1.setPos((var1 as number) + 2);
        let var2 = 0;
        for (let var3 = 0; var3 < arg0.length; var3++) {
            const var4 = arg0[var3];
            const var5 = new Array<ModelRT7>(var4.field_3564.length);
            const var6 = new Array<{
                // 789 obf: bootstrap._gww
                field_3145: boolean;
                // 789 obf: bootstrap._zg
                field_2516: number;
                // 789 obf: bootstrap._duk
                field_2011: number;
                // 789 obf: bootstrap._dum
                angle: number;
                // 789 obf: bootstrap._duo
                field_3268: unknown;
                // 789 obf: bootstrap._nfy
                field_3575: boolean;
                // 789 obf: bootstrap._nfr
                field_1080: number;
                // 789 obf: bootstrap.level
                level: number;
                // 789 obf: bootstrap._nft
                field_3576: unknown;
                // 789 obf: bootstrap._fqy
                field_1411: number;
                // 789 obf: bootstrap._dur
                field_3269: unknown;
                // 789 obf: bootstrap._hpg
                field_2517: unknown;
                // 789 obf: bootstrap._hph
                field_2518: unknown;
                // 789 obf: bootstrap._gtg
                field_714: {
                    method_209: (arg0: {
                        // 789 obf: bootstrap._iuo
                        getPos: () => unknown;

                        // 789 obf: bootstrap._iun
                        setPos: (arg0: unknown) => void;

                        // 789 obf: bootstrap._gfd
                        method_187: (arg0: unknown) => void;

                        // 789 obf: bootstrap._gfe
                        method_186: (arg0: unknown) => void;

                        // 789 obf: bootstrap._iuu
                        method_280: (arg0: unknown) => void;

                        // 789 obf: bootstrap._ivb
                        method_285: (arg0: unknown) => void;

                        // 789 obf: bootstrap._iuv
                        method_196: (arg0: number) => void;

                        // 789 obf: bootstrap._ivi
                        method_289: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
                    }) => void;
                };
                // 789 obf: bootstrap._nfw
                field_3577: Float32Array;
                // 789 obf: bootstrap._wan
                field_3141: number;
                // 789 obf: bootstrap._wap
                field_3142: number;
            }>(var4.field_3564.length);
            let var7 = 0;
            for (let var8 = 0; var8 < var4.field_3564.length; var8++) {
                const var9 = var4.field_3564[var8];
                if (var9.field_3652) {
                    var5.length--;
                    var6.length--;
                    var7++;
                    continue;
                }
                const var10 = this.field_3663[(this.method_3294 as ((arg0: typeof var9) => number) & typeof this.method_3294)(var9)];
                const var11 = var9.level + 1;
                const var12 =
                    var11 |
                    (var9.field_3653 << 3) |
                    (var9.field_3654 << 9) |
                    (var9.angle << 15) |
                    (var9.field_2011 << 17) |
                    ((var9.inRemoveRoofArea ? 1 : 0) << 22) |
                    ((var9.field_3649 ? 1 : 0) << 23);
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
                    LocShape.method_1894 as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3: boolean,
                        arg4: typeof field_6092
                    ) => ReturnType<typeof LocShape.method_1894>) &
                        typeof LocShape.method_1894
                )(var9.field_2011, var9.angle, var9.field_3563, var9.field_3562 as boolean, field_6092);
                if ((field_6092 as typeof field_6092 & { field_1938: number }).field_1938 !== (var9.angle * Math.PI) / 2) {
                    var13.rotate(
                        quat4.method_567(field_6095, (field_6092 as typeof field_6092 & { field_1938: number }).field_1938, field_6093),
                        true
                    );
                } else if (var9.angle !== 0) {
                    var13.zoneAngle(var9.angle, true);
                }

                if (var9.field_3655 === false && var9.hillChangeMode !== HillChange.field_558 && var9.contourHeights !== undefined) {
                    (this.method_3298 as ((arg0: typeof var9, arg1: typeof var13, arg2: number) => void) & typeof this.method_3298)(
                        var9,
                        var13,
                        0
                    );
                }
                field_6094[0] = var9.field_3656 + (field_6092 as typeof field_6092 & { field_1939: number }).field_1939;
                field_6094[1] = var9.field_3645 + var9.field_3657;
                field_6094[2] = var9.field_3658 + (field_6092 as typeof field_6092 & { field_1940: number }).field_1940;
                var13.translate(field_6094);
                var5[var8 - var7] = var13;
                (var6[var8 - var7] as
                    | {
                          // 789 obf: bootstrap._gww
                          field_3145: boolean;
                          // 789 obf: bootstrap._zg
                          field_2516: number;
                          // 789 obf: bootstrap._duk
                          field_2011: number;
                          // 789 obf: bootstrap._dum
                          angle: number;
                          // 789 obf: bootstrap._duo
                          field_3268: unknown;
                          // 789 obf: bootstrap._nfy
                          field_3575: boolean;
                          // 789 obf: bootstrap._nfr
                          field_1080: number;
                          // 789 obf: bootstrap.level
                          level: number;
                          // 789 obf: bootstrap._nft
                          field_3576: unknown;
                          // 789 obf: bootstrap._fqy
                          field_1411: number;
                          // 789 obf: bootstrap._dur
                          field_3269: unknown;
                          // 789 obf: bootstrap._hpg
                          field_2517: unknown;
                          // 789 obf: bootstrap._hph
                          field_2518: unknown;
                          // 789 obf: bootstrap._gtg
                          field_714: {
                              method_209: (arg0: {
                                  // 789 obf: bootstrap._iuo
                                  getPos: () => unknown;

                                  // 789 obf: bootstrap._iun
                                  setPos: (arg0: unknown) => void;

                                  // 789 obf: bootstrap._gfd
                                  method_187: (arg0: unknown) => void;

                                  // 789 obf: bootstrap._gfe
                                  method_186: (arg0: unknown) => void;

                                  // 789 obf: bootstrap._iuu
                                  method_280: (arg0: unknown) => void;

                                  // 789 obf: bootstrap._ivb
                                  method_285: (arg0: unknown) => void;

                                  // 789 obf: bootstrap._iuv
                                  method_196: (arg0: number) => void;

                                  // 789 obf: bootstrap._ivi
                                  method_289: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
                              }) => void;
                          };
                          // 789 obf: bootstrap._nfw
                          field_3577: Float32Array;
                          // 789 obf: bootstrap._wan
                          field_3141: number;
                          // 789 obf: bootstrap._wap
                          field_3142: number;
                      }
                    | {
                          field_1080: number;
                          level: number;
                          field_3576: unknown;
                          field_1411: number;
                          field_3269: unknown;
                          field_2517: unknown;
                          field_2518: unknown;
                          field_714: {
                              method_209: (arg0: {
                                  // 789 obf: bootstrap._iuo
                                  getPos: () => unknown;

                                  // 789 obf: bootstrap._iun
                                  setPos: (arg0: unknown) => void;

                                  // 789 obf: bootstrap._gfd
                                  method_187: (arg0: unknown) => void;

                                  // 789 obf: bootstrap._gfe
                                  method_186: (arg0: unknown) => void;

                                  // 789 obf: bootstrap._iuu
                                  method_280: (arg0: unknown) => void;

                                  // 789 obf: bootstrap._ivb
                                  method_285: (arg0: unknown) => void;

                                  // 789 obf: bootstrap._iuv
                                  method_196: (arg0: number) => void;

                                  // 789 obf: bootstrap._ivi
                                  method_289: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
                              }) => void;
                          };
                          field_3577: Float32Array<ArrayBufferLike>;
                          field_3141: number;
                          field_3142: number;
                      }) = {
                    field_1080: var12,
                    level: var9.level,
                    field_3576: var9.field_3576,
                    field_1411: var9.field_1411,
                    field_3269: var9.field_3269,
                    field_2517: var9.field_2517,
                    field_2518: var9.field_2518,
                    field_714: (
                        var13.method_1005() as {
                            serialize: () => {
                                method_209: (arg0: {
                                    // 789 obf: bootstrap._iuo
                                    getPos: () => unknown;

                                    // 789 obf: bootstrap._iun
                                    setPos: (arg0: unknown) => void;

                                    // 789 obf: bootstrap._gfd
                                    method_187: (arg0: unknown) => void;

                                    // 789 obf: bootstrap._gfe
                                    method_186: (arg0: unknown) => void;

                                    // 789 obf: bootstrap._iuu
                                    method_280: (arg0: unknown) => void;

                                    // 789 obf: bootstrap._ivb
                                    method_285: (arg0: unknown) => void;

                                    // 789 obf: bootstrap._iuv
                                    method_196: (arg0: number) => void;

                                    // 789 obf: bootstrap._ivi
                                    method_289: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
                                }) => void;
                            };
                        }
                    ).serialize(),
                    field_3577: (vec3.create as ((arg0: typeof field_6094) => Float32Array<ArrayBufferLike>) & typeof vec3.create)(
                        field_6094
                    ),
                    field_3141: var9.locationWidth / MapConstants.field_101,
                    field_3142: var9.locationLength / MapConstants.field_101
                };
                if (var9.field_3145) {
                    var6[var8 - var7].field_3145 = true;
                    var6[var8 - var7].field_2516 = var9.field_2516;
                    var6[var8 - var7].field_2011 = var9.field_2011;
                    var6[var8 - var7].angle = var9.angle;
                    var6[var8 - var7].field_3268 = var9.field_3268;
                }
                if (!var9.field_3649) {
                    var6[var8 - var7].field_3575 = true;
                }
            }
            if (var5.length === 0) {
                continue;
            }
            const var14 = new ModelRT7(undefined, undefined, undefined, undefined, undefined, var5);
            arg1.method_187(var14.method_1021() ? 1 : 0);
            arg1.method_187(var14.method_1020() ? 1 : 0);
            arg1.method_187(var4.field_1629 ? 1 : 0);
            arg1.method_187(var4.field_3268 ? 1 : 0);
            if (var4.field_3651 !== undefined) {
                arg1.method_186(var4.field_3651.length);
                for (let var15 = 0; var15 < var4.field_3651.length; var15++) {
                    arg1.method_186(var4.field_3651[var15]);
                }
            } else {
                arg1.method_186(0);
            }
            arg1.method_186(var4.field_3582.length);
            for (let var16 = 0; var16 < var4.field_3582.length; var16++) {
                const var17:
                    | {
                          // 789 obf: bootstrap._neq
                          field_3583: unknown;
                          // 789 obf: bootstrap._ner
                          field_3588: unknown[];
                          // 789 obf: bootstrap._net
                          field_3647: unknown;
                          // 789 obf: bootstrap._nev
                          field_3648: unknown;
                          // 789 obf: bootstrap._ney
                          field_3584: unknown;
                          // 789 obf: bootstrap._nfa
                          field_3586: unknown;
                          // 789 obf: bootstrap._nfc
                          field_3587: unknown;
                          // 789 obf: bootstrap._nfd
                          field_3585: unknown;
                          // 789 obf: bootstrap._nff
                          field_3589: unknown;
                          // 789 obf: bootstrap._nfh
                          field_3590: unknown;
                          // 789 obf: bootstrap._nfi
                          field_3591: unknown;
                          // 789 obf: bootstrap._nfj
                          field_3592: unknown;
                          // 789 obf: bootstrap._nfl
                          bgsound_random: unknown[];
                          // 789 obf: bootstrap._nfn
                          bgsound_mindelay: unknown;
                          // 789 obf: bootstrap._nfp
                          bgsound_maxdelay: unknown;
                      }
                    | {
                          field_3583: number;
                          field_3588: Float32Array;
                          field_3647: unknown;
                          field_3648: unknown;
                          field_3584: unknown;
                          field_3586: unknown;
                          field_3587: unknown;
                          field_3585: unknown;
                          field_3589: unknown;
                          field_3590: unknown;
                          field_3591: unknown;
                          field_3592: unknown;
                      }
                    | {
                          bgsound_random: unknown;
                          bgsound_mindelay: unknown;
                          bgsound_maxdelay: unknown;
                          field_3588: Float32Array;
                          field_3647: unknown;
                          field_3648: unknown;
                          field_3584: unknown;
                          field_3586: unknown;
                          field_3587: unknown;
                          field_3585: unknown;
                          field_3589: unknown;
                          field_3590: unknown;
                          field_3591: unknown;
                          field_3592: unknown;
                      } = var4.field_3582[var16];
                arg1.method_186(var17.field_3583);
                arg1.method_280(var17.field_3588[0]);
                arg1.method_280(var17.field_3588[1]);
                arg1.method_280(var17.field_3588[2]);
                arg1.method_186(var17.field_3647);
                arg1.method_186(var17.field_3648);
                arg1.method_186(var17.field_3584);
                arg1.method_186(var17.field_3586);
                arg1.method_186(var17.field_3587);
                arg1.method_187(var17.field_3585);
                arg1.method_187(var17.field_3589);
                arg1.method_186(var17.field_3590);
                arg1.method_186(var17.field_3591);
                arg1.method_285(var17.field_3592);
            }
            arg1.method_186(var4.field_3593.length);
            for (let var18 = 0; var18 < var4.field_3593.length; var18++) {
                const var19:
                    | {
                          // 789 obf: bootstrap._neq
                          field_3583: unknown;
                          // 789 obf: bootstrap._ner
                          field_3588: unknown[];
                          // 789 obf: bootstrap._net
                          field_3647: unknown;
                          // 789 obf: bootstrap._nev
                          field_3648: unknown;
                          // 789 obf: bootstrap._ney
                          field_3584: unknown;
                          // 789 obf: bootstrap._nfa
                          field_3586: unknown;
                          // 789 obf: bootstrap._nfc
                          field_3587: unknown;
                          // 789 obf: bootstrap._nfd
                          field_3585: unknown;
                          // 789 obf: bootstrap._nff
                          field_3589: unknown;
                          // 789 obf: bootstrap._nfh
                          field_3590: unknown;
                          // 789 obf: bootstrap._nfi
                          field_3591: unknown;
                          // 789 obf: bootstrap._nfj
                          field_3592: unknown;
                          // 789 obf: bootstrap._nfl
                          bgsound_random: unknown[];
                          // 789 obf: bootstrap._nfn
                          bgsound_mindelay: unknown;
                          // 789 obf: bootstrap._nfp
                          bgsound_maxdelay: unknown;
                      }
                    | {
                          field_3583: number;
                          field_3588: Float32Array;
                          field_3647: unknown;
                          field_3648: unknown;
                          field_3584: unknown;
                          field_3586: unknown;
                          field_3587: unknown;
                          field_3585: unknown;
                          field_3589: unknown;
                          field_3590: unknown;
                          field_3591: unknown;
                          field_3592: unknown;
                      }
                    | {
                          bgsound_random: unknown;
                          bgsound_mindelay: unknown;
                          bgsound_maxdelay: unknown;
                          field_3588: Float32Array;
                          field_3647: unknown;
                          field_3648: unknown;
                          field_3584: unknown;
                          field_3586: unknown;
                          field_3587: unknown;
                          field_3585: unknown;
                          field_3589: unknown;
                          field_3590: unknown;
                          field_3591: unknown;
                          field_3592: unknown;
                      } = var4.field_3593[var18];
                arg1.method_187((var19.bgsound_random as { length: unknown }).length);
                for (let var20 = 0; var20 < (var19.bgsound_random as { length: number }).length; var20++) {
                    arg1.method_186((var19.bgsound_random as unknown[])[var20]);
                }
                arg1.method_280(var19.bgsound_mindelay);
                arg1.method_280(var19.bgsound_maxdelay);
                arg1.method_280(var19.field_3588[0]);
                arg1.method_280(var19.field_3588[1]);
                arg1.method_280(var19.field_3588[2]);
                arg1.method_186(var19.field_3647);
                arg1.method_186(var19.field_3648);
                arg1.method_186(var19.field_3584);
                arg1.method_186(var19.field_3586);
                arg1.method_186(var19.field_3587);
                arg1.method_187(var19.field_3585);
                arg1.method_187(var19.field_3589);
                arg1.method_186(var19.field_3590);
                arg1.method_186(var19.field_3591);
                arg1.method_285(var19.field_3592);
            }
            arg1.method_186(var6.length);
            for (let var21 = 0; var21 < var6.length; var21++) {
                const var22 = var6[var21];
                arg1.method_196(var22.field_1080);
                arg1.method_187(var22.level);
                arg1.method_187(var22.field_3576);
                arg1.method_187(var22.field_1411 === undefined ? -1 : var22.field_1411);
                arg1.method_186(var22.field_3269);
                arg1.method_186(var22.field_2517);
                arg1.method_186(var22.field_2518);
                var22.field_714.method_209(arg1);
                arg1.method_186(var22.field_3577[0]);
                arg1.method_186(var22.field_3577[1]);
                arg1.method_186(var22.field_3577[2]);
                arg1.method_187(var22.field_3141);
                arg1.method_187(var22.field_3142);
                if (var22.field_3145) {
                    arg1.method_187(1);
                    arg1.method_196(var22.field_2516);
                    arg1.method_187(var22.field_2011);
                    arg1.method_187(var22.angle);
                    arg1.method_187(var22.field_3268 ? 1 : 0);
                } else {
                    arg1.method_187(0);
                }
                if (var22.field_3575) {
                    arg1.method_187(1);
                } else {
                    arg1.method_187(0);
                }
            }
            var14.method_209(arg1);
            var2++;
            for (let var23 = 0; var23 < var5.length; var23++) {
                var5[var23].method_135();
            }
            var14.method_135();
        }
        const var24 = arg1.getPos();
        arg1.setPos(var1);
        arg1.method_186(var2);
        arg1.setPos(var24);
    }

    // 789 obf: bootstrap.bjc._war
    method_3297(
        arg0: {
            field_3655: boolean;
            hillChangeMode: number;
            contourHeights: unknown;
            angle: number;
            level: number;
            field_1411: number;
            field_2516: number;
            field_3268: unknown;
            field_2011: number;
            field_3115: unknown;
            field_3563: unknown;
            field_3562: unknown;
            field_2517: unknown;
            field_2518: unknown;
            field_3661: unknown;
            field_3651: unknown[];
        }[],
        arg1: {
            method_186: (arg0: unknown) => void;
            method_187: (arg0: unknown) => void;
            method_196: (arg0: number) => void;

            // 789 obf: bootstrap._ivb
            method_285: (arg0: number) => void;

            // 789 obf: bootstrap._ivi
            method_289: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
        }
    ): void {
        arg1.method_186(arg0.length);
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0[var1];
            let var3 = this.field_3663[this.method_3294(var2)];
            var3 = new (
                ModelRT7 as (new (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined, arg4: typeof var3) => ModelRT7) &
                    typeof ModelRT7
            )(undefined, undefined, undefined, undefined, var3);
            if (var2.field_3655 === false && var2.hillChangeMode !== HillChange.field_558 && var2.contourHeights !== undefined) {
                (this.method_3298 as ((arg0: typeof var2, arg1: typeof var3, arg2: number) => void) & typeof this.method_3298)(
                    var2,
                    var3,
                    var2.angle
                );
            }
            arg1.method_187(var2.level);
            arg1.method_187(var2.field_1411 === undefined ? -1 : var2.field_1411);
            arg1.method_196(var2.field_2516);
            arg1.method_187(var2.field_3268 ? 1 : 0);
            arg1.method_187(var2.field_2011);
            arg1.method_187(var2.angle);
            arg1.method_187(var2.field_3115 ? 1 : 0);
            arg1.method_186(var2.field_3563);
            arg1.method_187(var2.field_3562 ? 1 : 0);
            arg1.method_186(var2.field_2517);
            arg1.method_186(var2.field_2518);
            arg1.method_187(var2.field_3661);
            if (var2.field_3651 !== undefined) {
                arg1.method_187(var2.field_3651.length);
                for (let var4 = 0; var4 < var2.field_3651.length; var4++) {
                    arg1.method_186(var2.field_3651[var4]);
                }
            } else {
                arg1.method_187(0);
            }
            var3.method_209(arg1);
            var3.method_135();
        }
    }

    // 789 obf: bootstrap.bjc._was
    method_3298(
        arg0: {
            // 789 obf: bootstrap._hoa
            locationWidth: number;
            // 789 obf: bootstrap._hoc
            locationLength: number;
            // 789 obf: bootstrap._hny
            contourHeights: { floorHeights: number[][]; ceilingHeights: number[][] };
            // 789 obf: bootstrap._vyu
            field_3645: number;
            // 789 obf: bootstrap._hoe
            hillChangeMode: number;
            // 789 obf: bootstrap._hof
            hillChangeValue: number;
        },
        arg1: ModelRT7,
        arg2: number
    ): void {
        const method_7771 = (arg0_2: number, arg1: number) => {
            const var1 = arg0.locationWidth;
            const var2 = arg0.locationLength;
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
                return arg0.contourHeights.floorHeights[var6][var7] - arg0.field_3645;
            }

            if (var8 === 0) {
                const var10 = arg0.contourHeights.floorHeights[var6][var7];
                const var11 = arg0.contourHeights.floorHeights[var6][var7 + 1];
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_3645;
            } else if (var9 === 0) {
                return (
                    (arg0.contourHeights.floorHeights[var6][var7] * (var5 - var8) +
                        arg0.contourHeights.floorHeights[var6 + 1][var7] * var8) /
                        var5 -
                    arg0.field_3645
                );
            } else {
                const var10 =
                    (arg0.contourHeights.floorHeights[var6][var7] * (var5 - var8) +
                        arg0.contourHeights.floorHeights[var6 + 1][var7] * var8) /
                    var5;
                const var11 =
                    (arg0.contourHeights.floorHeights[var6][var7 + 1] * (var5 - var8) +
                        arg0.contourHeights.floorHeights[var6 + 1][var7 + 1] * var8) /
                    var5;
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_3645;
            }
        };

        const method_7772 = (arg0_2: number, arg1: number) => {
            if (arg0.contourHeights.ceilingHeights === undefined) {
                return undefined;
            }
            const var1 = arg0.locationWidth;
            const var2 = arg0.locationLength;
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
                return arg0.contourHeights.ceilingHeights[var6][var7] - arg0.field_3645;
            }

            if (var8 === 0) {
                const var10 = arg0.contourHeights.ceilingHeights[var6][var7];
                const var11 = arg0.contourHeights.ceilingHeights[var6][var7 + 1];
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_3645;
            } else if (var9 === 0) {
                return (
                    (arg0.contourHeights.ceilingHeights[var6][var7] * (var5 - var8) +
                        arg0.contourHeights.ceilingHeights[var6 + 1][var7] * var8) /
                        var5 -
                    arg0.field_3645
                );
            } else {
                const var10 =
                    (arg0.contourHeights.ceilingHeights[var6][var7] * (var5 - var8) +
                        arg0.contourHeights.ceilingHeights[var6 + 1][var7] * var8) /
                    var5;
                const var11 =
                    (arg0.contourHeights.ceilingHeights[var6][var7 + 1] * (var5 - var8) +
                        arg0.contourHeights.ceilingHeights[var6 + 1][var7 + 1] * var8) /
                    var5;
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_3645;
            }
        };
        if (arg0.hillChangeMode === HillChange.field_561) {
            const var3 = (arg0.hillChangeValue & 255) * 4;
            const var4 = ((arg0.hillChangeValue >> 8) & 255) * 4;
            const var5 = ((arg0.hillChangeValue >> 16) & 255) << 2;
            const var6 = ((arg0.hillChangeValue >> 24) & 255) << 2;
            const var7 = arg1.method_1019(var3, var4, var5, var6, method_7771);
            if (var7 !== undefined) {
                arg1.transform(var7);
            }
        } else {
            arg1.method_885(arg0.hillChangeMode, arg0.hillChangeValue, method_7771, method_7772 as (arg0: number, arg1: number) => number);
        }
    }

    // 789 obf: bootstrap.bjc.tidyup
    tidyup(): void {
        for (const var1 in this.field_3663) {
            const var2 = this.field_3663[var1];
            if (var2 !== undefined) {
                var2.method_135();
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
