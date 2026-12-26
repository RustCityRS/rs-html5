import type { Packet } from '../../../../../bytepacking/Packet';
import { MapConstants } from '../../../../../constants/MapConstants';
import { quat4 } from '../../../../../glMatrix/quat4';
import { vec3 } from '../../../../../glMatrix/vec3';
import { PointLightConstants } from '../../../../../graphics/runetek7/lighting/PointLightConstants';
import { HillChange } from '../../../../../graphics/runetek7/model/HillChange';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { LocShape } from '../../../config/loctype/LocShape';
import { LODLevel } from '../../../lod/LODLevel';

// 783 obf: bootstrap.rt.d
const field_5474 = {};
// 783 obf: bootstrap.rt.c
const field_5475 = quat4.create();
// 783 obf: bootstrap.rt.b
const field_5476 = vec3.create();
// 783 obf: bootstrap.rt.a
const field_5477 = new Float32Array([0, 1, 0]);

// 783 obf: bootstrap.rt
export class BuildCombinedLocationWorker {
    // 783 obf: bootstrap.rt._vla
    field_2623!: {
        field_2609: boolean;
        field_2610: unknown;
        field_2342: unknown;
        field_2309: unknown;
        field_2611: unknown[];
        level: number;
        field_2345: unknown;
        field_1663: number;
        field_1856: unknown;
        bgsound: number;
        field_2595: number;
        field_2596: number;
        field_2597: number;
        field_2598: unknown;
        field_2599: unknown;
        field_2357: unknown;
        field_2359: unknown;
        field_2360: unknown;
        field_2600: unknown;
        field_2601: unknown;
        field_2602: unknown;
        field_2603: unknown;
        field_2604: unknown;
        bgsound_random: { length: number };
        bgsound_mindelay: unknown;
        bgsound_maxdelay: unknown;
        field_2605: unknown;
        field_2606: unknown;
        field_2607: unknown;
        field_2608: unknown;
    }[];
    // 783 obf: bootstrap.rt._vmr
    field_2624!: ModelRT7[];
    // 783 obf: bootstrap.rt._fpt
    field_1665: number;
    // 783 obf: bootstrap.rt.name
    name!: string;

    // 783 obf: bootstrap.rt.<init>
    constructor(arg0: Packet) {
        this.field_1665 = LODLevel.field_1522;
        this.method_2155(arg0);
    }

