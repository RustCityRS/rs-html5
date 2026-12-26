import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { MapConstants } from '../../../../constants/MapConstants';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { class_22 } from '../../../../unidentified/class_22';
import { CoordGrid } from '../../../shared/movement/CoordGrid';
import { Js5Archive } from '../../config/Js5Archive';

// Candidate method: _guw = calculateBounds
// Candidate method: _veb = containsCoord
// Candidate method: _vee = getDisplayCoord

// 789 obf: bootstrap.gv
export class WorldMapAreaMetadata {
    // 789 obf: bootstrap.gv._bk
    js5ResourceProvider!: {
        method_131: (arg0: unknown) => { method_1165: (arg0: string) => unknown };
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => { getData: () => unknown };
    };
    // 789 obf: bootstrap.gv._hc
    myID: number;
    // 789 obf: bootstrap.gv._vbj
    private field_1842: string | null;
    // 789 obf: bootstrap.gv._vk
    field_1843: string | null;
    // 789 obf: bootstrap.gv._vbl
    private field_1844:
        | {
              level: number;
              field_1845: number;
              field_1846: number;
              field_1847: number;
              field_1848: number;
              field_1849: number;
              field_1850: number;
              field_1851: number;
              field_1852: number;
          }[]
        | null;
    // 789 obf: bootstrap.gv._vbn
    private field_1853:
        | {
              field_1854: number;
              field_1855: number;
              field_1856: number;
              field_1857: number;
              field_1858: number;
              field_1859: number;
              field_1860: number;
          }[]
        | null;
    // 789 obf: bootstrap.gv._vbo
    private field_1861:
        | {
              field_1854: number;
              field_1855: number;
              field_1856: number;
              field_1857: number;
              field_1862: number;
              field_1863: number;
              field_1858: number;
              field_1859: number;
              field_1860: number;
              field_1864: number;
              field_1865: number;
          }[]
        | null;
    // 789 obf: bootstrap.gv._iik
    field_1838: number[][][] | null;
    // 789 obf: bootstrap.gv._vbq
    private field_1866: { texture: Texture2D } | null;
    // 789 obf: bootstrap.gv._vbs
    private field_1867: number;
    // 789 obf: bootstrap.gv._vbu
    private field_1868: number;
    // 789 obf: bootstrap.gv.origin
    private origin: CoordGrid | null;
    // 789 obf: bootstrap.gv._vbv
    private field_1869: number;
    // 789 obf: bootstrap.gv._vbw
    private field_1870: boolean;
    // 789 obf: bootstrap.gv._vby
    private field_1871: number;
    // 789 obf: bootstrap.gv._vca
    private readonly field_1872: { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number };
    // 789 obf: bootstrap.gv._bpj
    patchOrigin: { x: number; field_118: number };
    // 789 obf: bootstrap.gv._vcc
    private readonly field_1873: { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number };
    // 789 obf: bootstrap.gv._vcd
    private readonly field_1874: { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number };

