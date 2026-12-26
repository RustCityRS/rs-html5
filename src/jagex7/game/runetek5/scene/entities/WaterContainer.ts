import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';

import type { Frustum } from '../../../../math/primitives/Frustum';
import { MapConstants } from '../../../../constants/MapConstants';
import { quat4 } from '../../../../glMatrix/quat4';
import { GraphNode } from '../../../../graphics/runetek7/scenegraph/GraphNode';
import { WaterPatchRenderer } from '../../../../graphics/runetek7/water/WaterPatchRenderer';
import { AABB } from '../../../../math/primitives/AABB';
import { class_125 } from '../../../../unidentified/class_125';
import { AssetPriority } from '../../assetbuilder/AssetPriority';
import { LODLevel } from '../../lod/LODLevel';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';
import { Water } from './Water';

// Candidate method: _ih = build
// Candidate method: _je = destroy

// 831 obf: bootstrap.cf.c
const field_5998 = new Float32Array(3);
// 831 obf: bootstrap.cf.a
const field_5999 = [0, 1, 0];
// 831 obf: bootstrap.cf
export class WaterContainer {
    // 831 obf: bootstrap.cf._cux
    squareX: number | undefined;
    // 831 obf: bootstrap.cf._cuy
    squareZ: number | undefined;
    // 831 obf: bootstrap.cf._wgc
    field_3058: { waveAmplitude: number; rotation: Float32Array | number[]; patchOrigin: number[] }[] | undefined;
    // 831 obf: bootstrap.cf._wge
    field_3059: class_125 | undefined;
    // 831 obf: bootstrap.cf._bop
    waterPatches: Water[] | null;
    // 831 obf: bootstrap.on._fwu
    method_1290!: typeof Entity.prototype.method_1290;
    // 831 obf: bootstrap.on._fww
    method_645!: typeof Entity.prototype.method_645;
    // 831 obf: bootstrap.on._fwy
    method_1636!: typeof Entity.prototype.method_1636;
    // 831 obf: bootstrap.on._fxa
    method_181!: typeof Entity.prototype.method_181;
    // 831 obf: bootstrap.on._fxc
    method_1637!: typeof Entity.prototype.method_1637;
    // 831 obf: bootstrap.on._fxd
    method_1638!: typeof Entity.prototype.method_1638;
    // 831 obf: bootstrap.on._fxf
    method_1639!: typeof Entity.prototype.method_1639;
    // 831 obf: bootstrap.on._fxg
    method_1640!: typeof Entity.prototype.method_1640;
    // 831 obf: bootstrap.on._fxh
    method_1641!: typeof Entity.prototype.method_1641;
    // 831 obf: bootstrap.on._fxi
    method_1642!: typeof Entity.prototype.method_1642;
    // 831 obf: bootstrap.on._fxk
    method_1643!: typeof Entity.prototype.method_1643;
    // 831 obf: bootstrap.on._fxm
    method_1644!: typeof Entity.prototype.method_1644;
    // 831 obf: bootstrap.on._fxo
    method_1645!: typeof Entity.prototype.method_1645;
    // 831 obf: bootstrap.on._fxp
    method_1646!: typeof Entity.prototype.method_1646;
    // 831 obf: bootstrap.on._fxr
    method_1647!: typeof Entity.prototype.method_1647;
    // 831 obf: bootstrap.on._fxt
    method_1648!: typeof Entity.prototype.method_1648;
    // 831 obf: bootstrap.on._fxu
    method_1024!: typeof Entity.prototype.method_1024;
    // 831 obf: bootstrap.on._fxv
    method_1649!: typeof Entity.prototype.method_1649;
    // 831 obf: bootstrap.on._fxx
    method_1635!: typeof Entity.prototype.method_1635;
    // 831 obf: bootstrap.on._fxy
    method_1650!: typeof Entity.prototype.method_1650;
    // 831 obf: bootstrap.on._fxz
    method_1651!: typeof Entity.prototype.method_1651;
    // 831 obf: bootstrap.on._fya
    method_1652!: typeof Entity.prototype.method_1652;
    // 831 obf: bootstrap.on._fyb
    method_1653!: typeof Entity.prototype.method_1653;
    // 831 obf: bootstrap.on._fyd
    method_1654!: typeof Entity.prototype.method_1654;
    // 831 obf: bootstrap.on._bdx
    method_942!: typeof Entity.prototype.method_942;
    // 831 obf: bootstrap.on.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 831 obf: bootstrap.on._fyf
    method_1655!: typeof Entity.prototype.method_1655;
    // 831 obf: bootstrap.on._fyh
    method_1656!: typeof Entity.prototype.method_1656;
    // 831 obf: bootstrap.on._jc
    method_1657!: typeof Entity.prototype.method_1657;
    // 831 obf: bootstrap.on._ja
    method_1369!: typeof Entity.prototype.method_1369;
    // 831 obf: bootstrap.on._fyi
    method_1658!: typeof Entity.prototype.method_1658;
    // 831 obf: bootstrap.on._fyl
    method_1659!: typeof Entity.prototype.method_1659;
    // 831 obf: bootstrap.on._fym
    method_1660!: typeof Entity.prototype.method_1660;
    // 831 obf: bootstrap.on._fyo
    method_1661!: typeof Entity.prototype.method_1661;
    // 831 obf: bootstrap.on._fyq
    method_1662!: typeof Entity.prototype.method_1662;
    // 831 obf: bootstrap.on._fys
    method_1663!: typeof Entity.prototype.method_1663;
    // 831 obf: bootstrap.on._fyu
    method_1664!: typeof Entity.prototype.method_1664;
    // 831 obf: bootstrap.on._fyw
    method_1665!: typeof Entity.prototype.method_1665;
    // 831 obf: bootstrap.on._fyy
    method_1666!: typeof Entity.prototype.method_1666;
    // 831 obf: bootstrap.on._fza
    method_1667!: typeof Entity.prototype.method_1667;
    // 831 obf: bootstrap.on._fzd
    method_1668!: typeof Entity.prototype.method_1668;
    // 831 obf: bootstrap.on._fze
    method_1669!: typeof Entity.prototype.method_1669;
    // 831 obf: bootstrap.on._fzf
    method_1670!: typeof Entity.prototype.method_1670;
    // 831 obf: bootstrap.on._fzh
    method_1671!: typeof Entity.prototype.method_1671;
    // 831 obf: bootstrap.on._fzj
    method_1672!: typeof Entity.prototype.method_1672;
    // 831 obf: bootstrap.on._jm
    method_1673!: typeof Entity.prototype.method_1673;
    // 831 obf: bootstrap.on._fzl
    method_1674!: typeof Entity.prototype.method_1674;
    // 831 obf: bootstrap.on._fzn
    method_1675!: typeof Entity.prototype.method_1675;
    // 831 obf: bootstrap.on._fzq
    method_1676!: typeof Entity.prototype.method_1676;
    // 831 obf: bootstrap.on._fzs
    method_1677!: typeof Entity.prototype.method_1677;
    // 831 obf: bootstrap.on.node
    node!: {
        method_1024: () => { getHeight: () => number };
        method_1649: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_375: (arg0: unknown) => void;
        method_1678: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 831 obf: bootstrap.on.parent
    parent!: { method_1648: unknown } | null;
    // 831 obf: bootstrap.on._fwc
    field_1020!: number;
    // 831 obf: bootstrap.on._fwd
    field_2156!: number;
    // 831 obf: bootstrap.on._fwe
    field_2157: { field_2158: unknown; field_2159: unknown }[] | undefined;
    // 831 obf: bootstrap.on.level
    level!: number;
    // 831 obf: bootstrap.on._fve
    field_2160: unknown;
    // 831 obf: bootstrap.on._cut
    world!: {
        method_1679: () => { method_1680: (arg0: number, arg1: number) => boolean };
        method_1681: () => { method_1682: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 831 obf: bootstrap.on._fwg
    field_2161!: number;
    // 831 obf: bootstrap.on._fwi
    field_2162!: number;
    // 831 obf: bootstrap.on._fwj
    field_2163!: boolean;
    // 831 obf: bootstrap.on._fwk
    field_2164: unknown;
    // 831 obf: bootstrap.on._fwl
    field_2165!: boolean;
    // 831 obf: bootstrap.on._fwn
    field_2166!: number;
    // 831 obf: bootstrap.on._fyk
    field_2167: unknown;
    // 831 obf: bootstrap.on._fwp
    field_2168!: boolean;
    // 831 obf: bootstrap.on._fwq
    field_2169!: boolean;
    // 831 obf: bootstrap.on._fws
    field_2170!: boolean;

    // 831 obf: bootstrap.cf.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: number,
        arg5: { waveAmplitude: number; rotation: Float32Array | number[]; patchOrigin: number[] }[] | undefined
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined) {
            throw new Error('868 ');
        }
        this.squareX = undefined;
        this.squareZ = undefined;
        this.field_3058 = undefined;
        this.field_3059 = undefined;
        this.waterPatches = null;
        BrowserRuntime.method_36(this, Entity, arg0, arg1, arg2, EntityType.field_2090, -1);
        this.squareX = arg3;
        this.squareZ = arg4;
        this.field_3058 = arg5;
        this.method_1649(
            AABB(new Float32Array([0, 0, 0]), new Float32Array([MapConstants.field_924, MapConstants.field_924, MapConstants.field_924]))
        );
    }

    // 831 obf: bootstrap.cf._wgg
    method_2591(): { waveAmplitude: number; rotation: unknown; patchOrigin: number[] }[] | undefined {
        return this.field_3058;
    }

    // 831 obf: bootstrap.cf._fgb
    method_2592(): Water[] | null {
        return this.waterPatches;
    }

    // 831 obf: bootstrap.cf._ih
    method_1507(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 831 obf: bootstrap._hdv
            method_1968: (arg0: class_125 | undefined) => boolean;
        }
    ): undefined;
    method_1507(
        this: WaterContainer,
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 831 obf: bootstrap._hdv
            method_1968: (arg0: class_125 | undefined) => boolean;
        }
    ): undefined {
        const var1 = this.method_1643();
        const var2 = this.method_1645();
        if (var2 <= LODLevel.HIGH) {
            if (this.waterPatches === null) {
                const var3 = (this.method_1641() as { method_1681: () => unknown }).method_1681();
                const var4 = (var3 as { method_1681: (arg0: number, arg1: number, arg2: number) => unknown }).method_1681(
                    0,
                    this.squareX! * MapConstants.field_923,
                    this.squareZ! * MapConstants.field_923
                );
                if (var4 !== null) {
                    if (this.field_3059 === undefined) {
                        let var5 = AssetPriority.field_978;
                        if ((this.method_1290() as { method_1889: () => unknown }).method_1889() === arg0) {
                            var5 += AssetPriority.field_1969;
                        }
                        var5 += AssetPriority.field_1970;
                        this.field_3059 = new class_125(
                            var5,
                            this.squareX,
                            this.squareZ,
                            var2,
                            this.field_3058,
                            var4,
                            MapConstants.field_923
                        );
                        if (!arg3.method_1968(this.field_3059)) {
                            this.field_3059 = undefined;
                        }
                        return;
                    }
                    const var6 = this.field_3059.method_1202();
                    if (!(var6 as { field_2441: unknown }).field_2441) {
                        return;
                    }
                    if (!(var6 as { field_2445: unknown }).field_2445) {
                        this.field_3059 = undefined;
                        return;
                    }
                    const var7 = this.field_3059.method_1995();
                    if (var7 !== null) {
                        if (this.waterPatches !== null) {
                            this.method_420();
                        }
                        this.waterPatches = new Array<Water>((var7 as typeof var7 & { length: number }).length);
                        for (let var8 = 0; var8 < this.waterPatches.length; var8++) {
                            const var9 = new GraphNode();
                            const var10 = new WaterPatchRenderer({
                                field_936: arg1,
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
                            this.waterPatches[var8] = new Water(var9, this, this.method_1641(), var10);
                            var9.method_1886(this.waterPatches[var8]);
                            (this.method_1290() as { method_1059: (arg0: GraphNode) => void }).method_1059(var9);
                            const var11 = var10.method_2578();
                            var9.method_1890(
                                (var11 as { patchOrigin: number[] }).patchOrigin[0],
                                0,
                                (var11 as { patchOrigin: number[] }).patchOrigin[2]
                            );
                        }
                        this.field_3059.method_1994();
                        this.field_3059 = undefined;
                        (this.method_1290() as { method_1882: (arg0: boolean) => void }).method_1882(true);
                    }
                }
            }
        } else {
            this.method_420();
        }
        this.method_1644(var2);
    }

    // 831 obf: bootstrap.cf._je
    method_420(): void {
        if (this.waterPatches !== null) {
            for (let var1 = 0; var1 < this.waterPatches.length; var1++) {
                this.waterPatches[var1].method_420();
                (this.method_1290() as { removeChild: (arg0: unknown) => void }).removeChild(this.waterPatches[var1].method_1290());
            }
            this.waterPatches = null;
        }
    }

    // 831 obf: bootstrap.cf._cap
    method_2590(arg0: unknown, arg1: Float32Array | number[]): void {
        if (this.waterPatches !== null) {
            for (let var1 = 0; var1 < this.waterPatches.length; var1++) {
                this.waterPatches[var1].method_2590(arg0, arg1);
            }
        }
    }

    // 831 obf: bootstrap.cf._hey
    method_2593(): boolean {
        return this.waterPatches !== null && this.waterPatches.length > 0;
    }

    // 831 obf: bootstrap.cf._wgh
    method_2594(arg0: Frustum, arg1: unknown, arg2: unknown): (number | undefined)[] {
        let var1 = Number.MAX_VALUE;
        let var2: number | undefined = undefined;
        if (this.waterPatches !== null) {
            for (let var3 = 0; var3 < this.waterPatches.length; var3++) {
                const var4 = this.waterPatches[var3];
                if ((var4.patchData as (| { method_417: () => void; method_2578: () => { width: number; patchOrigin: number[]; length: number; rotation: unknown }; method_418: () => void; method_569: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: Float32Array, arg5: Float32Array | undefined) => void; method_844: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: Float32Array, arg4: Float32Array | undefined) => void; } | undefined) & { field_3047: unknown }).field_3047 && !(var4.patchData as (| { method_417: () => void; method_2578: () => { width: number; patchOrigin: number[]; length: number; rotation: unknown }; method_418: () => void; method_569: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: Float32Array, arg5: Float32Array | undefined) => void; method_844: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: Float32Array, arg4: Float32Array | undefined) => void; } | undefined) & { hasVisibleSurface: unknown }).hasVisibleSurface) {
                    continue;
                }
                const var5 = this.field_3058![var3];
                const var6 = var4.method_1290().method_1821();
                if (!(arg0.method_998 as ((arg0_2: typeof var6) => ReturnType<typeof arg0.method_998>) & typeof arg0.method_998)(var6)) {
                    continue;
                }
                quat4.method_368(var5.rotation, field_5999, field_5998);
                if (Math.abs(field_5998[1]) > 0.95) {
                    const var7 = (var6 as { method_1003: (arg0: unknown) => number }).method_1003(arg2);
                    if (var7 < var1) {
                        var1 = var7;
                        var2 = var5.patchOrigin[1];
                    }
                }
            }
        }
        return [var2, var1];
    }

    // 831 obf: bootstrap.cf._wgj
    method_2595(): number | undefined {
        let var1 = 0;
        let var2 = 0;
        for (let var3 = 0; var3 < this.field_3058!.length; var3++) {
            const var4 = this.field_3058![var3];
            quat4.method_368(var4.rotation, field_5999, field_5998);
            if (Math.abs(field_5998[1]) > 0.95) {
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

    // 831 obf: bootstrap.cf._wgk
    method_2596(arg0: number[]): number | undefined {
        let var1 = Number.MAX_VALUE;
        let var2: number | undefined = undefined;
        for (let var3 = 0; var3 < this.field_3058!.length; var3++) {
            const var4 = this.field_3058![var3];
            quat4.method_368(var4.rotation, field_5999, field_5998);
            if ((Math.abs as ((arg0: boolean) => number) & typeof Math.abs)(field_5998[1] > 0.95)) {
                const var5 = arg0[1] - var4.patchOrigin[1];
                if (var5 > 0 && var5 < var1) {
                    var1 = var5;
                    var2 = var4.patchOrigin[1];
                }
            }
        }
        return var2;
    }

    // 831 obf: bootstrap.cf._wgm
    method_2597(): number {
        let var1 = 0;
        for (let var2 = 0; var2 < this.field_3058!.length; var2++) {
            if (this.field_3058![var2].waveAmplitude > var1) {
                var1 = this.field_3058![var2].waveAmplitude;
            }
        }
        return var1;
    }

    // 831 obf: bootstrap.cf._wgn
    method_2598(arg0: number, arg1: number): unknown {
        const var1 = (this.method_1290() as { method_1678: () => unknown }).method_1678();
        const var2 = (this.method_1641() as { method_1681: () => unknown }).method_1681();
        return (var2 as { method_2599: (arg0: number, arg1: number, arg2: number) => unknown }).method_2599(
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
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
