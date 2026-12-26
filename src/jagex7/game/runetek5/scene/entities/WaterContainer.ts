import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';

import type { Frustum } from '../../../../math/primitives/Frustum';
import { MapConstants } from '../../../../constants/MapConstants';
import { quat4 } from '../../../../glMatrix/quat4';
import { GraphNode } from '../../../../graphics/runetek7/scenegraph/GraphNode';
import { WaterPatchRenderer } from '../../../../graphics/runetek7/water/WaterPatchRenderer';
import { AABB } from '../../../../math/primitives/AABB';
import { class_1 } from '../../../../unidentified/class_1';
import { AssetPriority } from '../../assetbuilder/AssetPriority';
import { LODLevel } from '../../lod/LODLevel';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';
import { Water } from './Water';

// Candidate method: _ie = build
// Candidate method: _jd = destroy

// 855 obf: bootstrap.hy.c
const field_5916 = new Float32Array(3);
// 855 obf: bootstrap.hy.a
const field_5917 = [0, 1, 0];
// 855 obf: bootstrap.hy
export class WaterContainer {
    // 855 obf: bootstrap.hy._cui
    squareX: number | undefined;
    // 855 obf: bootstrap.hy._cuj
    squareZ: number | undefined;
    // 855 obf: bootstrap.hy._wiy
    field_2964: { waveAmplitude: number; rotation: Float32Array | number[]; patchOrigin: number[] }[] | undefined;
    // 855 obf: bootstrap.hy._wja
    field_2965: class_1 | undefined;
    // 855 obf: bootstrap.hy._bnn
    waterPatches: Water[] | null;
    // 855 obf: bootstrap.qa._fue
    method_1336!: typeof Entity.prototype.method_1336;
    // 855 obf: bootstrap.qa._fug
    method_1020!: typeof Entity.prototype.method_1020;
    // 855 obf: bootstrap.qa._fui
    method_1810!: typeof Entity.prototype.method_1810;
    // 855 obf: bootstrap.qa._fuk
    method_89!: typeof Entity.prototype.method_89;
    // 855 obf: bootstrap.qa._ful
    method_1151!: typeof Entity.prototype.method_1151;
    // 855 obf: bootstrap.qa._fum
    method_1811!: typeof Entity.prototype.method_1811;
    // 855 obf: bootstrap.qa._fuo
    method_1812!: typeof Entity.prototype.method_1812;
    // 855 obf: bootstrap.qa._fup
    method_1813!: typeof Entity.prototype.method_1813;
    // 855 obf: bootstrap.qa._fut
    method_1814!: typeof Entity.prototype.method_1814;
    // 855 obf: bootstrap.qa._fuu
    method_1815!: typeof Entity.prototype.method_1815;
    // 855 obf: bootstrap.qa._fuv
    method_1816!: typeof Entity.prototype.method_1816;
    // 855 obf: bootstrap.qa._fuw
    method_1817!: typeof Entity.prototype.method_1817;
    // 855 obf: bootstrap.qa._fuy
    method_1818!: typeof Entity.prototype.method_1818;
    // 855 obf: bootstrap.qa._fva
    method_1819!: typeof Entity.prototype.method_1819;
    // 855 obf: bootstrap.qa._fvb
    method_1820!: typeof Entity.prototype.method_1820;
    // 855 obf: bootstrap.qa._fvc
    method_1821!: typeof Entity.prototype.method_1821;
    // 855 obf: bootstrap.qa._fve
    method_976!: typeof Entity.prototype.method_976;
    // 855 obf: bootstrap.qa._fvf
    method_1822!: typeof Entity.prototype.method_1822;
    // 855 obf: bootstrap.qa._fvg
    method_1809!: typeof Entity.prototype.method_1809;
    // 855 obf: bootstrap.qa._fvh
    method_1823!: typeof Entity.prototype.method_1823;
    // 855 obf: bootstrap.qa._fvj
    method_1824!: typeof Entity.prototype.method_1824;
    // 855 obf: bootstrap.qa._fvl
    method_1825!: typeof Entity.prototype.method_1825;
    // 855 obf: bootstrap.qa._fvm
    method_1826!: typeof Entity.prototype.method_1826;
    // 855 obf: bootstrap.qa._fvn
    method_1827!: typeof Entity.prototype.method_1827;
    // 855 obf: bootstrap.qa._bda
    method_229!: typeof Entity.prototype.method_229;
    // 855 obf: bootstrap.qa.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 855 obf: bootstrap.qa._fvp
    method_1828!: typeof Entity.prototype.method_1828;
    // 855 obf: bootstrap.qa._fvq
    method_1829!: typeof Entity.prototype.method_1829;
    // 855 obf: bootstrap.qa._jc
    method_1830!: typeof Entity.prototype.method_1830;
    // 855 obf: bootstrap.qa._ja
    method_1736!: typeof Entity.prototype.method_1736;
    // 855 obf: bootstrap.qa._fvs
    method_1831!: typeof Entity.prototype.method_1831;
    // 855 obf: bootstrap.qa._fvw
    method_1832!: typeof Entity.prototype.method_1832;
    // 855 obf: bootstrap.qa._fvx
    method_1833!: typeof Entity.prototype.method_1833;
    // 855 obf: bootstrap.qa._fvz
    method_1834!: typeof Entity.prototype.method_1834;
    // 855 obf: bootstrap.qa._fwb
    method_1835!: typeof Entity.prototype.method_1835;
    // 855 obf: bootstrap.qa._fwd
    method_1836!: typeof Entity.prototype.method_1836;
    // 855 obf: bootstrap.qa._fwf
    method_1837!: typeof Entity.prototype.method_1837;
    // 855 obf: bootstrap.qa._fwg
    method_1838!: typeof Entity.prototype.method_1838;
    // 855 obf: bootstrap.qa._fwi
    method_1839!: typeof Entity.prototype.method_1839;
    // 855 obf: bootstrap.qa._fwk
    method_1840!: typeof Entity.prototype.method_1840;
    // 855 obf: bootstrap.qa._fwo
    method_1841!: typeof Entity.prototype.method_1841;
    // 855 obf: bootstrap.qa._fwq
    method_1842!: typeof Entity.prototype.method_1842;
    // 855 obf: bootstrap.qa._fwr
    method_1843!: typeof Entity.prototype.method_1843;
    // 855 obf: bootstrap.qa._fwt
    method_1844!: typeof Entity.prototype.method_1844;
    // 855 obf: bootstrap.qa._fwv
    method_1845!: typeof Entity.prototype.method_1845;
    // 855 obf: bootstrap.qa._jl
    method_1846!: typeof Entity.prototype.method_1846;
    // 855 obf: bootstrap.qa._fwx
    method_1847!: typeof Entity.prototype.method_1847;
    // 855 obf: bootstrap.qa._fwy
    method_1848!: typeof Entity.prototype.method_1848;
    // 855 obf: bootstrap.qa._fxb
    method_1849!: typeof Entity.prototype.method_1849;
    // 855 obf: bootstrap.qa._fxc
    method_1850!: typeof Entity.prototype.method_1850;
    // 855 obf: bootstrap.qa.node
    node!: {
        method_976: () => { getHeight: () => number };
        method_1822: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_343: (arg0: unknown) => void;
        method_1335: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 855 obf: bootstrap.qa.parent
    parent!: { method_1821: unknown } | null;
    // 855 obf: bootstrap.qa._ftj
    field_127!: number;
    // 855 obf: bootstrap.qa._ftk
    field_2097!: number;
    // 855 obf: bootstrap.qa._ftl
    field_2098: { field_2099: unknown; field_2100: unknown }[] | undefined;
    // 855 obf: bootstrap.qa.level
    level!: number;
    // 855 obf: bootstrap.qa._fsk
    field_2101: unknown;
    // 855 obf: bootstrap.qa._ckf
    world!: {
        method_1328: () => { method_1329: (arg0: number, arg1: number) => boolean };
        method_1330: () => { method_1331: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 855 obf: bootstrap.qa._ftn
    field_2102!: number;
    // 855 obf: bootstrap.qa._ftp
    field_2103!: number;
    // 855 obf: bootstrap.qa._ftr
    field_2104!: boolean;
    // 855 obf: bootstrap.qa._fts
    field_2105: unknown;
    // 855 obf: bootstrap.qa._ftu
    field_2106!: boolean;
    // 855 obf: bootstrap.qa._ftw
    field_2107!: number;
    // 855 obf: bootstrap.qa._fvu
    field_2108: unknown;
    // 855 obf: bootstrap.qa._fty
    field_2109!: boolean;
    // 855 obf: bootstrap.qa._fua
    field_2110!: boolean;
    // 855 obf: bootstrap.qa._fuc
    field_2111!: boolean;

    // 855 obf: bootstrap.hy.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: number,
        arg5: { waveAmplitude: number; rotation: Float32Array | number[]; patchOrigin: number[] }[] | undefined
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined) {
            throw new Error('1676 ');
        }
        this.squareX = undefined;
        this.squareZ = undefined;
        this.field_2964 = undefined;
        this.field_2965 = undefined;
        this.waterPatches = null;
        BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_1631, -1);
        this.squareX = arg3;
        this.squareZ = arg4;
        this.field_2964 = arg5;
        this.method_1822(
            AABB(new Float32Array([0, 0, 0]), new Float32Array([MapConstants.field_1430, MapConstants.field_1430, MapConstants.field_1430]))
        );
    }