    // 789 obf: bootstrap.gv.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._wau
        field_1837?: Packet;
        // 789 obf: bootstrap._iik
        field_1838?: { method_46: () => number; g1: () => number };
        // 789 obf: bootstrap._hc
        myID?: number;
        // 789 obf: bootstrap._bk
        js5ResourceProvider?: unknown;
        // 789 obf: bootstrap._iis
        field_1839?: number;
        // 789 obf: bootstrap._iiu
        field_1840?: number;
        // 789 obf: bootstrap._iiw
        field_1841?: number;
    }) {
        this.myID = -1;
        this.field_1842 = null;
        this.field_1843 = null;
        this.field_1844 = null;
        this.field_1853 = null;
        this.field_1861 = null;
        this.field_1838 = null;
        this.field_1866 = null;
        this.field_1867 = 1;
        this.field_1868 = 1;
        this.origin = null;
        this.field_1869 = 255;
        this.field_1870 = true;
        this.field_1871 = -1;
        this.field_1872 = {
            displayMinX: MapConstants.field_108,
            displayMaxX: 0,
            displayMinZ: MapConstants.field_109,
            displayMaxZ: 0
        };
        this.patchOrigin = {
            x: 0,
            field_118: 0
        };
        this.field_1873 = {
            displayMinX: MapConstants.field_106,
            displayMaxX: 0,
            displayMinZ: MapConstants.field_107,
            displayMaxZ: 0
        };
        this.field_1874 = {
            displayMinX: MapConstants.field_108,
            displayMaxX: 0,
            displayMinZ: MapConstants.field_109,
            displayMaxZ: 0
        };
        this.method_27(arg0);
    }

    // 789 obf: bootstrap.gv._bi
    method_27(arg0: {
        // 789 obf: bootstrap._wau
        field_1837?: Packet;
        // 789 obf: bootstrap._iik
        field_1838?: { method_46: () => number; g1: () => number };
        // 789 obf: bootstrap._hc
        myID?: number;
        // 789 obf: bootstrap._bk
        js5ResourceProvider?: unknown;
        // 789 obf: bootstrap._iis
        field_1839?: number;
        // 789 obf: bootstrap._iiu
        field_1840?: number;
        // 789 obf: bootstrap._iiw
        field_1841?: number;
    }): void {
        if (arg0.field_1837 !== undefined && arg0.field_1838 !== undefined && arg0.myID !== undefined && arg0.js5ResourceProvider !== undefined) {
            this.js5ResourceProvider = arg0.js5ResourceProvider as {
                method_131: (arg0: unknown) => { method_1165: (arg0: string) => unknown };
                getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => { getData: () => unknown };
            };
            this.myID = arg0.myID;
            this.field_1842 = arg0.field_1837.method_305();
            this.field_1843 = arg0.field_1837.method_305();
            this.origin = new CoordGrid(arg0.field_1837.g4());
            const var1 = arg0.field_1837.g4s();
            if (var1 !== -1) {
                this.field_1869 = var1;
            }
            this.field_1870 = arg0.field_1837.g1() === 1;
            this.field_1871 = arg0.field_1837.g1();
            arg0.field_1837.g1();
            const var2 = arg0.field_1837.g1();
            this.field_1844 = new Array<{
                level: number;
                field_1845: number;
                field_1846: number;
                field_1847: number;
                field_1848: number;
                field_1849: number;
                field_1850: number;
                field_1851: number;
                field_1852: number;
            }>(var2);
            for (let var3 = 0; var3 < var2; var3++) {
                this.field_1844[var3] = {
                    level: arg0.field_1837.g1(),
                    field_1845: arg0.field_1837.method_46(),
                    field_1846: arg0.field_1837.method_46(),
                    field_1847: arg0.field_1837.method_46(),
                    field_1848: arg0.field_1837.method_46(),
                    field_1849: arg0.field_1837.method_46(),
                    field_1850: arg0.field_1837.method_46(),
                    field_1851: arg0.field_1837.method_46(),
                    field_1852: arg0.field_1837.method_46()
                };
            }
            const var4 = arg0.field_1838.method_46();
            this.field_1853 = new Array<{
                field_1854: number;
                field_1855: number;
                field_1856: number;
                field_1857: number;
                field_1858: number;
                field_1859: number;
                field_1860: number;
            }>(var4);
            for (let var5 = 0; var5 < var4; var5++) {
                this.field_1853[var5] = {
                    field_1854: arg0.field_1838.g1(),
                    field_1855: arg0.field_1838.g1(),
                    field_1856: arg0.field_1838.method_46(),
                    field_1857: arg0.field_1838.method_46(),
                    field_1858: arg0.field_1838.g1(),
                    field_1859: arg0.field_1838.method_46(),
                    field_1860: arg0.field_1838.method_46()
                };
            }
            const var6 = arg0.field_1838.method_46();
            this.field_1861 = new Array<{
                field_1854: number;
                field_1855: number;
                field_1856: number;
                field_1857: number;
                field_1862: number;
                field_1863: number;
                field_1858: number;
                field_1859: number;
                field_1860: number;
                field_1864: number;
                field_1865: number;
            }>(var6);
            for (let var7 = 0; var7 < var6; var7++) {
                this.field_1861[var7] = {
                    field_1854: arg0.field_1838.g1(),
                    field_1855: arg0.field_1838.g1(),
                    field_1856: arg0.field_1838.method_46(),
                    field_1857: arg0.field_1838.method_46(),
                    field_1862: arg0.field_1838.g1(),
                    field_1863: arg0.field_1838.g1(),
                    field_1858: arg0.field_1838.g1(),
                    field_1859: arg0.field_1838.method_46(),
                    field_1860: arg0.field_1838.method_46(),
                    field_1864: arg0.field_1838.g1(),
                    field_1865: arg0.field_1838.g1()
                };
            }
            this.field_1867 = arg0.field_1838.g1();
            this.field_1868 = arg0.field_1838.g1();
            this.method_1850();
        } else if (arg0.field_1839 !== undefined && arg0.field_1840 !== undefined && arg0.field_1841 !== undefined) {
            this.myID = -1;
            this.field_1842 = 'dummyarea';
            this.field_1843 = 'Dummy Area';
            this.origin = new CoordGrid(0, arg0.field_1839, arg0.field_1840);
            this.field_1869 = 255;
            this.field_1870 = false;
            this.field_1871 = 0;
            this.field_1844 = new Array<{
                level: number;
                field_1845: number;
                field_1846: number;
                field_1847: number;
                field_1848: number;
                field_1849: number;
                field_1850: number;
                field_1851: number;
                field_1852: number;
            }>(1);
            this.field_1844[0] = {
                level: 0,
                field_1845: arg0.field_1839 - arg0.field_1841 / 2,
                field_1846: arg0.field_1840 - arg0.field_1841 / 2,
                field_1847: arg0.field_1839 + arg0.field_1841 / 2,
                field_1848: arg0.field_1840 + arg0.field_1841 / 2,
                field_1849: arg0.field_1839 - arg0.field_1841 / 2,
                field_1850: arg0.field_1840 - arg0.field_1841 / 2,
                field_1851: arg0.field_1839 + arg0.field_1841 / 2,
                field_1852: arg0.field_1840 + arg0.field_1841 / 2
            };
            this.field_1853 = new Array<{
                field_1854: number;
                field_1855: number;
                field_1856: number;
                field_1857: number;
                field_1858: number;
                field_1859: number;
                field_1860: number;
            }>(0);
            this.field_1861 = new Array<{
                field_1854: number;
                field_1855: number;
                field_1856: number;
                field_1857: number;
                field_1862: number;
                field_1863: number;
                field_1858: number;
                field_1859: number;
                field_1860: number;
                field_1864: number;
                field_1865: number;
            }>(0);
            this.field_1867 = 1;
            this.field_1868 = 1;
            this.method_1850();
        } else {
            throw new Error('1286 ');
        }
    }

    // 789 obf: bootstrap.gv._vdl
    method_1851(): number {
        return this.myID;
    }

    // 789 obf: bootstrap.gv._vdm
    method_1852(): string | null {
        return this.field_1842;
    }

    // 789 obf: bootstrap.gv._wg
    method_1853(): string | null {
        return this.field_1843;
    }

    // 789 obf: bootstrap.gv._vdo
    method_1854(): CoordGrid | null {
        return this.origin;
    }

    // 789 obf: bootstrap.gv._vdq
    method_1855(): number {
        return this.field_1869;
    }

    // 789 obf: bootstrap.gv._vdr
    method_1856(): boolean {
        return this.field_1870;
    }

    // 789 obf: bootstrap.gv._vds
    method_1857(): number {
        return this.field_1871;
    }

    // 789 obf: bootstrap.gv._nnd
    getBounds(arg0?: boolean): unknown {
        if (arg0 !== undefined && arg0 === true && (this.field_1853!.length !== 0 || this.field_1861!.length !== 0)) {
            return this.field_1874;
        } else {
            return this.field_1872;
        }
    }

    // 789 obf: bootstrap.gv._pvh
    method_529(): unknown {
        return this.patchOrigin;
    }

    // 789 obf: bootstrap.gv._vdt
    method_1858(arg0: unknown): { texture: Texture2D } | null | undefined {
        if (this.myID === -1) {
            return undefined;
        }
        if (this.field_1866 === null) {
            const var1 = this.js5ResourceProvider.method_131(Js5Archive.field_290);
            const var2 = var1.method_1165('compositetexture');
            if (var2 === undefined) {
                return undefined;
            }
            const var3 = this.js5ResourceProvider.getFile(Js5Archive.field_290, var2, this.myID, Js5FetchPriority.field_210);
            if (var3 === null) {
                return null;
            }
            const var4 = (class_22 as ((arg0: { field_1835: unknown; field_1836: false }) => class_22) & typeof class_22)({
                field_1835: var3.getData(),
                field_1836: false
            });
            (this.field_1866 as { texture: Texture2D } | { texture: Texture2D; field_1875: number; field_1876: number } | null) = {
                texture: new (
                    Texture2D as (new (
                        arg0_2: typeof arg0,
                        arg1: number,
                        arg2: number,
                        arg3: Uint8Array<ArrayBufferLike>,
                        arg4: boolean,
                        arg5: boolean,
                        arg6: boolean
                    ) => Texture2D) &
                        typeof Texture2D as (new (
                        arg0_2: typeof arg0,
                        arg1: number,
                        arg2: number,
                        arg3: Uint8Array<ArrayBufferLike> | undefined,
                        arg4: boolean,
                        arg5: boolean,
                        arg6: boolean
                    ) => Texture2D) &
                        (((
                            arg0_2: typeof arg0,
                            arg1: number,
                            arg2: number,
                            arg3: Uint8Array<ArrayBufferLike>,
                            arg4: boolean,
                            arg5: boolean,
                            arg6: boolean
                        ) => Texture2D) &
                            typeof Texture2D) as (new (
                        arg0_2: typeof arg0,
                        arg1: number | undefined,
                        arg2: number | undefined,
                        arg3: Uint8Array<ArrayBufferLike> | undefined,
                        arg4: boolean,
                        arg5: boolean,
                        arg6: boolean
                    ) => Texture2D) &
                        (((
                            arg0_2: typeof arg0,
                            arg1: number,
                            arg2: number,
                            arg3: Uint8Array<ArrayBufferLike> | undefined,
                            arg4: boolean,
                            arg5: boolean,
                            arg6: boolean
                        ) => Texture2D) &
                            (((
                                arg0_2: typeof arg0,
                                arg1: number,
                                arg2: number,
                                arg3: Uint8Array<ArrayBufferLike>,
                                arg4: boolean,
                                arg5: boolean,
                                arg6: boolean
                            ) => Texture2D) &
                                typeof Texture2D))
                )(arg0, var4.getWidth(), var4.getHeight(), var4.method_1849(), false, true, false),
                field_1875: (1 / this.field_1867) * 32767,
                field_1876: (1 / this.field_1868) * 32767
            };
            this.field_1866!.texture.method_182();
        }
        return this.field_1866;
    }

    // 789 obf: bootstrap.gv._vdx
    method_1859(): void {
        if (this.field_1866 !== null) {
            this.field_1866.texture.method_135();
            this.field_1866 = null;
        }
    }

    // 789 obf: bootstrap.gv._guw
    method_1850(): void {
        for (let var1 = 0; var1 < this.field_1844!.length; var1++) {
            if (this.field_1844![var1].field_1845 < this.field_1872.displayMinX) {
                this.field_1872.displayMinX = this.field_1844![var1].field_1845;
            }
            if (this.field_1844![var1].field_1847 > this.field_1872.displayMaxX) {
                this.field_1872.displayMaxX = this.field_1844![var1].field_1847;
            }
            if (this.field_1844![var1].field_1846 < this.field_1872.displayMinZ) {
                this.field_1872.displayMinZ = this.field_1844![var1].field_1846;
            }
            if (this.field_1844![var1].field_1848 > this.field_1872.displayMaxZ) {
                this.field_1872.displayMaxZ = this.field_1844![var1].field_1848;
            }
        }
        this.patchOrigin.x = (this.field_1872.displayMinX + this.field_1872.displayMaxX) / 2;
        this.patchOrigin.field_118 = (this.field_1872.displayMinZ + this.field_1872.displayMaxZ) / 2;
        for (let var2 = 0; var2 < this.field_1853!.length; var2++) {
            const var3 = this.field_1853![var2].field_1859 * MapConstants.field_99;
            const var4 = this.field_1853![var2].field_1860 * MapConstants.field_99;
            const var5 = var3 + MapConstants.field_99 - 1;
            const var6 = var4 + MapConstants.field_99 - 1;
            if (var3 < this.field_1873.displayMinX) {
                this.field_1873.displayMinX = var3;
            }
            if (var5 > this.field_1873.displayMaxX) {
                this.field_1873.displayMaxX = var5;
            }
            if (var4 < this.field_1873.displayMinZ) {
                this.field_1873.displayMinZ = var4;
            }
            if (var6 > this.field_1873.displayMaxZ) {
                this.field_1873.displayMaxZ = var6;
            }
        }
        for (let var7 = 0; var7 < this.field_1861!.length; var7++) {
            const var8 = this.field_1861![var7].field_1859 * MapConstants.field_99 + this.field_1861![var7].field_1864;
            const var9 = this.field_1861![var7].field_1860 * MapConstants.field_99 + this.field_1861![var7].field_1865;
            if (var8 < this.field_1873.displayMinX) {
                this.field_1873.displayMinX = var8;
            }
            if (var8 > this.field_1873.displayMaxX) {
                this.field_1873.displayMaxX = var8;
            }
            if (var9 < this.field_1873.displayMinZ) {
                this.field_1873.displayMinZ = var9;
            }
            if (var9 > this.field_1873.displayMaxZ) {
                this.field_1873.displayMaxZ = var9;
            }
        }
        this.field_1874.displayMinX = this.field_1873.displayMinX * MapConstants.field_100;
        this.field_1874.displayMaxX = this.field_1873.displayMaxX * MapConstants.field_100 + MapConstants.field_100 - 1;
        this.field_1874.displayMinZ = this.field_1873.displayMinZ * MapConstants.field_100;
        this.field_1874.displayMaxZ = this.field_1873.displayMaxZ * MapConstants.field_100 + MapConstants.field_100 - 1;
    }

    // 789 obf: bootstrap.gv._vdz
    method_1860(): number[][][] | null {
        if (this.field_1838 !== null) {
            return this.field_1838;
        }
        this.field_1838 = new Array<number[][]>(MapConstants.field_98);
        const var1 = this.field_1873.displayMaxX - this.field_1873.displayMinX + 1;
        const var2 = this.field_1873.displayMaxZ - this.field_1873.displayMinZ + 1;
        for (let var3 = 0; var3 < MapConstants.field_98; var3++) {
            this.field_1838[var3] = new Array<number[]>(var1);
            for (let var4 = 0; var4 < var1; var4++) {
                this.field_1838[var3][var4] = new Array<number>(var2);
                for (let var5 = 0; var5 < var2; var5++) {
                    this.field_1838[var3][var4][var5] = -1;
                }
            }
        }
        for (let var6 = 0; var6 < this.field_1853!.length; var6++) {
            const var7 = this.field_1853![var6];
            const var8 = var7.field_1856 * MapConstants.field_99;
            const var9 = var7.field_1857 * MapConstants.field_99;
            const var10 = var7.field_1859 * MapConstants.field_99 - this.field_1873.displayMinX;
            const var11 = var7.field_1860 * MapConstants.field_99 - this.field_1873.displayMinZ;
            for (let var12 = 0; var12 < var7.field_1855; var12++) {
                for (let var13 = 0; var13 < MapConstants.field_99; var13++) {
                    for (let var14 = 0; var14 < MapConstants.field_99; var14++) {
                        this.field_1838[var7.field_1858 + var12][var10 + var13][var11 + var14] =
                            ((var7.field_1854 + var12) << 24) | ((var8 + var13) << 14) | ((var9 + var14) << 3);
                    }
                }
            }
        }
        for (let var15 = 0; var15 < this.field_1861!.length; var15++) {
            const var16 = this.field_1861![var15];
            const var17 = var16.field_1856 * MapConstants.field_99 + var16.field_1862;
            const var18 = var16.field_1857 * MapConstants.field_99 + var16.field_1863;
            const var19 = var16.field_1859 * MapConstants.field_99 + var16.field_1864 - this.field_1873.displayMinX;
            const var20 = var16.field_1860 * MapConstants.field_99 + var16.field_1865 - this.field_1873.displayMinZ;
            for (let var21 = 0; var21 < var16.field_1855; var21++) {
                this.field_1838[var16.field_1858 + var21][var19][var20] = ((var16.field_1854 + var21) << 24) | (var17 << 14) | (var18 << 3);
            }
        }
        return this.field_1838;
    }

    // 789 obf: bootstrap.gv._veb
    method_1861(arg0: {
        // 789 obf: bootstrap.x
        x: number;
        // 789 obf: bootstrap._bmw
        field_118: number;
    }): boolean {
        const var1 = arg0.x;
        const var2 = arg0.field_118;
        for (let var3 = 0; var3 < this.field_1844!.length; var3++) {
            if (var1 >= this.field_1844![var3].field_1845 && var1 <= this.field_1844![var3].field_1847 && var2 >= this.field_1844![var3].field_1846 && var2 <= this.field_1844![var3].field_1848) {
                return true;
            }
        }
        return false;
    }

    // 789 obf: bootstrap.gv._vee
    method_1862(arg0: {
        // 789 obf: bootstrap.x
        x: number;
        // 789 obf: bootstrap._bmw
        field_118: number;
        // 789 obf: bootstrap.level
        level: number;
    }): CoordGrid | undefined {
        const var1 = arg0.x;
        const var2 = arg0.field_118;
        for (let var3 = 0; var3 < this.field_1844!.length; var3++) {
            if (arg0.level === this.field_1844![var3].level && var1 >= this.field_1844![var3].field_1845 && var1 <= this.field_1844![var3].field_1847 && var2 >= this.field_1844![var3].field_1846 && var2 <= this.field_1844![var3].field_1848) {
                return new CoordGrid(
                    0,
                    var1 + (this.field_1844![var3].field_1849 - this.field_1844![var3].field_1845),
                    var2 + (this.field_1844![var3].field_1850 - this.field_1844![var3].field_1846)
                );
            }
        }
        return undefined;
    }

    // 789 obf: bootstrap.gv._veg
    method_1863(arg0: {
        // 789 obf: bootstrap.x
        x: number;
        // 789 obf: bootstrap._bmw
        field_118: number;
    }): CoordGrid | undefined {
        const var1 = arg0.x;
        const var2 = arg0.field_118;
        for (let var3 = 0; var3 < this.field_1844!.length; var3++) {
            if (var1 >= this.field_1844![var3].field_1849 && var1 <= this.field_1844![var3].field_1851 && var2 >= this.field_1844![var3].field_1850 && var2 <= this.field_1844![var3].field_1852) {
                return new CoordGrid(
                    this.field_1844![var3].level,
                    var1 + (this.field_1844![var3].field_1845 - this.field_1844![var3].field_1849),
                    var2 + (this.field_1844![var3].field_1846 - this.field_1844![var3].field_1850)
                );
            }
        }
        return undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