    // 783 obf: bootstrap.rt._mub
    method_2155(arg0: Packet): void {
        this.field_1665 = arg0.g1();
        const var1 = arg0.method_171();
        this.field_2623 = new Array<{
            // 783 obf: bootstrap._vmu
            field_2609: boolean;
            // 783 obf: bootstrap._vls
            field_2610: unknown;
            // 783 obf: bootstrap._gzy
            field_2342: unknown;
            // 783 obf: bootstrap._dtd
            field_2309: unknown;
            // 783 obf: bootstrap._vma
            field_2611: unknown[];
            // 783 obf: bootstrap.level
            level: number;
            // 783 obf: bootstrap._mxv
            field_2345: unknown;
            // 783 obf: bootstrap._fol
            field_1663: number;
            // 783 obf: bootstrap._guu
            field_1856: unknown;
            // 783 obf: bootstrap._vmc
            bgsound: number;
            // 783 obf: bootstrap._vlo
            field_2595: number;
            // 783 obf: bootstrap._vli
            field_2596: number;
            // 783 obf: bootstrap._vlq
            field_2597: number;
            // 783 obf: bootstrap._mwz
            field_2598: unknown;
            // 783 obf: bootstrap._mxb
            field_2599: unknown;
            // 783 obf: bootstrap._mxc
            field_2357: unknown;
            // 783 obf: bootstrap._mxe
            field_2359: unknown;
            // 783 obf: bootstrap._mxg
            field_2360: unknown;
            // 783 obf: bootstrap._vmd
            field_2600: unknown;
            // 783 obf: bootstrap._vme
            field_2601: unknown;
            // 783 obf: bootstrap._vmg
            field_2602: unknown;
            // 783 obf: bootstrap._vmi
            field_2603: unknown;
            // 783 obf: bootstrap._vmk
            field_2604: unknown;
            // 783 obf: bootstrap._mxp
            bgsound_random: { length: number };
            // 783 obf: bootstrap._mxq
            bgsound_mindelay: unknown;
            // 783 obf: bootstrap._mxs
            bgsound_maxdelay: unknown;
            // 783 obf: bootstrap._vmm
            field_2605: unknown;
            // 783 obf: bootstrap._vmn
            field_2606: unknown;
            // 783 obf: bootstrap._vmp
            field_2607: unknown;
            // 783 obf: bootstrap._vmq
            field_2608: unknown;
        }>(var1);
        for (let var2 = 0; var2 < var1; var2++) {
            const var3 = (this.field_2623[var2] = {} as {
                field_2609: boolean;
                field_2610: boolean;
                field_2342: boolean;
                field_2309: boolean;
                field_2611: unknown[];
                level: number;
                field_2345: number;
                field_1663: number;
                field_1856: boolean;
                bgsound: number;
                field_2595: number;
                field_2596: number;
                field_2597: number;
                field_2598: unknown;
                field_2599: unknown;
                field_2357: unknown;
                field_2359: unknown;
                field_2360: unknown;
                field_2600: number;
                field_2601: number;
                field_2602: unknown;
                field_2603: unknown;
                field_2604: unknown;
                bgsound_random: { length: number };
                bgsound_mindelay: number;
                bgsound_maxdelay: number;
                field_2605: number;
                field_2606: unknown;
                field_2607: unknown;
                field_2608: unknown;
            });
            (var3 as typeof var3 & { field_2349: number }).field_2349 = arg0.g4();
            var3.level = arg0.g1();
            var3.field_2345 = arg0.g1();
            (var3 as typeof var3 & { field_2614: number }).field_2614 = arg0.g1();
            (var3 as typeof var3 & { field_2615: number }).field_2615 = arg0.g1();
            (var3 as typeof var3 & { field_2616: number }).field_2616 = arg0.method_188();
            var3.field_2596 = arg0.method_188();
            (var3 as typeof var3 & { field_2617: number }).field_2617 = arg0.method_188();
            (var3 as typeof var3 & { field_2618: number }).field_2618 = arg0.method_188();
            (var3 as typeof var3 & { field_2347: number }).field_2347 = arg0.method_171();
            (var3 as typeof var3 & { field_2348: number }).field_2348 = arg0.method_171();
            var3.field_2595 = arg0.g3();
            var3.field_2597 = arg0.g3();
            (var3 as typeof var3 & { locationWidth: number }).locationWidth = arg0.method_171();
            (var3 as typeof var3 & { locationLength: number }).locationLength = arg0.method_171();
            (var3 as typeof var3 & { field_2310: number }).field_2310 = arg0.method_171();
            (var3 as typeof var3 & { field_2308: number }).field_2308 = arg0.g1();
            (var3 as typeof var3 & { angle: number }).angle = arg0.g1();
            (var3 as typeof var3 & { field_2625: boolean }).field_2625 = arg0.g1() === 1;
            var3.field_2309 = !(var3 as typeof var3 & { field_2625: unknown }).field_2625;
            var3.field_1663 = arg0.method_189();
            if (var3.field_1663 === -1) {
                (var3.field_1663 as number | undefined) = undefined;
            }
            var3.field_1856 = arg0.g1() === 1;
            var3.field_2610 = arg0.g1() === 1;
            var3.field_2342 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_2564: boolean }).field_2564 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_2613: boolean }).field_2613 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_2580: number }).field_2580 = arg0.g1();
            (var3 as typeof var3 & { hillChangeMode: number }).hillChangeMode = arg0.g1();
            (var3 as typeof var3 & { hillChangeValue: number }).hillChangeValue = arg0.method_188();
            (var3 as typeof var3 & { field_2565: boolean }).field_2565 = arg0.g1() === 1;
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
                            arg0.method_188();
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
                        ] = arg0.method_188();
                    }
                }
            }
            (var3 as typeof var3 & { field_2569: number }).field_2569 = arg0.method_171();
            (var3 as typeof var3 & { field_2570: boolean }).field_2570 = arg0.g1() === 1;
            const var10 = arg0.g1();
            if (var10 > 0) {
                var3.field_2611 = new Array<unknown>(var10);
                for (let var11 = 0; var11 < var10; var11++) {
                    var3.field_2611[var11] = arg0.method_171();
                }
            }
            var3.field_2598 = arg0.method_171();
            var3.field_2599 = arg0.method_171();
            var3.bgsound = arg0.method_171();
            var3.field_2600 = arg0.g1();
            var3.field_2357 = arg0.method_171();
            var3.field_2359 = arg0.method_171();
            var3.field_2360 = arg0.method_171();
            var3.field_2601 = arg0.g1();
            var3.field_2602 = arg0.method_171();
            var3.field_2603 = arg0.method_171();
            var3.field_2604 = arg0.method_481();
            const var12 = arg0.g1();
            if (var12 > 0) {
                var3.bgsound_random = new Int32Array(var12);
                for (let var13 = 0; var13 < var12; var13++) {
                    (var3 as typeof var3 & { bgsound_random: unknown[] }).bgsound_random[var13] = arg0.method_171();
                }
                var3.bgsound_mindelay = arg0.g3();
                var3.bgsound_maxdelay = arg0.g3();
                (var3 as typeof var3 & { field_2626: number }).field_2626 = arg0.g1();
                var3.field_2605 = arg0.g1();
                var3.field_2606 = arg0.method_171();
                var3.field_2607 = arg0.method_171();
                var3.field_2608 = arg0.method_481();
            }
        }
        const var14 = arg0.method_171();
        this.field_2624 = new Array<ModelRT7>(var14);
        for (let var15 = 0; var15 < var14; var15++) {
            const var16 = arg0.g4();
            this.field_2624[var16] = new ModelRT7(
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

    // 783 obf: bootstrap.rt._hqv
    method_2156(arg0?: unknown, arg1?: unknown, arg2?: unknown): void {}

    // 783 obf: bootstrap.rt._hqy
    method_2157(arg0?: unknown, arg1?: unknown): void {}

    // 783 obf: bootstrap.rt._pf
    method_46(arg0?: unknown, arg1?: unknown): boolean {
        return true;
    }

    // 783 obf: bootstrap.rt._vms
    method_2158(arg0: {
        // 783 obf: bootstrap._dtb
        field_2308: number;
        // 783 obf: bootstrap._fon
        field_2564: unknown;
        // 783 obf: bootstrap._zk
        field_2349: number;
    }): number {
        return arg0.field_2308 | ((arg0.field_2564 ? 1 : 0) << 8) | (arg0.field_2349 << 9);
    }

    // 783 obf: bootstrap.rt._dpi
    method_2148(arg0: {
        // 783 obf: bootstrap._isc
        getPos: () => unknown;

        // 783 obf: bootstrap._isb
        setPos: (arg0: unknown) => void;

        // 783 obf: bootstrap._gby
        method_454: (arg0: unknown) => void;

        // 783 obf: bootstrap._gbz
        method_456: (arg0: unknown) => void;

        // 783 obf: bootstrap._isi
        method_457: (arg0: unknown) => void;

        // 783 obf: bootstrap._isq
        method_463: (arg0: unknown) => void;

        // 783 obf: bootstrap._isk
        method_458: (arg0: number) => void;

        // 783 obf: bootstrap._isw
        method_467: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        const var1 = new Array<{
            // 783 obf: bootstrap.level
            level: number;
            // 783 obf: bootstrap._mxv
            field_2345: unknown;
            // 783 obf: bootstrap._fol
            field_1663: number;
            // 783 obf: bootstrap._pkb
            primaryTextureAtlasID: number;
            // 783 obf: bootstrap._pkd
            secondaryTextureAtlasID: number;
            // 783 obf: bootstrap._jir
            field_2341: unknown;
            // 783 obf: bootstrap._jit
            field_2340: unknown;
            // 783 obf: bootstrap._gzy
            field_2342: unknown;
            // 783 obf: bootstrap._dtd
            field_2309: unknown;
            // 783 obf: bootstrap._vma
            field_2611: unknown[];
            // 783 obf: bootstrap._bnk
            faceCount: number;
            // 783 obf: bootstrap._iiu
            field_2612: {
                field_2613: unknown;
                level: number;
                field_2614: number;
                field_2615: number;
                angle: number;
                field_2308: number;
                inRemoveRoofArea: unknown;
                field_2609: boolean;
                field_2569: number;
                field_2570: unknown;
                field_2565: boolean;
                hillChangeMode: number;
                contourHeights: unknown;
                field_2616: number;
                field_2596: number;
                field_2617: number;
                field_2618: number;
                field_2345: unknown;
                field_1663: number;
                field_2310: unknown;
                field_2347: unknown;
                field_2348: unknown;
                locationWidth: number;
                locationLength: number;
                field_1856: unknown;
                field_2349: number;
                field_2309: unknown;
            }[];
            // 783 obf: bootstrap._jiv
            field_2355: {
                field_2356: number;
                field_2361: Float32Array;
                field_2598: unknown;
                field_2599: unknown;
                field_2357: unknown;
                field_2359: unknown;
                field_2360: unknown;
                field_2358: unknown;
                field_2362: unknown;
                field_2363: unknown;
                field_2364: unknown;
                field_2365: unknown;
            }[];
            // 783 obf: bootstrap._jiw
            field_2366: {
                bgsound_random: unknown;
                bgsound_mindelay: unknown;
                bgsound_maxdelay: unknown;
                field_2361: Float32Array;
                field_2598: unknown;
                field_2599: unknown;
                field_2357: unknown;
                field_2359: unknown;
                field_2360: unknown;
                field_2358: unknown;
                field_2362: unknown;
                field_2363: unknown;
                field_2364: unknown;
                field_2365: unknown;
            }[];
            // 783 obf: bootstrap._vmx
            field_2619: number;
            // 783 obf: bootstrap._vmz
            field_2620: number;
        }>(0);
        const var2 = new Array<{
            // 783 obf: bootstrap._fpj
            field_2565: boolean;
            // 783 obf: bootstrap._hlp
            hillChangeMode: number;
            // 783 obf: bootstrap._hlj
            contourHeights: unknown;
            // 783 obf: bootstrap._dtc
            angle: number;
            // 783 obf: bootstrap.level
            level: number;
            // 783 obf: bootstrap._fol
            field_1663: number;
            // 783 obf: bootstrap._zk
            field_2349: number;
            // 783 obf: bootstrap._dtd
            field_2309: unknown;
            // 783 obf: bootstrap._dtb
            field_2308: number;
            // 783 obf: bootstrap._fon
            field_2564: unknown;
            // 783 obf: bootstrap._fnc
            field_2569: unknown;
            // 783 obf: bootstrap._fnd
            field_2570: unknown;
            // 783 obf: bootstrap._hmn
            field_2347: unknown;
            // 783 obf: bootstrap._hmo
            field_2348: unknown;
            // 783 obf: bootstrap._fnt
            field_2580: unknown;
            // 783 obf: bootstrap._vma
            field_2611: unknown[];
        }>(0);
        for (let var3 = 0; var3 < this.field_2623.length; var3++) {
            const var4 = this.field_2623[var3];
            const var5 = (this.method_2158 as ((arg0: typeof var4) => number) & typeof this.method_2158)(var4);
            const var6 = this.field_2624[var5];
            if (var6 === undefined) {
                throw new Error('1777 ');
            }
            const var7 = var6.method_1286()!.method_1065();
            const var8 = var6.method_1286()!.method_1066();
            let var9 = 0;
            let var10 = false;
            const var11 = var6.method_1288();
            for (let var12 = 0; var12 < var11!.length; var12++) {
                if ((var11![var12] as NonNullable<typeof var11>[number] & { field_1247: unknown }).field_1247) {
                    var10 = true;
                }
                var9 += var11![var12].faceCount;
            }
            var4.field_2609 = true;
            if (var4.field_2610) {
                (var2.push as ((arg0: typeof var4) => number) & typeof var2.push)(var4);
                var4.field_2609 = false;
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
                if (var4.field_2342 !== var15.field_2342) {
                    continue;
                }
                if (var4.field_2309 !== var15.field_2309) {
                    continue;
                }
                if (var4.field_2611 !== undefined) {
                    const var16 = new Array<unknown>(0);
                    _vmv: for (let var17 = 0; var17 < var4.field_2611.length; var17++) {
                        if (var15.field_2611 !== undefined) {
                            for (let var18 = 0; var18 < var15.field_2611.length; var18++) {
                                if (var15.field_2611[var18] === var4.field_2611[var17]) {
                                    continue _vmv;
                                }
                            }
                        }
                        var16.push(var4.field_2611[var17]);
                    }
                    if (var16.length > 0) {
                        if (var15.field_2611 !== undefined && var16.length > PointLightConstants.field_848 - var15.field_2611.length) {
                            continue;
                        }
                        for (let var19 = 0; var19 < var16.length; var19++) {
                            if (var15.field_2611 === undefined) {
                                var15.field_2611 = new Array<unknown>(1);
                                var15.field_2611[0] = var16[var19];
                            } else {
                                var15.field_2611.push(var16[var19]);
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
                (var15.field_2612.push as ((arg0: typeof var4) => number) & typeof var15.field_2612.push)(var4);
                this.method_2159(var4, var15.field_2355, var15.field_2366);
                var13 = true;
                break;
            }
            if (!var13) {
                const var20 = new Array<{
                    field_2356: number;
                    field_2361: Float32Array;
                    field_2598: unknown;
                    field_2599: unknown;
                    field_2357: unknown;
                    field_2359: unknown;
                    field_2360: unknown;
                    field_2358: unknown;
                    field_2362: unknown;
                    field_2363: unknown;
                    field_2364: unknown;
                    field_2365: unknown;
                }>(0);
                const var21 = new Array<{
                    // 783 obf: bootstrap._mxp
                    bgsound_random: unknown;
                    // 783 obf: bootstrap._mxq
                    bgsound_mindelay: unknown;
                    // 783 obf: bootstrap._mxs
                    bgsound_maxdelay: unknown;
                    // 783 obf: bootstrap._mwy
                    field_2361: Float32Array;
                    // 783 obf: bootstrap._mwz
                    field_2598: unknown;
                    // 783 obf: bootstrap._mxb
                    field_2599: unknown;
                    // 783 obf: bootstrap._mxc
                    field_2357: unknown;
                    // 783 obf: bootstrap._mxe
                    field_2359: unknown;
                    // 783 obf: bootstrap._mxg
                    field_2360: unknown;
                    // 783 obf: bootstrap._mxh
                    field_2358: unknown;
                    // 783 obf: bootstrap._mxi
                    field_2362: unknown;
                    // 783 obf: bootstrap._mxk
                    field_2363: unknown;
                    // 783 obf: bootstrap._mxm
                    field_2364: unknown;
                    // 783 obf: bootstrap._mxo
                    field_2365: unknown;
                }>(0);
                this.method_2159(var4, var20, var21);
                const var22 = {
                    level: var4.level,
                    field_2345: var4.field_2345,
                    field_1663: var4.field_1663,
                    primaryTextureAtlasID: var7,
                    secondaryTextureAtlasID: var8,
                    field_2341: var6.method_1303(),
                    field_2340: var6.method_1302(),
                    field_2342: var4.field_2342,
                    field_2309: var4.field_2309,
                    field_2611: var4.field_2611,
                    faceCount: var9,
                    field_2612: [var4],
                    field_2355: var20,
                    field_2366: var21,
                    field_2619: var4.field_1856 ? 1 : 0,
                    field_2620: var4.field_2609 ? 0 : 1
                };
                (var1.push as ((arg0: typeof var22) => number) & typeof var1.push)(var22);
            }
        }
        this.method_2160(var1, arg0);
        this.method_2161(var2, arg0);
    }

    // 783 obf: bootstrap.rt._vna
    method_2159(
        arg0: {
            // 783 obf: bootstrap._vmc
            bgsound: number;
            // 783 obf: bootstrap._vlo
            field_2595: number;
            // 783 obf: bootstrap._vli
            field_2596: number;
            // 783 obf: bootstrap._vlq
            field_2597: number;
            // 783 obf: bootstrap._mwz
            field_2598: unknown;
            // 783 obf: bootstrap._mxb
            field_2599: unknown;
            // 783 obf: bootstrap._mxc
            field_2357: unknown;
            // 783 obf: bootstrap._mxe
            field_2359: unknown;
            // 783 obf: bootstrap._mxg
            field_2360: unknown;
            // 783 obf: bootstrap._vmd
            field_2600: unknown;
            // 783 obf: bootstrap._vme
            field_2601: unknown;
            // 783 obf: bootstrap._vmg
            field_2602: unknown;
            // 783 obf: bootstrap._vmi
            field_2603: unknown;
            // 783 obf: bootstrap._vmk
            field_2604: unknown;
            // 783 obf: bootstrap._mxp
            bgsound_random?: { length: number };
            // 783 obf: bootstrap._mxq
            bgsound_mindelay: unknown;
            // 783 obf: bootstrap._mxs
            bgsound_maxdelay: unknown;
            // 783 obf: bootstrap._vmm
            field_2605: unknown;
            // 783 obf: bootstrap._vmn
            field_2606: unknown;
            // 783 obf: bootstrap._vmp
            field_2607: unknown;
            // 783 obf: bootstrap._vmq
            field_2608: unknown;
        },
        arg1: {
            field_2356: number;
            field_2361: Float32Array;
            field_2598: unknown;
            field_2599: unknown;
            field_2357: unknown;
            field_2359: unknown;
            field_2360: unknown;
            field_2358: unknown;
            field_2362: unknown;
            field_2363: unknown;
            field_2364: unknown;
            field_2365: unknown;
        }[],
        arg2: {
            bgsound_random: unknown;
            bgsound_mindelay: unknown;
            bgsound_maxdelay: unknown;
            field_2361: Float32Array;
            field_2598: unknown;
            field_2599: unknown;
            field_2357: unknown;
            field_2359: unknown;
            field_2360: unknown;
            field_2358: unknown;
            field_2362: unknown;
            field_2363: unknown;
            field_2364: unknown;
            field_2365: unknown;
        }[]
    ): void {
        if (arg0.bgsound >= 0) {
            const var1: Float32Array = vec3.create();
            var1[0] = arg0.field_2595;
            var1[1] = arg0.field_2596;
            var1[2] = arg0.field_2597;
            const var2 = {
                field_2356: arg0.bgsound,
                field_2361: var1,
                field_2598: arg0.field_2598,
                field_2599: arg0.field_2599,
                field_2357: arg0.field_2357,
                field_2359: arg0.field_2359,
                field_2360: arg0.field_2360,
                field_2358: arg0.field_2600,
                field_2362: arg0.field_2601,
                field_2363: arg0.field_2602,
                field_2364: arg0.field_2603,
                field_2365: arg0.field_2604
            };
            arg1.push(var2);
        }
        if (arg0.bgsound_random !== undefined && arg0.bgsound_random.length > 0) {
            const var3: Float32Array = vec3.create();
            var3[0] = arg0.field_2595;
            var3[1] = arg0.field_2596;
            var3[2] = arg0.field_2597;
            const var4 = {
                bgsound_random: arg0.bgsound_random,
                bgsound_mindelay: arg0.bgsound_mindelay,
                bgsound_maxdelay: arg0.bgsound_maxdelay,
                field_2361: var3,
                field_2598: arg0.field_2598,
                field_2599: arg0.field_2599,
                field_2357: arg0.field_2357,
                field_2359: arg0.field_2359,
                field_2360: arg0.field_2360,
                field_2358: arg0.field_2600,
                field_2362: arg0.field_2605,
                field_2363: arg0.field_2606,
                field_2364: arg0.field_2607,
                field_2365: arg0.field_2608
            };
            arg2.push(var4);
        }
    }

    // 783 obf: bootstrap.rt._vnb
    method_2160(
        arg0: {
            field_2612: {
                field_2613: unknown;
                level: number;
                field_2614: number;
                field_2615: number;
                angle: number;
                field_2308: number;
                inRemoveRoofArea: unknown;
                field_2609: boolean;
                field_2569: number;
                field_2570: unknown;
                field_2565: boolean;
                hillChangeMode: number;
                contourHeights: unknown;
                field_2616: number;
                field_2596: number;
                field_2617: number;
                field_2618: number;
                field_2345: unknown;
                field_1663: number;
                field_2310: unknown;
                field_2347: unknown;
                field_2348: unknown;
                locationWidth: number;
                locationLength: number;
                field_1856: unknown;
                field_2349: number;
                field_2309: unknown;
            }[];
            field_2342: unknown;
            field_2309: unknown;
            field_2611: unknown[];
            field_2355: {
                field_2356: number;
                field_2361: Float32Array;
                field_2598: unknown;
                field_2599: unknown;
                field_2357: unknown;
                field_2359: unknown;
                field_2360: unknown;
                field_2358: unknown;
                field_2362: unknown;
                field_2363: unknown;
                field_2364: unknown;
                field_2365: unknown;
            }[];
            field_2366: {
                bgsound_random: unknown;
                bgsound_mindelay: unknown;
                bgsound_maxdelay: unknown;
                field_2361: Float32Array;
                field_2598: unknown;
                field_2599: unknown;
                field_2357: unknown;
                field_2359: unknown;
                field_2360: unknown;
                field_2358: unknown;
                field_2362: unknown;
                field_2363: unknown;
                field_2364: unknown;
                field_2365: unknown;
            }[];
        }[],
        arg1: {
            // 783 obf: bootstrap._isc
            getPos: () => unknown;

            // 783 obf: bootstrap._isb
            setPos: (arg0: unknown) => void;

            // 783 obf: bootstrap._gby
            method_454: (arg0: unknown) => void;

            // 783 obf: bootstrap._gbz
            method_456: (arg0: unknown) => void;

            // 783 obf: bootstrap._isi
            method_457: (arg0: unknown) => void;

            // 783 obf: bootstrap._isq
            method_463: (arg0: unknown) => void;

            // 783 obf: bootstrap._isk
            method_458: (arg0: number) => void;

            // 783 obf: bootstrap._isw
            method_467: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
        }
    ): void {
        const var1 = arg1.getPos();
        arg1.setPos((var1 as number) + 2);
        let var2 = 0;
        for (let var3 = 0; var3 < arg0.length; var3++) {
            const var4 = arg0[var3];
            const var5 = new Array<ModelRT7>(var4.field_2612.length);
            const var6 = new Array<{
                // 783 obf: bootstrap._guu
                field_1856: boolean;
                // 783 obf: bootstrap._zk
                field_2349: number;
                // 783 obf: bootstrap._dtb
                field_2308: number;
                // 783 obf: bootstrap._dtc
                angle: number;
                // 783 obf: bootstrap._dtd
                field_2309: unknown;
                // 783 obf: bootstrap._mxy
                field_2344: boolean;
                // 783 obf: bootstrap._mxu
                field_1396: number;
                // 783 obf: bootstrap.level
                level: number;
                // 783 obf: bootstrap._mxv
                field_2345: unknown;
                // 783 obf: bootstrap._fol
                field_1663: number;
                // 783 obf: bootstrap._dte
                field_2310: unknown;
                // 783 obf: bootstrap._hmn
                field_2347: unknown;
                // 783 obf: bootstrap._hmo
                field_2348: unknown;
                // 783 obf: bootstrap._gqs
                field_1385: {
                    method_798: (arg0: {
                        // 783 obf: bootstrap._isc
                        getPos: () => unknown;

                        // 783 obf: bootstrap._isb
                        setPos: (arg0: unknown) => void;

                        // 783 obf: bootstrap._gby
                        method_454: (arg0: unknown) => void;

                        // 783 obf: bootstrap._gbz
                        method_456: (arg0: unknown) => void;

                        // 783 obf: bootstrap._isi
                        method_457: (arg0: unknown) => void;

                        // 783 obf: bootstrap._isq
                        method_463: (arg0: unknown) => void;

                        // 783 obf: bootstrap._isk
                        method_458: (arg0: number) => void;

                        // 783 obf: bootstrap._isw
                        method_467: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
                    }) => void;
                };
                // 783 obf: bootstrap._mxx
                field_2346: Float32Array;
                // 783 obf: bootstrap._vnd
                field_2621: number;
                // 783 obf: bootstrap._vnf
                field_2622: number;
            }>(var4.field_2612.length);
            let var7 = 0;
            for (let var8 = 0; var8 < var4.field_2612.length; var8++) {
                const var9 = var4.field_2612[var8];
                if (var9.field_2613) {
                    var5.length--;
                    var6.length--;
                    var7++;
                    continue;
                }
                const var10 = this.field_2624[(this.method_2158 as ((arg0: typeof var9) => number) & typeof this.method_2158)(var9)];
                const var11 = var9.level + 1;
                const var12 =
                    var11 |
                    (var9.field_2614 << 3) |
                    (var9.field_2615 << 9) |
                    (var9.angle << 15) |
                    (var9.field_2308 << 17) |
                    ((var9.inRemoveRoofArea ? 1 : 0) << 22) |
                    ((var9.field_2609 ? 1 : 0) << 23);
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
                    LocShape.method_2083 as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3: boolean,
                        arg4: typeof field_5474
                    ) => ReturnType<typeof LocShape.method_2083>) &
                        typeof LocShape.method_2083
                )(var9.field_2308, var9.angle, var9.field_2569, var9.field_2570 as boolean, field_5474);
                if (var9.angle !== 0) {
                    var13.zoneAngle(var9.angle, true);
                }
                if (var9.field_2565 === false && var9.hillChangeMode !== HillChange.field_951 && var9.contourHeights !== undefined) {
                    (this.method_2162 as ((arg0: typeof var9, arg1: typeof var13, arg2: number) => void) & typeof this.method_2162)(
                        var9,
                        var13,
                        0
                    );
                }
                field_5476[0] = var9.field_2616 + (field_5474 as typeof field_5474 & { field_2534: number }).field_2534;
                field_5476[1] = var9.field_2596 + var9.field_2617;
                field_5476[2] = var9.field_2618 + (field_5474 as typeof field_5474 & { field_2535: number }).field_2535;
                var13.translate(field_5476);
                var5[var8 - var7] = var13;
                (var6[var8 - var7] as
                    | {
                          // 783 obf: bootstrap._guu
                          field_1856: boolean;
                          // 783 obf: bootstrap._zk
                          field_2349: number;
                          // 783 obf: bootstrap._dtb
                          field_2308: number;
                          // 783 obf: bootstrap._dtc
                          angle: number;
                          // 783 obf: bootstrap._dtd
                          field_2309: unknown;
                          // 783 obf: bootstrap._mxy
                          field_2344: boolean;
                          // 783 obf: bootstrap._mxu
                          field_1396: number;
                          // 783 obf: bootstrap.level
                          level: number;
                          // 783 obf: bootstrap._mxv
                          field_2345: unknown;
                          // 783 obf: bootstrap._fol
                          field_1663: number;
                          // 783 obf: bootstrap._dte
                          field_2310: unknown;
                          // 783 obf: bootstrap._hmn
                          field_2347: unknown;
                          // 783 obf: bootstrap._hmo
                          field_2348: unknown;
                          // 783 obf: bootstrap._gqs
                          field_1385: {
                              method_798: (arg0: {
                                  // 783 obf: bootstrap._isc
                                  getPos: () => unknown;

                                  // 783 obf: bootstrap._isb
                                  setPos: (arg0: unknown) => void;

                                  // 783 obf: bootstrap._gby
                                  method_454: (arg0: unknown) => void;

                                  // 783 obf: bootstrap._gbz
                                  method_456: (arg0: unknown) => void;

                                  // 783 obf: bootstrap._isi
                                  method_457: (arg0: unknown) => void;

                                  // 783 obf: bootstrap._isq
                                  method_463: (arg0: unknown) => void;

                                  // 783 obf: bootstrap._isk
                                  method_458: (arg0: number) => void;

                                  // 783 obf: bootstrap._isw
                                  method_467: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
                              }) => void;
                          };
                          // 783 obf: bootstrap._mxx
                          field_2346: Float32Array;
                          // 783 obf: bootstrap._vnd
                          field_2621: number;
                          // 783 obf: bootstrap._vnf
                          field_2622: number;
                      }
                    | {
                          field_1396: number;
                          level: number;
                          field_2345: unknown;
                          field_1663: number;
                          field_2310: unknown;
                          field_2347: unknown;
                          field_2348: unknown;
                          field_1385: {
                              method_798: (arg0: {
                                  // 783 obf: bootstrap._isc
                                  getPos: () => unknown;

                                  // 783 obf: bootstrap._isb
                                  setPos: (arg0: unknown) => void;

                                  // 783 obf: bootstrap._gby
                                  method_454: (arg0: unknown) => void;

                                  // 783 obf: bootstrap._gbz
                                  method_456: (arg0: unknown) => void;

                                  // 783 obf: bootstrap._isi
                                  method_457: (arg0: unknown) => void;

                                  // 783 obf: bootstrap._isq
                                  method_463: (arg0: unknown) => void;

                                  // 783 obf: bootstrap._isk
                                  method_458: (arg0: number) => void;

                                  // 783 obf: bootstrap._isw
                                  method_467: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
                              }) => void;
                          };
                          field_2346: Float32Array<ArrayBufferLike>;
                          field_2621: number;
                          field_2622: number;
                      }) = {
                    field_1396: var12,
                    level: var9.level,
                    field_2345: var9.field_2345,
                    field_1663: var9.field_1663,
                    field_2310: var9.field_2310,
                    field_2347: var9.field_2347,
                    field_2348: var9.field_2348,
                    field_1385: (
                        var13.method_1287() as {
                            serialize: () => {
                                method_798: (arg0: {
                                    // 783 obf: bootstrap._isc
                                    getPos: () => unknown;

                                    // 783 obf: bootstrap._isb
                                    setPos: (arg0: unknown) => void;

                                    // 783 obf: bootstrap._gby
                                    method_454: (arg0: unknown) => void;

                                    // 783 obf: bootstrap._gbz
                                    method_456: (arg0: unknown) => void;

                                    // 783 obf: bootstrap._isi
                                    method_457: (arg0: unknown) => void;

                                    // 783 obf: bootstrap._isq
                                    method_463: (arg0: unknown) => void;

                                    // 783 obf: bootstrap._isk
                                    method_458: (arg0: number) => void;

                                    // 783 obf: bootstrap._isw
                                    method_467: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
                                }) => void;
                            };
                        }
                    ).serialize(),
                    field_2346: (vec3.create as ((arg0: typeof field_5476) => Float32Array<ArrayBufferLike>) & typeof vec3.create)(
                        field_5476
                    ),
                    field_2621: var9.locationWidth / MapConstants.field_1586,
                    field_2622: var9.locationLength / MapConstants.field_1586
                };
                if (var9.field_1856) {
                    var6[var8 - var7].field_1856 = true;
                    var6[var8 - var7].field_2349 = var9.field_2349;
                    var6[var8 - var7].field_2308 = var9.field_2308;
                    var6[var8 - var7].angle = var9.angle;
                    var6[var8 - var7].field_2309 = var9.field_2309;
                }
                if (!var9.field_2609) {
                    var6[var8 - var7].field_2344 = true;
                }
            }
            if (var5.length === 0) {
                continue;
            }
            const var14 = new ModelRT7(undefined, undefined, undefined, undefined, undefined, var5);
            arg1.method_454(var14.method_1303() ? 1 : 0);
            arg1.method_454(var14.method_1302() ? 1 : 0);
            arg1.method_454(var4.field_2342 ? 1 : 0);
            arg1.method_454(var4.field_2309 ? 1 : 0);
            if (var4.field_2611 !== undefined) {
                arg1.method_456(var4.field_2611.length);
                for (let var15 = 0; var15 < var4.field_2611.length; var15++) {
                    arg1.method_456(var4.field_2611[var15]);
                }
            } else {
                arg1.method_456(0);
            }
            arg1.method_456(var4.field_2355.length);
            for (let var16 = 0; var16 < var4.field_2355.length; var16++) {
                const var17:
                    | {
                          // 783 obf: bootstrap._mwx
                          field_2356: unknown;
                          // 783 obf: bootstrap._mwy
                          field_2361: unknown[];
                          // 783 obf: bootstrap._mwz
                          field_2598: unknown;
                          // 783 obf: bootstrap._mxb
                          field_2599: unknown;
                          // 783 obf: bootstrap._mxc
                          field_2357: unknown;
                          // 783 obf: bootstrap._mxe
                          field_2359: unknown;
                          // 783 obf: bootstrap._mxg
                          field_2360: unknown;
                          // 783 obf: bootstrap._mxh
                          field_2358: unknown;
                          // 783 obf: bootstrap._mxi
                          field_2362: unknown;
                          // 783 obf: bootstrap._mxk
                          field_2363: unknown;
                          // 783 obf: bootstrap._mxm
                          field_2364: unknown;
                          // 783 obf: bootstrap._mxo
                          field_2365: unknown;
                          // 783 obf: bootstrap._mxp
                          bgsound_random: unknown[];
                          // 783 obf: bootstrap._mxq
                          bgsound_mindelay: unknown;
                          // 783 obf: bootstrap._mxs
                          bgsound_maxdelay: unknown;
                      }
                    | {
                          field_2356: number;
                          field_2361: Float32Array;
                          field_2598: unknown;
                          field_2599: unknown;
                          field_2357: unknown;
                          field_2359: unknown;
                          field_2360: unknown;
                          field_2358: unknown;
                          field_2362: unknown;
                          field_2363: unknown;
                          field_2364: unknown;
                          field_2365: unknown;
                      }
                    | {
                          bgsound_random: unknown;
                          bgsound_mindelay: unknown;
                          bgsound_maxdelay: unknown;
                          field_2361: Float32Array;
                          field_2598: unknown;
                          field_2599: unknown;
                          field_2357: unknown;
                          field_2359: unknown;
                          field_2360: unknown;
                          field_2358: unknown;
                          field_2362: unknown;
                          field_2363: unknown;
                          field_2364: unknown;
                          field_2365: unknown;
                      } = var4.field_2355[var16];
                arg1.method_456(var17.field_2356);
                arg1.method_457(var17.field_2361[0]);
                arg1.method_457(var17.field_2361[1]);
                arg1.method_457(var17.field_2361[2]);
                arg1.method_456(var17.field_2598);
                arg1.method_456(var17.field_2599);
                arg1.method_456(var17.field_2357);
                arg1.method_456(var17.field_2359);
                arg1.method_456(var17.field_2360);
                arg1.method_454(var17.field_2358);
                arg1.method_454(var17.field_2362);
                arg1.method_456(var17.field_2363);
                arg1.method_456(var17.field_2364);
                arg1.method_463(var17.field_2365);
            }
            arg1.method_456(var4.field_2366.length);
            for (let var18 = 0; var18 < var4.field_2366.length; var18++) {
                const var19:
                    | {
                          // 783 obf: bootstrap._mwx
                          field_2356: unknown;
                          // 783 obf: bootstrap._mwy
                          field_2361: unknown[];
                          // 783 obf: bootstrap._mwz
                          field_2598: unknown;
                          // 783 obf: bootstrap._mxb
                          field_2599: unknown;
                          // 783 obf: bootstrap._mxc
                          field_2357: unknown;
                          // 783 obf: bootstrap._mxe
                          field_2359: unknown;
                          // 783 obf: bootstrap._mxg
                          field_2360: unknown;
                          // 783 obf: bootstrap._mxh
                          field_2358: unknown;
                          // 783 obf: bootstrap._mxi
                          field_2362: unknown;
                          // 783 obf: bootstrap._mxk
                          field_2363: unknown;
                          // 783 obf: bootstrap._mxm
                          field_2364: unknown;
                          // 783 obf: bootstrap._mxo
                          field_2365: unknown;
                          // 783 obf: bootstrap._mxp
                          bgsound_random: unknown[];
                          // 783 obf: bootstrap._mxq
                          bgsound_mindelay: unknown;
                          // 783 obf: bootstrap._mxs
                          bgsound_maxdelay: unknown;
                      }
                    | {
                          field_2356: number;
                          field_2361: Float32Array;
                          field_2598: unknown;
                          field_2599: unknown;
                          field_2357: unknown;
                          field_2359: unknown;
                          field_2360: unknown;
                          field_2358: unknown;
                          field_2362: unknown;
                          field_2363: unknown;
                          field_2364: unknown;
                          field_2365: unknown;
                      }
                    | {
                          bgsound_random: unknown;
                          bgsound_mindelay: unknown;
                          bgsound_maxdelay: unknown;
                          field_2361: Float32Array;
                          field_2598: unknown;
                          field_2599: unknown;
                          field_2357: unknown;
                          field_2359: unknown;
                          field_2360: unknown;
                          field_2358: unknown;
                          field_2362: unknown;
                          field_2363: unknown;
                          field_2364: unknown;
                          field_2365: unknown;
                      } = var4.field_2366[var18];
                arg1.method_454((var19.bgsound_random as { length: unknown }).length);
                for (let var20 = 0; var20 < (var19.bgsound_random as { length: number }).length; var20++) {
                    arg1.method_456((var19.bgsound_random as unknown[])[var20]);
                }
                arg1.method_457(var19.bgsound_mindelay);
                arg1.method_457(var19.bgsound_maxdelay);
                arg1.method_457(var19.field_2361[0]);
                arg1.method_457(var19.field_2361[1]);
                arg1.method_457(var19.field_2361[2]);
                arg1.method_456(var19.field_2598);
                arg1.method_456(var19.field_2599);
                arg1.method_456(var19.field_2357);
                arg1.method_456(var19.field_2359);
                arg1.method_456(var19.field_2360);
                arg1.method_454(var19.field_2358);
                arg1.method_454(var19.field_2362);
                arg1.method_456(var19.field_2363);
                arg1.method_456(var19.field_2364);
                arg1.method_463(var19.field_2365);
            }
            arg1.method_456(var6.length);
            for (let var21 = 0; var21 < var6.length; var21++) {
                const var22 = var6[var21];
                arg1.method_458(var22.field_1396);
                arg1.method_454(var22.level);
                arg1.method_454(var22.field_2345);
                arg1.method_454(var22.field_1663 === undefined ? -1 : var22.field_1663);
                arg1.method_456(var22.field_2310);
                arg1.method_456(var22.field_2347);
                arg1.method_456(var22.field_2348);
                var22.field_1385.method_798(arg1);
                arg1.method_456(var22.field_2346[0]);
                arg1.method_456(var22.field_2346[1]);
                arg1.method_456(var22.field_2346[2]);
                arg1.method_454(var22.field_2621);
                arg1.method_454(var22.field_2622);
                if (var22.field_1856) {
                    arg1.method_454(1);
                    arg1.method_458(var22.field_2349);
                    arg1.method_454(var22.field_2308);
                    arg1.method_454(var22.angle);
                    arg1.method_454(var22.field_2309 ? 1 : 0);
                } else {
                    arg1.method_454(0);
                }
                if (var22.field_2344) {
                    arg1.method_454(1);
                } else {
                    arg1.method_454(0);
                }
            }
            var14.method_798(arg1);
            var2++;
            for (let var23 = 0; var23 < var5.length; var23++) {
                var5[var23].method_68();
            }
            var14.method_68();
        }
        const var24 = arg1.getPos();
        arg1.setPos(var1);
        arg1.method_456(var2);
        arg1.setPos(var24);
    }

    // 783 obf: bootstrap.rt._vng
    method_2161(
        arg0: {
            field_2565: boolean;
            hillChangeMode: number;
            contourHeights: unknown;
            angle: number;
            level: number;
            field_1663: number;
            field_2349: number;
            field_2309: unknown;
            field_2308: number;
            field_2564: unknown;
            field_2569: unknown;
            field_2570: unknown;
            field_2347: unknown;
            field_2348: unknown;
            field_2580: unknown;
            field_2611: unknown[];
        }[],
        arg1: {
            method_456: (arg0: unknown) => void;
            method_454: (arg0: unknown) => void;
            method_458: (arg0: number) => void;

            // 783 obf: bootstrap._isq
            method_463: (arg0: number) => void;

            // 783 obf: bootstrap._isw
            method_467: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
        }
    ): void {
        arg1.method_456(arg0.length);
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0[var1];
            let var3 = this.field_2624[this.method_2158(var2)];
            var3 = new (
                ModelRT7 as (new (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined, arg4: typeof var3) => ModelRT7) &
                    typeof ModelRT7
            )(undefined, undefined, undefined, undefined, var3);
            if (var2.field_2565 === false && var2.hillChangeMode !== HillChange.field_951 && var2.contourHeights !== undefined) {
                (this.method_2162 as ((arg0: typeof var2, arg1: typeof var3, arg2: number) => void) & typeof this.method_2162)(
                    var2,
                    var3,
                    var2.angle
                );
            }
            arg1.method_454(var2.level);
            arg1.method_454(var2.field_1663 === undefined ? -1 : var2.field_1663);
            arg1.method_458(var2.field_2349);
            arg1.method_454(var2.field_2309 ? 1 : 0);
            arg1.method_454(var2.field_2308);
            arg1.method_454(var2.angle);
            arg1.method_454(var2.field_2564 ? 1 : 0);
            arg1.method_456(var2.field_2569);
            arg1.method_454(var2.field_2570 ? 1 : 0);
            arg1.method_456(var2.field_2347);
            arg1.method_456(var2.field_2348);
            arg1.method_454(var2.field_2580);
            if (var2.field_2611 !== undefined) {
                arg1.method_454(var2.field_2611.length);
                for (let var4 = 0; var4 < var2.field_2611.length; var4++) {
                    arg1.method_456(var2.field_2611[var4]);
                }
            } else {
                arg1.method_454(0);
            }
            var3.method_798(arg1);
            var3.method_68();
        }
    }

    // 783 obf: bootstrap.rt._vnh
    method_2162(
        arg0: {
            // 783 obf: bootstrap._hlm
            locationWidth: number;
            // 783 obf: bootstrap._hln
            locationLength: number;
            // 783 obf: bootstrap._hlj
            contourHeights: { floorHeights: number[][]; ceilingHeights: number[][] };
            // 783 obf: bootstrap._vli
            field_2596: number;
            // 783 obf: bootstrap._hlp
            hillChangeMode: number;
            // 783 obf: bootstrap._hlr
            hillChangeValue: number;
        },
        arg1: ModelRT7,
        arg2: number
    ): void {
        const method_7578 = (arg0_2: number, arg1: number) => {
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
                return arg0.contourHeights.floorHeights[var6][var7] - arg0.field_2596;
            }

            if (var8 === 0) {
                const var10 = arg0.contourHeights.floorHeights[var6][var7];
                const var11 = arg0.contourHeights.floorHeights[var6][var7 + 1];
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_2596;
            } else if (var9 === 0) {
                return (
                    (arg0.contourHeights.floorHeights[var6][var7] * (var5 - var8) +
                        arg0.contourHeights.floorHeights[var6 + 1][var7] * var8) /
                        var5 -
                    arg0.field_2596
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
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_2596;
            }
        };

        const method_7579 = (arg0_2: number, arg1: number) => {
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
                return arg0.contourHeights.ceilingHeights[var6][var7] - arg0.field_2596;
            }

            if (var8 === 0) {
                const var10 = arg0.contourHeights.ceilingHeights[var6][var7];
                const var11 = arg0.contourHeights.ceilingHeights[var6][var7 + 1];
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_2596;
            } else if (var9 === 0) {
                return (
                    (arg0.contourHeights.ceilingHeights[var6][var7] * (var5 - var8) +
                        arg0.contourHeights.ceilingHeights[var6 + 1][var7] * var8) /
                        var5 -
                    arg0.field_2596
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
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_2596;
            }
        };
        if (arg0.hillChangeMode === HillChange.field_954) {
            const var3 = (arg0.hillChangeValue & 255) * 4;
            const var4 = ((arg0.hillChangeValue >> 8) & 255) * 4;
            const var5 = ((arg0.hillChangeValue >> 16) & 255) << 2;
            const var6 = ((arg0.hillChangeValue >> 24) & 255) << 2;
            const var7 = arg1.method_1301(var3, var4, var5, var6, method_7578);
            if (var7 !== undefined) {
                arg1.transform(var7);
            }
        } else {
            arg1.method_1118(arg0.hillChangeMode, arg0.hillChangeValue, method_7578, method_7579 as (arg0: number, arg1: number) => number);
        }
    }

    // 783 obf: bootstrap.rt.tidyup
    tidyup(): void {
        for (const var1 in this.field_2624) {
            const var2 = this.field_2624[var1];
            if (var2 !== undefined) {
                var2.method_68();
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