    // 855 obf: bootstrap.hy._wjb
    method_2682(): { waveAmplitude: number; rotation: unknown; patchOrigin: number[] }[] | undefined {
        return this.field_2964;
    }

    // 855 obf: bootstrap.hy._fcd
    method_2679(): Water[] | null {
        return this.waterPatches;
    }

    // 855 obf: bootstrap.hy._ie
    method_1712(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 855 obf: bootstrap._hce
            method_1851: (arg0: class_1 | undefined) => boolean;
        }
    ): undefined;
    method_1712(
        this: WaterContainer,
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 855 obf: bootstrap._hce
            method_1851: (arg0: class_1 | undefined) => boolean;
        }
    ): undefined {
        const var1 = this.method_1816();
        const var2 = this.method_1818();
        if (var2 <= LODLevel.HIGH) {
            if (this.waterPatches === null) {
                const var3 = (this.method_1814() as { method_1330: () => unknown }).method_1330();
                const var4 = (var3 as { method_1330: (arg0: number, arg1: number, arg2: number) => unknown }).method_1330(
                    0,
                    this.squareX! * MapConstants.field_1429,
                    this.squareZ! * MapConstants.field_1429
                );
                if (var4 !== null) {
                    if (this.field_2965 === undefined) {
                        let var5 = AssetPriority.field_701;
                        if ((this.method_1336() as { method_2193: () => unknown }).method_2193() === arg0) {
                            var5 += AssetPriority.field_2012;
                        }
                        var5 += AssetPriority.field_2013;
                        this.field_2965 = new class_1(
                            var5,
                            this.squareX,
                            this.squareZ,
                            var2,
                            this.field_2964,
                            var4,
                            MapConstants.field_1429
                        );
                        if (!arg3.method_1851(this.field_2965)) {
                            this.field_2965 = undefined;
                        }
                        return;
                    }
                    const var6 = this.field_2965.method_1507();
                    if (!(var6 as { field_2071: unknown }).field_2071) {
                        return;
                    }
                    if (!(var6 as { field_2075: unknown }).field_2075) {
                        this.field_2965 = undefined;
                        return;
                    }
                    const var7 = this.field_2965.method_1806();
                    if (var7 !== null) {
                        if (this.waterPatches !== null) {
                            this.method_93();
                        }
                        this.waterPatches = new Array<Water>((var7 as typeof var7 & { length: number }).length);
                        for (let var8 = 0; var8 < this.waterPatches.length; var8++) {
                            const var9 = new GraphNode();
                            const var10 = new WaterPatchRenderer({
                                field_129: arg1,
                                serializedModel: (
                                    var7 as typeof var7 &
                                        {
                                            patchData:
                                                | {
                                                      hasVisibleSurface: unknown;
                                                      waterPatch: unknown;
                                                      faceCount: number;
                                                      arrayBufferData: ArrayBuffer;
                                                      indexBufferData: ArrayBuffer;
                                                      textureAtlasesInfo: unknown;
                                                  }
                                                | undefined;
                                        }[]
                                )[var8].patchData
                            });
                            this.waterPatches[var8] = new Water(var9, this, this.method_1814(), var10);
                            var9.method_2190(this.waterPatches[var8]);
                            (this.method_1336() as { method_1022: (arg0: GraphNode) => void }).method_1022(var9);
                            const var11 = var10.method_2521();
                            var9.method_1899(
                                (var11 as { patchOrigin: number[] }).patchOrigin[0],
                                0,
                                (var11 as { patchOrigin: number[] }).patchOrigin[2]
                            );
                        }
                        this.field_2965.method_1795();
                        this.field_2965 = undefined;
                        (this.method_1336() as { method_2186: (arg0: boolean) => void }).method_2186(true);
                    }
                }
            }
        } else {
            this.method_93();
        }
        this.method_1817(var2);
    }

    // 855 obf: bootstrap.hy._jd
    method_93(): void {
        if (this.waterPatches !== null) {
            for (let var1 = 0; var1 < this.waterPatches.length; var1++) {
                this.waterPatches[var1].method_93();
                (this.method_1336() as { removeChild: (arg0: unknown) => void }).removeChild(this.waterPatches[var1].method_1336());
            }
            this.waterPatches = null;
        }
    }

    // 855 obf: bootstrap.hy._bzi
    method_1865(arg0: unknown, arg1: Float32Array | number[]): void {
        if (this.waterPatches !== null) {
            for (let var1 = 0; var1 < this.waterPatches.length; var1++) {
                this.waterPatches[var1].method_1865(arg0, arg1);
            }
        }
    }

    // 855 obf: bootstrap.hy._hdi
    method_2683(): boolean {
        return this.waterPatches !== null && this.waterPatches.length > 0;
    }

    // 855 obf: bootstrap.hy._wjc
    method_2684(arg0: Frustum, arg1: unknown, arg2: unknown): (number | undefined)[] {
        let var1 = Number.MAX_VALUE;
        let var2: number | undefined = undefined;
        if (this.waterPatches !== null) {
            for (let var3 = 0; var3 < this.waterPatches.length; var3++) {
                const var4 = this.waterPatches[var3];
                if ((var4.patchData as (| { method_90: () => void; method_2521: () => { width: number; patchOrigin: number[]; length: number; rotation: unknown }; method_91: () => void; method_561: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: Float32Array, arg5: Float32Array | undefined) => void; method_485: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: Float32Array, arg4: Float32Array | undefined) => void; } | undefined) & { field_2798: unknown }).field_2798 && !(var4.patchData as (| { method_90: () => void; method_2521: () => { width: number; patchOrigin: number[]; length: number; rotation: unknown }; method_91: () => void; method_561: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: Float32Array, arg5: Float32Array | undefined) => void; method_485: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: Float32Array, arg4: Float32Array | undefined) => void; } | undefined) & { hasVisibleSurface: unknown }).hasVisibleSurface) {
                    continue;
                }
                const var5 = this.field_2964![var3];
                const var6 = var4.method_1336().method_1338();
                if (!(arg0.method_932 as ((arg0_2: typeof var6) => ReturnType<typeof arg0.method_932>) & typeof arg0.method_932)(var6)) {
                    continue;
                }
                quat4.method_322(var5.rotation, field_5917, field_5916);
                if (Math.abs(field_5916[1]) > 0.95) {
                    const var7 = (var6 as { method_938: (arg0: unknown) => number }).method_938(arg2);
                    if (var7 < var1) {
                        var1 = var7;
                        var2 = var5.patchOrigin[1];
                    }
                }
            }
        }
        return [var2, var1];
    }

    // 855 obf: bootstrap.hy._wjd
    method_2685(): number | undefined {
        let var1 = 0;
        let var2 = 0;
        for (let var3 = 0; var3 < this.field_2964!.length; var3++) {
            const var4 = this.field_2964![var3];
            quat4.method_322(var4.rotation, field_5917, field_5916);
            if (Math.abs(field_5916[1]) > 0.95) {
                var1 += var4.patchOrigin[1];
                var2++;
            }
        }
        if (var2 > 0) {
            return var1 / var2;
        } else {
            return undefined;
        }
    }

    // 855 obf: bootstrap.hy._wjf
    method_2686(arg0: number[]): number | undefined {
        let var1 = Number.MAX_VALUE;
        let var2: number | undefined = undefined;
        for (let var3 = 0; var3 < this.field_2964!.length; var3++) {
            const var4 = this.field_2964![var3];
            quat4.method_322(var4.rotation, field_5917, field_5916);
            if ((Math.abs as ((arg0: boolean) => number) & typeof Math.abs)(field_5916[1] > 0.95)) {
                const var5 = arg0[1] - var4.patchOrigin[1];
                if (var5 > 0 && var5 < var1) {
                    var1 = var5;
                    var2 = var4.patchOrigin[1];
                }
            }
        }
        return var2;
    }

    // 855 obf: bootstrap.hy._wjg
    method_2687(): number {
        let var1 = 0;
        for (let var2 = 0; var2 < this.field_2964!.length; var2++) {
            if (this.field_2964![var2].waveAmplitude > var1) {
                var1 = this.field_2964![var2].waveAmplitude;
            }
        }
        return var1;
    }

    // 855 obf: bootstrap.hy._wji
    method_2688(arg0: number, arg1: number): unknown {
        const var1 = (this.method_1336() as { method_1335: () => unknown }).method_1335();
        const var2 = (this.method_1814() as { method_1330: () => unknown }).method_1330();
        return (var2 as { method_2583: (arg0: number, arg1: number, arg2: number) => unknown }).method_2583(
            0,
            arg0 + ((var1 as unknown[])[0] as number),
            arg1 + ((var1 as unknown[])[2] as number)
        );
    }
    static {
        Object.setPrototypeOf(this.prototype, Entity.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
