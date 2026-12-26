import type { Packet } from '../../../../../bytepacking/Packet';
import { MapConstants } from '../../../../../constants/MapConstants';
import { quat4 } from '../../../../../glMatrix/quat4';
import { vec3 } from '../../../../../glMatrix/vec3';
import { PointLightConstants } from '../../../../../graphics/runetek7/lighting/PointLightConstants';
import { HillChange } from '../../../../../graphics/runetek7/model/HillChange';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { LocShape } from '../../../config/loctype/LocShape';
import { LODLevel } from '../../../lod/LODLevel';

// 854 obf: bootstrap.ml.d
const field_5443 = {};
// 854 obf: bootstrap.ml.c
const field_5444 = quat4.create();
// 854 obf: bootstrap.ml.b
const field_5445 = vec3.create();
// 854 obf: bootstrap.ml.a
const field_5446 = new Float32Array([0, 1, 0]);

// 854 obf: bootstrap.ml
export class BuildCombinedLocationWorker {
    // 854 obf: bootstrap.ml._xec
    field_1796!: {
        field_1782: boolean;
        field_1783: unknown;
        field_1742: unknown;
        field_1581: unknown;
        field_1784: unknown[];
        level: number;
        field_1745: unknown;
        field_1507: number;
        field_1746: unknown;
        bgsound: number;
        field_1768: number;
        field_1769: number;
        field_1770: number;
        field_1771: unknown;
        field_1772: unknown;
        field_1756: unknown;
        field_1758: unknown;
        field_1759: unknown;
        field_1773: unknown;
        field_1774: unknown;
        field_1775: unknown;
        field_1776: unknown;
        field_1777: unknown;
        bgsound_random: { length: number };
        bgsound_mindelay: unknown;
        bgsound_maxdelay: unknown;
        field_1778: unknown;
        field_1779: unknown;
        field_1780: unknown;
        field_1781: unknown;
    }[];
    // 854 obf: bootstrap.ml._xfp
    field_1797!: ModelRT7[];
    // 854 obf: bootstrap.ml._ftt
    field_1509: number;
    // 854 obf: bootstrap.ml.name
    name!: string;

    // 854 obf: bootstrap.ml.<init>
    constructor(arg0: Packet) {
        this.field_1509 = LODLevel.field_648;
        this.method_1781(arg0);
    }

    // 854 obf: bootstrap.ml._noj
    method_1781(arg0: Packet): void {
        this.field_1509 = arg0.g1();
        const var1 = arg0.method_112();
        this.field_1796 = new Array<{
            // 854 obf: bootstrap._xfr
            field_1782: boolean;
            // 854 obf: bootstrap._xeq
            field_1783: unknown;
            // 854 obf: bootstrap._hgk
            field_1742: unknown;
            // 854 obf: bootstrap._dtw
            field_1581: unknown;
            // 854 obf: bootstrap._xew
            field_1784: unknown[];
            // 854 obf: bootstrap.level
            level: number;
            // 854 obf: bootstrap._nrw
            field_1745: unknown;
            // 854 obf: bootstrap._fso
            field_1507: number;
            // 854 obf: bootstrap._hbg
            field_1746: unknown;
            // 854 obf: bootstrap._xex
            bgsound: number;
            // 854 obf: bootstrap._xeo
            field_1768: number;
            // 854 obf: bootstrap._xej
            field_1769: number;
            // 854 obf: bootstrap._xep
            field_1770: number;
            // 854 obf: bootstrap._nrd
            field_1771: unknown;
            // 854 obf: bootstrap._nre
            field_1772: unknown;
            // 854 obf: bootstrap._nrg
            field_1756: unknown;
            // 854 obf: bootstrap._nrh
            field_1758: unknown;
            // 854 obf: bootstrap._nrj
            field_1759: unknown;
            // 854 obf: bootstrap._xez
            field_1773: unknown;
            // 854 obf: bootstrap._xfa
            field_1774: unknown;
            // 854 obf: bootstrap._xfb
            field_1775: unknown;
            // 854 obf: bootstrap._xfd
            field_1776: unknown;
            // 854 obf: bootstrap._xff
            field_1777: unknown;
            // 854 obf: bootstrap._nrr
            bgsound_random: { length: number };
            // 854 obf: bootstrap._nrs
            bgsound_mindelay: unknown;
            // 854 obf: bootstrap._nru
            bgsound_maxdelay: unknown;
            // 854 obf: bootstrap._xfj
            field_1778: unknown;
            // 854 obf: bootstrap._xfk
            field_1779: unknown;
            // 854 obf: bootstrap._xfm
            field_1780: unknown;
            // 854 obf: bootstrap._xfn
            field_1781: unknown;
        }>(var1);
        for (let var2 = 0; var2 < var1; var2++) {
            const var3 = (this.field_1796[var2] = {} as {
                field_1782: boolean;
                field_1783: boolean;
                field_1742: boolean;
                field_1581: boolean;
                field_1784: unknown[];
                level: number;
                field_1745: number;
                field_1507: number;
                field_1746: boolean;
                bgsound: number;
                field_1768: number;
                field_1769: number;
                field_1770: number;
                field_1771: unknown;
                field_1772: unknown;
                field_1756: unknown;
                field_1758: unknown;
                field_1759: unknown;
                field_1773: number;
                field_1774: number;
                field_1775: unknown;
                field_1776: unknown;
                field_1777: unknown;
                bgsound_random: { length: number };
                bgsound_mindelay: number;
                bgsound_maxdelay: number;
                field_1778: number;
                field_1779: unknown;
                field_1780: unknown;
                field_1781: unknown;
            });
            (var3 as typeof var3 & { field_1695: number }).field_1695 = arg0.g4();
            var3.level = arg0.g1();
            var3.field_1745 = arg0.g1();
            (var3 as typeof var3 & { field_1787: number }).field_1787 = arg0.g1();
            (var3 as typeof var3 & { field_1788: number }).field_1788 = arg0.g1();
            (var3 as typeof var3 & { field_1789: number }).field_1789 = arg0.method_163();
            var3.field_1769 = arg0.method_163();
            (var3 as typeof var3 & { field_1790: number }).field_1790 = arg0.method_163();
            (var3 as typeof var3 & { field_1791: number }).field_1791 = arg0.method_163();
            (var3 as typeof var3 & { field_1748: number }).field_1748 = arg0.method_112();
            (var3 as typeof var3 & { field_1749: number }).field_1749 = arg0.method_112();
            var3.field_1768 = arg0.g3();
            var3.field_1770 = arg0.g3();
            (var3 as typeof var3 & { locationWidth: number }).locationWidth = arg0.method_112();
            (var3 as typeof var3 & { locationLength: number }).locationLength = arg0.method_112();
            (var3 as typeof var3 & { field_1582: number }).field_1582 = arg0.method_112();
            (var3 as typeof var3 & { field_1580: number }).field_1580 = arg0.g1();
            (var3 as typeof var3 & { angle: number }).angle = arg0.g1();
            (var3 as typeof var3 & { field_1798: boolean }).field_1798 = arg0.g1() === 1;
            var3.field_1581 = !(var3 as typeof var3 & { field_1798: unknown }).field_1798;
            var3.field_1507 = arg0.method_113();
            if (var3.field_1507 === -1) {
                (var3.field_1507 as number | undefined) = undefined;
            }
            var3.field_1746 = arg0.g1() === 1;
            var3.field_1783 = arg0.g1() === 1;
            var3.field_1742 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_1698: boolean }).field_1698 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_1786: boolean }).field_1786 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_1716: number }).field_1716 = arg0.g1();
            (var3 as typeof var3 & { hillChangeMode: number }).hillChangeMode = arg0.g1();
            (var3 as typeof var3 & { hillChangeValue: number }).hillChangeValue = arg0.method_163();
            (var3 as typeof var3 & { field_1699: boolean }).field_1699 = arg0.g1() === 1;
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
                            arg0.method_163();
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
                        ] = arg0.method_163();
                    }
                }
            }
            (var3 as typeof var3 & { field_1703: number }).field_1703 = arg0.method_112();
            (var3 as typeof var3 & { field_1704: boolean }).field_1704 = arg0.g1() === 1;
            const var10 = arg0.g1();
            if (var10 > 0) {
                var3.field_1784 = new Array<unknown>(var10);
                for (let var11 = 0; var11 < var10; var11++) {
                    var3.field_1784[var11] = arg0.method_112();
                }
            }
            var3.field_1771 = arg0.method_112();
            var3.field_1772 = arg0.method_112();
            var3.bgsound = arg0.method_112();
            var3.field_1773 = arg0.g1();
            var3.field_1756 = arg0.method_112();
            var3.field_1758 = arg0.method_112();
            var3.field_1759 = arg0.method_112();
            var3.field_1774 = arg0.g1();
            var3.field_1775 = arg0.method_112();
            var3.field_1776 = arg0.method_112();
            var3.field_1777 = arg0.method_20();
            const var12 = arg0.g1();
            if (var12 > 0) {
                var3.bgsound_random = new Int32Array(var12);
                for (let var13 = 0; var13 < var12; var13++) {
                    (var3 as typeof var3 & { bgsound_random: unknown[] }).bgsound_random[var13] = arg0.method_112();
                }
                var3.bgsound_mindelay = arg0.g3();
                var3.bgsound_maxdelay = arg0.g3();
                (var3 as typeof var3 & { field_1799: number }).field_1799 = arg0.g1();
                var3.field_1778 = arg0.g1();
                var3.field_1779 = arg0.method_112();
                var3.field_1780 = arg0.method_112();
                var3.field_1781 = arg0.method_20();
            }
        }
        const var14 = arg0.method_112();
        this.field_1797 = new Array<ModelRT7>(var14);
        for (let var15 = 0; var15 < var14; var15++) {
            const var16 = arg0.g4();
            this.field_1797[var16] = new ModelRT7(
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

    // 854 obf: bootstrap.ml._ibl
    method_1782(arg0?: unknown, arg1?: unknown, arg2?: unknown): void {}

    // 854 obf: bootstrap.ml._ibo
    method_1783(arg0?: unknown, arg1?: unknown): void {}

    // 854 obf: bootstrap.ml._pu
    service(arg0?: unknown, arg1?: unknown): boolean {
        return true;
    }

    // 854 obf: bootstrap.ml._xfq
    method_1784(arg0: {
        // 854 obf: bootstrap._dts
        field_1580: number;
        // 854 obf: bootstrap._fsq
        field_1698: unknown;
        // 854 obf: bootstrap._zy
        field_1695: number;
    }): number {
        return arg0.field_1580 | ((arg0.field_1698 ? 1 : 0) << 8) | (arg0.field_1695 << 9);
    }

    // 854 obf: bootstrap.ml._dpz
    method_1534(arg0: {
        // 854 obf: bootstrap._jdc
        getPos: () => unknown;

        // 854 obf: bootstrap._jda
        setPos: (arg0: unknown) => void;

        // 854 obf: bootstrap._ghz
        method_149: (arg0: unknown) => void;

        // 854 obf: bootstrap._gib
        method_151: (arg0: unknown) => void;

        // 854 obf: bootstrap._jdl
        method_152: (arg0: unknown) => void;

        // 854 obf: bootstrap._jdv
        method_61: (arg0: unknown) => void;

        // 854 obf: bootstrap._jdn
        method_153: (arg0: number) => void;

        // 854 obf: bootstrap._jeb
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        const var1 = new Array<{
            // 854 obf: bootstrap.level
            level: number;
            // 854 obf: bootstrap._nrw
            field_1745: unknown;
            // 854 obf: bootstrap._fso
            field_1507: number;
            // 854 obf: bootstrap._qjd
            primaryTextureAtlasID: number;
            // 854 obf: bootstrap._qjf
            secondaryTextureAtlasID: number;
            // 854 obf: bootstrap._jsz
            field_1741: unknown;
            // 854 obf: bootstrap._jtb
            field_1740: unknown;
            // 854 obf: bootstrap._hgk
            field_1742: unknown;
            // 854 obf: bootstrap._dtw
            field_1581: unknown;
            // 854 obf: bootstrap._xew
            field_1784: unknown[];
            // 854 obf: bootstrap._bny
            faceCount: number;
            // 854 obf: bootstrap._itm
            field_1785: {
                field_1786: unknown;
                level: number;
                field_1787: number;
                field_1788: number;
                angle: number;
                field_1580: number;
                inRemoveRoofArea: unknown;
                field_1782: boolean;
                field_1703: number;
                field_1704: unknown;
                field_1699: boolean;
                hillChangeMode: number;
                contourHeights: unknown;
                field_1789: number;
                field_1769: number;
                field_1790: number;
                field_1791: number;
                field_1745: unknown;
                field_1507: number;
                field_1582: unknown;
                field_1748: unknown;
                field_1749: unknown;
                locationWidth: number;
                locationLength: number;
                field_1746: unknown;
                field_1695: number;
                field_1581: unknown;
            }[];
            // 854 obf: bootstrap._jtd
            field_1754: {
                field_1755: number;
                field_1760: Float32Array;
                field_1771: unknown;
                field_1772: unknown;
                field_1756: unknown;
                field_1758: unknown;
                field_1759: unknown;
                field_1757: unknown;
                field_1761: unknown;
                field_1762: unknown;
                field_1763: unknown;
                field_1764: unknown;
            }[];
            // 854 obf: bootstrap._jte
            field_1765: {
                bgsound_random: unknown;
                bgsound_mindelay: unknown;
                bgsound_maxdelay: unknown;
                field_1760: Float32Array;
                field_1771: unknown;
                field_1772: unknown;
                field_1756: unknown;
                field_1758: unknown;
                field_1759: unknown;
                field_1757: unknown;
                field_1761: unknown;
                field_1762: unknown;
                field_1763: unknown;
                field_1764: unknown;
            }[];
            // 854 obf: bootstrap._xft
            field_1792: number;
            // 854 obf: bootstrap._xfu
            field_1793: number;
        }>(0);
        const var2 = new Array<{
            // 854 obf: bootstrap._ftj
            field_1699: boolean;
            // 854 obf: bootstrap._hwh
            hillChangeMode: number;
            // 854 obf: bootstrap._hwb
            contourHeights: unknown;
            // 854 obf: bootstrap._dtu
            angle: number;
            // 854 obf: bootstrap.level
            level: number;
            // 854 obf: bootstrap._fso
            field_1507: number;
            // 854 obf: bootstrap._zy
            field_1695: number;
            // 854 obf: bootstrap._dtw
            field_1581: unknown;
            // 854 obf: bootstrap._dts
            field_1580: number;
            // 854 obf: bootstrap._fsq
            field_1698: unknown;
            // 854 obf: bootstrap._fro
            field_1703: unknown;
            // 854 obf: bootstrap._frp
            field_1704: unknown;
            // 854 obf: bootstrap._hxk
            field_1748: unknown;
            // 854 obf: bootstrap._hxl
            field_1749: unknown;
            // 854 obf: bootstrap._fse
            field_1716: unknown;
            // 854 obf: bootstrap._xew
            field_1784: unknown[];
        }>(0);
        for (let var3 = 0; var3 < this.field_1796.length; var3++) {
            const var4 = this.field_1796[var3];
            const var5 = (this.method_1784 as ((arg0: typeof var4) => number) & typeof this.method_1784)(var4);
            const var6 = this.field_1797[var5];
            if (var6 === undefined) {
                throw new Error('1918 ');
            }
            const var7 = var6.method_907()!.method_460();
            const var8 = var6.method_907()!.method_461();
            let var9 = 0;
            let var10 = false;
            const var11 = var6.method_908();
            for (let var12 = 0; var12 < var11!.length; var12++) {
                if ((var11![var12] as NonNullable<typeof var11>[number] & { field_768: unknown }).field_768) {
                    var10 = true;
                }
                var9 += var11![var12].faceCount;
            }
            var4.field_1782 = true;
            if (var4.field_1783) {
                (var2.push as ((arg0: typeof var4) => number) & typeof var2.push)(var4);
                var4.field_1782 = false;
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
                if (var4.field_1742 !== var15.field_1742) {
                    continue;
                }
                if (var4.field_1581 !== var15.field_1581) {
                    continue;
                }
                if (var4.field_1784 !== undefined) {
                    const var16 = new Array<unknown>(0);
                    _xfs: for (let var17 = 0; var17 < var4.field_1784.length; var17++) {
                        if (var15.field_1784 !== undefined) {
                            for (let var18 = 0; var18 < var15.field_1784.length; var18++) {
                                if (var15.field_1784[var18] === var4.field_1784[var17]) {
                                    continue _xfs;
                                }
                            }
                        }
                        var16.push(var4.field_1784[var17]);
                    }
                    if (var16.length > 0) {
                        if (var15.field_1784 !== undefined && var16.length > PointLightConstants.field_340 - var15.field_1784.length) {
                            continue;
                        }
                        for (let var19 = 0; var19 < var16.length; var19++) {
                            if (var15.field_1784 === undefined) {
                                var15.field_1784 = new Array<unknown>(1);
                                var15.field_1784[0] = var16[var19];
                            } else {
                                var15.field_1784.push(var16[var19]);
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
                (var15.field_1785.push as ((arg0: typeof var4) => number) & typeof var15.field_1785.push)(var4);
                this.method_1785(var4, var15.field_1754, var15.field_1765);
                var13 = true;
                break;
            }
            if (!var13) {
                const var20 = new Array<{
                    field_1755: number;
                    field_1760: Float32Array;
                    field_1771: unknown;
                    field_1772: unknown;
                    field_1756: unknown;
                    field_1758: unknown;
                    field_1759: unknown;
                    field_1757: unknown;
                    field_1761: unknown;
                    field_1762: unknown;
                    field_1763: unknown;
                    field_1764: unknown;
                }>(0);
                const var21 = new Array<{
                    // 854 obf: bootstrap._nrr
                    bgsound_random: unknown;
                    // 854 obf: bootstrap._nrs
                    bgsound_mindelay: unknown;
                    // 854 obf: bootstrap._nru
                    bgsound_maxdelay: unknown;
                    // 854 obf: bootstrap._nrc
                    field_1760: Float32Array;
                    // 854 obf: bootstrap._nrd
                    field_1771: unknown;
                    // 854 obf: bootstrap._nre
                    field_1772: unknown;
                    // 854 obf: bootstrap._nrg
                    field_1756: unknown;
                    // 854 obf: bootstrap._nrh
                    field_1758: unknown;
                    // 854 obf: bootstrap._nrj
                    field_1759: unknown;
                    // 854 obf: bootstrap._nrk
                    field_1757: unknown;
                    // 854 obf: bootstrap._nrm
                    field_1761: unknown;
                    // 854 obf: bootstrap._nrn
                    field_1762: unknown;
                    // 854 obf: bootstrap._nrp
                    field_1763: unknown;
                    // 854 obf: bootstrap._nrq
                    field_1764: unknown;
                }>(0);
                this.method_1785(var4, var20, var21);
                const var22 = {
                    level: var4.level,
                    field_1745: var4.field_1745,
                    field_1507: var4.field_1507,
                    primaryTextureAtlasID: var7,
                    secondaryTextureAtlasID: var8,
                    field_1741: var6.method_923(),
                    field_1740: var6.method_922(),
                    field_1742: var4.field_1742,
                    field_1581: var4.field_1581,
                    field_1784: var4.field_1784,
                    faceCount: var9,
                    field_1785: [var4],
                    field_1754: var20,
                    field_1765: var21,
                    field_1792: var4.field_1746 ? 1 : 0,
                    field_1793: var4.field_1782 ? 0 : 1
                };
                (var1.push as ((arg0: typeof var22) => number) & typeof var1.push)(var22);
            }
        }
        this.method_1786(var1, arg0);
        this.method_1787(var2, arg0);
    }

    // 854 obf: bootstrap.ml._xfv
    method_1785(
        arg0: {
            // 854 obf: bootstrap._xex
            bgsound: number;
            // 854 obf: bootstrap._xeo
            field_1768: number;
            // 854 obf: bootstrap._xej
            field_1769: number;
            // 854 obf: bootstrap._xep
            field_1770: number;
            // 854 obf: bootstrap._nrd
            field_1771: unknown;
            // 854 obf: bootstrap._nre
            field_1772: unknown;
            // 854 obf: bootstrap._nrg
            field_1756: unknown;
            // 854 obf: bootstrap._nrh
            field_1758: unknown;
            // 854 obf: bootstrap._nrj
            field_1759: unknown;
            // 854 obf: bootstrap._xez
            field_1773: unknown;
            // 854 obf: bootstrap._xfa
            field_1774: unknown;
            // 854 obf: bootstrap._xfb
            field_1775: unknown;
            // 854 obf: bootstrap._xfd
            field_1776: unknown;
            // 854 obf: bootstrap._xff
            field_1777: unknown;
            // 854 obf: bootstrap._nrr
            bgsound_random?: { length: number };
            // 854 obf: bootstrap._nrs
            bgsound_mindelay: unknown;
            // 854 obf: bootstrap._nru
            bgsound_maxdelay: unknown;
            // 854 obf: bootstrap._xfj
            field_1778: unknown;
            // 854 obf: bootstrap._xfk
            field_1779: unknown;
            // 854 obf: bootstrap._xfm
            field_1780: unknown;
            // 854 obf: bootstrap._xfn
            field_1781: unknown;
        },
        arg1: {
            field_1755: number;
            field_1760: Float32Array;
            field_1771: unknown;
            field_1772: unknown;
            field_1756: unknown;
            field_1758: unknown;
            field_1759: unknown;
            field_1757: unknown;
            field_1761: unknown;
            field_1762: unknown;
            field_1763: unknown;
            field_1764: unknown;
        }[],
        arg2: {
            bgsound_random: unknown;
            bgsound_mindelay: unknown;
            bgsound_maxdelay: unknown;
            field_1760: Float32Array;
            field_1771: unknown;
            field_1772: unknown;
            field_1756: unknown;
            field_1758: unknown;
            field_1759: unknown;
            field_1757: unknown;
            field_1761: unknown;
            field_1762: unknown;
            field_1763: unknown;
            field_1764: unknown;
        }[]
    ): void {
        if (arg0.bgsound >= 0) {
            const var1: Float32Array = vec3.create();
            var1[0] = arg0.field_1768;
            var1[1] = arg0.field_1769;
            var1[2] = arg0.field_1770;
            const var2 = {
                field_1755: arg0.bgsound,
                field_1760: var1,
                field_1771: arg0.field_1771,
                field_1772: arg0.field_1772,
                field_1756: arg0.field_1756,
                field_1758: arg0.field_1758,
                field_1759: arg0.field_1759,
                field_1757: arg0.field_1773,
                field_1761: arg0.field_1774,
                field_1762: arg0.field_1775,
                field_1763: arg0.field_1776,
                field_1764: arg0.field_1777
            };
            arg1.push(var2);
        }
        if (arg0.bgsound_random !== undefined && arg0.bgsound_random.length > 0) {
            const var3: Float32Array = vec3.create();
            var3[0] = arg0.field_1768;
            var3[1] = arg0.field_1769;
            var3[2] = arg0.field_1770;
            const var4 = {
                bgsound_random: arg0.bgsound_random,
                bgsound_mindelay: arg0.bgsound_mindelay,
                bgsound_maxdelay: arg0.bgsound_maxdelay,
                field_1760: var3,
                field_1771: arg0.field_1771,
                field_1772: arg0.field_1772,
                field_1756: arg0.field_1756,
                field_1758: arg0.field_1758,
                field_1759: arg0.field_1759,
                field_1757: arg0.field_1773,
                field_1761: arg0.field_1778,
                field_1762: arg0.field_1779,
                field_1763: arg0.field_1780,
                field_1764: arg0.field_1781
            };
            arg2.push(var4);
        }
    }

    // 854 obf: bootstrap.ml._xfw
    method_1786(
        arg0: {
            field_1785: {
                field_1786: unknown;
                level: number;
                field_1787: number;
                field_1788: number;
                angle: number;
                field_1580: number;
                inRemoveRoofArea: unknown;
                field_1782: boolean;
                field_1703: number;
                field_1704: unknown;
                field_1699: boolean;
                hillChangeMode: number;
                contourHeights: unknown;
                field_1789: number;
                field_1769: number;
                field_1790: number;
                field_1791: number;
                field_1745: unknown;
                field_1507: number;
                field_1582: unknown;
                field_1748: unknown;
                field_1749: unknown;
                locationWidth: number;
                locationLength: number;
                field_1746: unknown;
                field_1695: number;
                field_1581: unknown;
            }[];
            field_1742: unknown;
            field_1581: unknown;
            field_1784: unknown[];
            field_1754: {
                field_1755: number;
                field_1760: Float32Array;
                field_1771: unknown;
                field_1772: unknown;
                field_1756: unknown;
                field_1758: unknown;
                field_1759: unknown;
                field_1757: unknown;
                field_1761: unknown;
                field_1762: unknown;
                field_1763: unknown;
                field_1764: unknown;
            }[];
            field_1765: {
                bgsound_random: unknown;
                bgsound_mindelay: unknown;
                bgsound_maxdelay: unknown;
                field_1760: Float32Array;
                field_1771: unknown;
                field_1772: unknown;
                field_1756: unknown;
                field_1758: unknown;
                field_1759: unknown;
                field_1757: unknown;
                field_1761: unknown;
                field_1762: unknown;
                field_1763: unknown;
                field_1764: unknown;
            }[];
        }[],
        arg1: {
            // 854 obf: bootstrap._jdc
            getPos: () => unknown;

            // 854 obf: bootstrap._jda
            setPos: (arg0: unknown) => void;

            // 854 obf: bootstrap._ghz
            method_149: (arg0: unknown) => void;

            // 854 obf: bootstrap._gib
            method_151: (arg0: unknown) => void;

            // 854 obf: bootstrap._jdl
            method_152: (arg0: unknown) => void;

            // 854 obf: bootstrap._jdv
            method_61: (arg0: unknown) => void;

            // 854 obf: bootstrap._jdn
            method_153: (arg0: number) => void;

            // 854 obf: bootstrap._jeb
            pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
        }
    ): void {
        const var1 = arg1.getPos();
        arg1.setPos((var1 as number) + 2);
        let var2 = 0;
        for (let var3 = 0; var3 < arg0.length; var3++) {
            const var4 = arg0[var3];
            const var5 = new Array<ModelRT7>(var4.field_1785.length);
            const var6 = new Array<{
                // 854 obf: bootstrap._hbg
                field_1746: boolean;
                // 854 obf: bootstrap._zy
                field_1695: number;
                // 854 obf: bootstrap._dts
                field_1580: number;
                // 854 obf: bootstrap._dtu
                angle: number;
                // 854 obf: bootstrap._dtw
                field_1581: unknown;
                // 854 obf: bootstrap._nsb
                field_1744: boolean;
                // 854 obf: bootstrap._nrv
                field_918: number;
                // 854 obf: bootstrap.level
                level: number;
                // 854 obf: bootstrap._nrw
                field_1745: unknown;
                // 854 obf: bootstrap._fso
                field_1507: number;
                // 854 obf: bootstrap._dty
                field_1582: unknown;
                // 854 obf: bootstrap._hxk
                field_1748: unknown;
                // 854 obf: bootstrap._hxl
                field_1749: unknown;
                // 854 obf: bootstrap._gxs
                field_48: {
                    method_63: (arg0: {
                        // 854 obf: bootstrap._jdc
                        getPos: () => unknown;

                        // 854 obf: bootstrap._jda
                        setPos: (arg0: unknown) => void;

                        // 854 obf: bootstrap._ghz
                        method_149: (arg0: unknown) => void;

                        // 854 obf: bootstrap._gib
                        method_151: (arg0: unknown) => void;

                        // 854 obf: bootstrap._jdl
                        method_152: (arg0: unknown) => void;

                        // 854 obf: bootstrap._jdv
                        method_61: (arg0: unknown) => void;

                        // 854 obf: bootstrap._jdn
                        method_153: (arg0: number) => void;

                        // 854 obf: bootstrap._jeb
                        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
                    }) => void;
                };
                // 854 obf: bootstrap._nrz
                field_1747: Float32Array;
                // 854 obf: bootstrap._xfy
                field_1794: number;
                // 854 obf: bootstrap._xfz
                field_1795: number;
            }>(var4.field_1785.length);
            let var7 = 0;
            for (let var8 = 0; var8 < var4.field_1785.length; var8++) {
                const var9 = var4.field_1785[var8];
                if (var9.field_1786) {
                    var5.length--;
                    var6.length--;
                    var7++;
                    continue;
                }
                const var10 = this.field_1797[(this.method_1784 as ((arg0: typeof var9) => number) & typeof this.method_1784)(var9)];
                const var11 = var9.level + 1;
                const var12 =
                    var11 |
                    (var9.field_1787 << 3) |
                    (var9.field_1788 << 9) |
                    (var9.angle << 15) |
                    (var9.field_1580 << 17) |
                    ((var9.inRemoveRoofArea ? 1 : 0) << 22) |
                    ((var9.field_1782 ? 1 : 0) << 23);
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
                    LocShape.method_1565 as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3: boolean,
                        arg4: typeof field_5443
                    ) => ReturnType<typeof LocShape.method_1565>) &
                        typeof LocShape.method_1565
                )(var9.field_1580, var9.angle, var9.field_1703, var9.field_1704 as boolean, field_5443);
                if ((field_5443 as typeof field_5443 & { field_1584: number }).field_1584 !== (var9.angle * Math.PI) / 2) {
                    var13.rotate(
                        quat4.method_705(field_5446, (field_5443 as typeof field_5443 & { field_1584: number }).field_1584, field_5444),
                        true
                    );
                } else if (var9.angle !== 0) {
                    var13.zoneAngle(var9.angle, true);
                }

                if (var9.field_1699 === false && var9.hillChangeMode !== HillChange.field_882 && var9.contourHeights !== undefined) {
                    (this.method_1788 as ((arg0: typeof var9, arg1: typeof var13, arg2: number) => void) & typeof this.method_1788)(
                        var9,
                        var13,
                        0
                    );
                }
                field_5445[0] = var9.field_1789 + (field_5443 as typeof field_5443 & { field_1585: number }).field_1585;
                field_5445[1] = var9.field_1769 + var9.field_1790;
                field_5445[2] = var9.field_1791 + (field_5443 as typeof field_5443 & { field_1586: number }).field_1586;
                var13.translate(field_5445);
                var5[var8 - var7] = var13;
                (var6[var8 - var7] as
                    | {
                          // 854 obf: bootstrap._hbg
                          field_1746: boolean;
                          // 854 obf: bootstrap._zy
                          field_1695: number;
                          // 854 obf: bootstrap._dts
                          field_1580: number;
                          // 854 obf: bootstrap._dtu
                          angle: number;
                          // 854 obf: bootstrap._dtw
                          field_1581: unknown;
                          // 854 obf: bootstrap._nsb
                          field_1744: boolean;
                          // 854 obf: bootstrap._nrv
                          field_918: number;
                          // 854 obf: bootstrap.level
                          level: number;
                          // 854 obf: bootstrap._nrw
                          field_1745: unknown;
                          // 854 obf: bootstrap._fso
                          field_1507: number;
                          // 854 obf: bootstrap._dty
                          field_1582: unknown;
                          // 854 obf: bootstrap._hxk
                          field_1748: unknown;
                          // 854 obf: bootstrap._hxl
                          field_1749: unknown;
                          // 854 obf: bootstrap._gxs
                          field_48: {
                              method_63: (arg0: {
                                  // 854 obf: bootstrap._jdc
                                  getPos: () => unknown;

                                  // 854 obf: bootstrap._jda
                                  setPos: (arg0: unknown) => void;

                                  // 854 obf: bootstrap._ghz
                                  method_149: (arg0: unknown) => void;

                                  // 854 obf: bootstrap._gib
                                  method_151: (arg0: unknown) => void;

                                  // 854 obf: bootstrap._jdl
                                  method_152: (arg0: unknown) => void;

                                  // 854 obf: bootstrap._jdv
                                  method_61: (arg0: unknown) => void;

                                  // 854 obf: bootstrap._jdn
                                  method_153: (arg0: number) => void;

                                  // 854 obf: bootstrap._jeb
                                  pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
                              }) => void;
                          };
                          // 854 obf: bootstrap._nrz
                          field_1747: Float32Array;
                          // 854 obf: bootstrap._xfy
                          field_1794: number;
                          // 854 obf: bootstrap._xfz
                          field_1795: number;
                      }
                    | {
                          field_918: number;
                          level: number;
                          field_1745: unknown;
                          field_1507: number;
                          field_1582: unknown;
                          field_1748: unknown;
                          field_1749: unknown;
                          field_48: {
                              method_63: (arg0: {
                                  // 854 obf: bootstrap._jdc
                                  getPos: () => unknown;

                                  // 854 obf: bootstrap._jda
                                  setPos: (arg0: unknown) => void;

                                  // 854 obf: bootstrap._ghz
                                  method_149: (arg0: unknown) => void;

                                  // 854 obf: bootstrap._gib
                                  method_151: (arg0: unknown) => void;

                                  // 854 obf: bootstrap._jdl
                                  method_152: (arg0: unknown) => void;

                                  // 854 obf: bootstrap._jdv
                                  method_61: (arg0: unknown) => void;

                                  // 854 obf: bootstrap._jdn
                                  method_153: (arg0: number) => void;

                                  // 854 obf: bootstrap._jeb
                                  pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
                              }) => void;
                          };
                          field_1747: Float32Array<ArrayBufferLike>;
                          field_1794: number;
                          field_1795: number;
                      }) = {
                    field_918: var12,
                    level: var9.level,
                    field_1745: var9.field_1745,
                    field_1507: var9.field_1507,
                    field_1582: var9.field_1582,
                    field_1748: var9.field_1748,
                    field_1749: var9.field_1749,
                    field_48: (
                        var13.method_89() as {
                            serialize: () => {
                                method_63: (arg0: {
                                    // 854 obf: bootstrap._jdc
                                    getPos: () => unknown;

                                    // 854 obf: bootstrap._jda
                                    setPos: (arg0: unknown) => void;

                                    // 854 obf: bootstrap._ghz
                                    method_149: (arg0: unknown) => void;

                                    // 854 obf: bootstrap._gib
                                    method_151: (arg0: unknown) => void;

                                    // 854 obf: bootstrap._jdl
                                    method_152: (arg0: unknown) => void;

                                    // 854 obf: bootstrap._jdv
                                    method_61: (arg0: unknown) => void;

                                    // 854 obf: bootstrap._jdn
                                    method_153: (arg0: number) => void;

                                    // 854 obf: bootstrap._jeb
                                    pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
                                }) => void;
                            };
                        }
                    ).serialize(),
                    field_1747: (vec3.create as ((arg0: typeof field_5445) => Float32Array<ArrayBufferLike>) & typeof vec3.create)(
                        field_5445
                    ),
                    field_1794: var9.locationWidth / MapConstants.field_982,
                    field_1795: var9.locationLength / MapConstants.field_982
                };
                if (var9.field_1746) {
                    var6[var8 - var7].field_1746 = true;
                    var6[var8 - var7].field_1695 = var9.field_1695;
                    var6[var8 - var7].field_1580 = var9.field_1580;
                    var6[var8 - var7].angle = var9.angle;
                    var6[var8 - var7].field_1581 = var9.field_1581;
                }
                if (!var9.field_1782) {
                    var6[var8 - var7].field_1744 = true;
                }
            }
            if (var5.length === 0) {
                continue;
            }
            const var14 = new ModelRT7(undefined, undefined, undefined, undefined, undefined, var5);
            arg1.method_149(var14.method_923() ? 1 : 0);
            arg1.method_149(var14.method_922() ? 1 : 0);
            arg1.method_149(var4.field_1742 ? 1 : 0);
            arg1.method_149(var4.field_1581 ? 1 : 0);
            if (var4.field_1784 !== undefined) {
                arg1.method_151(var4.field_1784.length);
                for (let var15 = 0; var15 < var4.field_1784.length; var15++) {
                    arg1.method_151(var4.field_1784[var15]);
                }
            } else {
                arg1.method_151(0);
            }
            arg1.method_151(var4.field_1754.length);
            for (let var16 = 0; var16 < var4.field_1754.length; var16++) {
                const var17:
                    | {
                          // 854 obf: bootstrap._nrb
                          field_1755: unknown;
                          // 854 obf: bootstrap._nrc
                          field_1760: unknown[];
                          // 854 obf: bootstrap._nrd
                          field_1771: unknown;
                          // 854 obf: bootstrap._nre
                          field_1772: unknown;
                          // 854 obf: bootstrap._nrg
                          field_1756: unknown;
                          // 854 obf: bootstrap._nrh
                          field_1758: unknown;
                          // 854 obf: bootstrap._nrj
                          field_1759: unknown;
                          // 854 obf: bootstrap._nrk
                          field_1757: unknown;
                          // 854 obf: bootstrap._nrm
                          field_1761: unknown;
                          // 854 obf: bootstrap._nrn
                          field_1762: unknown;
                          // 854 obf: bootstrap._nrp
                          field_1763: unknown;
                          // 854 obf: bootstrap._nrq
                          field_1764: unknown;
                          // 854 obf: bootstrap._nrr
                          bgsound_random: unknown[];
                          // 854 obf: bootstrap._nrs
                          bgsound_mindelay: unknown;
                          // 854 obf: bootstrap._nru
                          bgsound_maxdelay: unknown;
                      }
                    | {
                          field_1755: number;
                          field_1760: Float32Array;
                          field_1771: unknown;
                          field_1772: unknown;
                          field_1756: unknown;
                          field_1758: unknown;
                          field_1759: unknown;
                          field_1757: unknown;
                          field_1761: unknown;
                          field_1762: unknown;
                          field_1763: unknown;
                          field_1764: unknown;
                      }
                    | {
                          bgsound_random: unknown;
                          bgsound_mindelay: unknown;
                          bgsound_maxdelay: unknown;
                          field_1760: Float32Array;
                          field_1771: unknown;
                          field_1772: unknown;
                          field_1756: unknown;
                          field_1758: unknown;
                          field_1759: unknown;
                          field_1757: unknown;
                          field_1761: unknown;
                          field_1762: unknown;
                          field_1763: unknown;
                          field_1764: unknown;
                      } = var4.field_1754[var16];
                arg1.method_151(var17.field_1755);
                arg1.method_152(var17.field_1760[0]);
                arg1.method_152(var17.field_1760[1]);
                arg1.method_152(var17.field_1760[2]);
                arg1.method_151(var17.field_1771);
                arg1.method_151(var17.field_1772);
                arg1.method_151(var17.field_1756);
                arg1.method_151(var17.field_1758);
                arg1.method_151(var17.field_1759);
                arg1.method_149(var17.field_1757);
                arg1.method_149(var17.field_1761);
                arg1.method_151(var17.field_1762);
                arg1.method_151(var17.field_1763);
                arg1.method_61(var17.field_1764);
            }
            arg1.method_151(var4.field_1765.length);
            for (let var18 = 0; var18 < var4.field_1765.length; var18++) {
                const var19:
                    | {
                          // 854 obf: bootstrap._nrb
                          field_1755: unknown;
                          // 854 obf: bootstrap._nrc
                          field_1760: unknown[];
                          // 854 obf: bootstrap._nrd
                          field_1771: unknown;
                          // 854 obf: bootstrap._nre
                          field_1772: unknown;
                          // 854 obf: bootstrap._nrg
                          field_1756: unknown;
                          // 854 obf: bootstrap._nrh
                          field_1758: unknown;
                          // 854 obf: bootstrap._nrj
                          field_1759: unknown;
                          // 854 obf: bootstrap._nrk
                          field_1757: unknown;
                          // 854 obf: bootstrap._nrm
                          field_1761: unknown;
                          // 854 obf: bootstrap._nrn
                          field_1762: unknown;
                          // 854 obf: bootstrap._nrp
                          field_1763: unknown;
                          // 854 obf: bootstrap._nrq
                          field_1764: unknown;
                          // 854 obf: bootstrap._nrr
                          bgsound_random: unknown[];
                          // 854 obf: bootstrap._nrs
                          bgsound_mindelay: unknown;
                          // 854 obf: bootstrap._nru
                          bgsound_maxdelay: unknown;
                      }
                    | {
                          field_1755: number;
                          field_1760: Float32Array;
                          field_1771: unknown;
                          field_1772: unknown;
                          field_1756: unknown;
                          field_1758: unknown;
                          field_1759: unknown;
                          field_1757: unknown;
                          field_1761: unknown;
                          field_1762: unknown;
                          field_1763: unknown;
                          field_1764: unknown;
                      }
                    | {
                          bgsound_random: unknown;
                          bgsound_mindelay: unknown;
                          bgsound_maxdelay: unknown;
                          field_1760: Float32Array;
                          field_1771: unknown;
                          field_1772: unknown;
                          field_1756: unknown;
                          field_1758: unknown;
                          field_1759: unknown;
                          field_1757: unknown;
                          field_1761: unknown;
                          field_1762: unknown;
                          field_1763: unknown;
                          field_1764: unknown;
                      } = var4.field_1765[var18];
                arg1.method_149((var19.bgsound_random as { length: unknown }).length);
                for (let var20 = 0; var20 < (var19.bgsound_random as { length: number }).length; var20++) {
                    arg1.method_151((var19.bgsound_random as unknown[])[var20]);
                }
                arg1.method_152(var19.bgsound_mindelay);
                arg1.method_152(var19.bgsound_maxdelay);
                arg1.method_152(var19.field_1760[0]);
                arg1.method_152(var19.field_1760[1]);
                arg1.method_152(var19.field_1760[2]);
                arg1.method_151(var19.field_1771);
                arg1.method_151(var19.field_1772);
                arg1.method_151(var19.field_1756);
                arg1.method_151(var19.field_1758);
                arg1.method_151(var19.field_1759);
                arg1.method_149(var19.field_1757);
                arg1.method_149(var19.field_1761);
                arg1.method_151(var19.field_1762);
                arg1.method_151(var19.field_1763);
                arg1.method_61(var19.field_1764);
            }
            arg1.method_151(var6.length);
            for (let var21 = 0; var21 < var6.length; var21++) {
                const var22 = var6[var21];
                arg1.method_153(var22.field_918);
                arg1.method_149(var22.level);
                arg1.method_149(var22.field_1745);
                arg1.method_149(var22.field_1507 === undefined ? -1 : var22.field_1507);
                arg1.method_151(var22.field_1582);
                arg1.method_151(var22.field_1748);
                arg1.method_151(var22.field_1749);
                var22.field_48.method_63(arg1);
                arg1.method_151(var22.field_1747[0]);
                arg1.method_151(var22.field_1747[1]);
                arg1.method_151(var22.field_1747[2]);
                arg1.method_149(var22.field_1794);
                arg1.method_149(var22.field_1795);
                if (var22.field_1746) {
                    arg1.method_149(1);
                    arg1.method_153(var22.field_1695);
                    arg1.method_149(var22.field_1580);
                    arg1.method_149(var22.angle);
                    arg1.method_149(var22.field_1581 ? 1 : 0);
                } else {
                    arg1.method_149(0);
                }
                if (var22.field_1744) {
                    arg1.method_149(1);
                } else {
                    arg1.method_149(0);
                }
            }
            var14.method_63(arg1);
            var2++;
            for (let var23 = 0; var23 < var5.length; var23++) {
                var5[var23].method_302();
            }
            var14.method_302();
        }
        const var24 = arg1.getPos();
        arg1.setPos(var1);
        arg1.method_151(var2);
        arg1.setPos(var24);
    }

    // 854 obf: bootstrap.ml._xgb
    method_1787(
        arg0: {
            field_1699: boolean;
            hillChangeMode: number;
            contourHeights: unknown;
            angle: number;
            level: number;
            field_1507: number;
            field_1695: number;
            field_1581: unknown;
            field_1580: number;
            field_1698: unknown;
            field_1703: unknown;
            field_1704: unknown;
            field_1748: unknown;
            field_1749: unknown;
            field_1716: unknown;
            field_1784: unknown[];
        }[],
        arg1: {
            method_151: (arg0: unknown) => void;
            method_149: (arg0: unknown) => void;
            method_153: (arg0: number) => void;

            // 854 obf: bootstrap._jdv
            method_61: (arg0: number) => void;

            // 854 obf: bootstrap._jeb
            pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
        }
    ): void {
        arg1.method_151(arg0.length);
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0[var1];
            let var3 = this.field_1797[this.method_1784(var2)];
            var3 = new (
                ModelRT7 as (new (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined, arg4: typeof var3) => ModelRT7) &
                    typeof ModelRT7
            )(undefined, undefined, undefined, undefined, var3);
            if (var2.field_1699 === false && var2.hillChangeMode !== HillChange.field_882 && var2.contourHeights !== undefined) {
                (this.method_1788 as ((arg0: typeof var2, arg1: typeof var3, arg2: number) => void) & typeof this.method_1788)(
                    var2,
                    var3,
                    var2.angle
                );
            }
            arg1.method_149(var2.level);
            arg1.method_149(var2.field_1507 === undefined ? -1 : var2.field_1507);
            arg1.method_153(var2.field_1695);
            arg1.method_149(var2.field_1581 ? 1 : 0);
            arg1.method_149(var2.field_1580);
            arg1.method_149(var2.angle);
            arg1.method_149(var2.field_1698 ? 1 : 0);
            arg1.method_151(var2.field_1703);
            arg1.method_149(var2.field_1704 ? 1 : 0);
            arg1.method_151(var2.field_1748);
            arg1.method_151(var2.field_1749);
            arg1.method_149(var2.field_1716);
            if (var2.field_1784 !== undefined) {
                arg1.method_149(var2.field_1784.length);
                for (let var4 = 0; var4 < var2.field_1784.length; var4++) {
                    arg1.method_151(var2.field_1784[var4]);
                }
            } else {
                arg1.method_149(0);
            }
            var3.method_63(arg1);
            var3.method_302();
        }
    }

    // 854 obf: bootstrap.ml._xgc
    method_1788(
        arg0: {
            // 854 obf: bootstrap._hwf
            locationWidth: number;
            // 854 obf: bootstrap._hwg
            locationLength: number;
            // 854 obf: bootstrap._hwb
            contourHeights: { floorHeights: number[][]; ceilingHeights: number[][] };
            // 854 obf: bootstrap._xej
            field_1769: number;
            // 854 obf: bootstrap._hwh
            hillChangeMode: number;
            // 854 obf: bootstrap._hwj
            hillChangeValue: number;
        },
        arg1: ModelRT7,
        arg2: number
    ): void {
        const method_7826 = (arg0_2: number, arg1: number) => {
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
                return arg0.contourHeights.floorHeights[var6][var7] - arg0.field_1769;
            }

            if (var8 === 0) {
                const var10 = arg0.contourHeights.floorHeights[var6][var7];
                const var11 = arg0.contourHeights.floorHeights[var6][var7 + 1];
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_1769;
            } else if (var9 === 0) {
                return (
                    (arg0.contourHeights.floorHeights[var6][var7] * (var5 - var8) +
                        arg0.contourHeights.floorHeights[var6 + 1][var7] * var8) /
                        var5 -
                    arg0.field_1769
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
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_1769;
            }
        };

        const method_7827 = (arg0_2: number, arg1: number) => {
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
                return arg0.contourHeights.ceilingHeights[var6][var7] - arg0.field_1769;
            }

            if (var8 === 0) {
                const var10 = arg0.contourHeights.ceilingHeights[var6][var7];
                const var11 = arg0.contourHeights.ceilingHeights[var6][var7 + 1];
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_1769;
            } else if (var9 === 0) {
                return (
                    (arg0.contourHeights.ceilingHeights[var6][var7] * (var5 - var8) +
                        arg0.contourHeights.ceilingHeights[var6 + 1][var7] * var8) /
                        var5 -
                    arg0.field_1769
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
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_1769;
            }
        };
        if (arg0.hillChangeMode === HillChange.field_885) {
            const var3 = (arg0.hillChangeValue & 255) * 4;
            const var4 = ((arg0.hillChangeValue >> 8) & 255) * 4;
            const var5 = ((arg0.hillChangeValue >> 16) & 255) << 2;
            const var6 = ((arg0.hillChangeValue >> 24) & 255) << 2;
            const var7 = arg1.method_921(var3, var4, var5, var6, method_7826);
            if (var7 !== undefined) {
                arg1.transform(var7);
            }
        } else {
            arg1.method_753(arg0.hillChangeMode, arg0.hillChangeValue, method_7826, method_7827 as (arg0: number, arg1: number) => number);
        }
    }

    // 854 obf: bootstrap.ml.tidyup
    tidyup(): void {
        for (const var1 in this.field_1797) {
            const var2 = this.field_1797[var1];
            if (var2 !== undefined) {
                var2.method_302();
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
