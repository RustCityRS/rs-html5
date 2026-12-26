import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';

import type { Frustum } from '../../../../math/primitives/Frustum';
import { MapConstants } from '../../../../constants/MapConstants';
import { quat4 } from '../../../../glMatrix/quat4';
import { GraphNode } from '../../../../graphics/runetek7/scenegraph/GraphNode';
import { WaterPatchRenderer } from '../../../../graphics/runetek7/water/WaterPatchRenderer';
import { AABB } from '../../../../math/primitives/AABB';
import { class_81 } from '../../../../unidentified/class_81';
import { AssetPriority } from '../../assetbuilder/AssetPriority';
import { LODLevel } from '../../lod/LODLevel';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';
import { Water } from './Water';

// Candidate method: _ih = build
// Candidate method: _jk = destroy

// 822 obf: bootstrap.bbz.c
const field_6530 = new Float32Array(3);
// 822 obf: bootstrap.bbz.a
const field_6531 = [0, 1, 0];
// 822 obf: bootstrap.bbz
export class WaterContainer {
    // 822 obf: bootstrap.bbz._cuk
    squareX: number | undefined;
    // 822 obf: bootstrap.bbz._cul
    squareZ: number | undefined;
    // 822 obf: bootstrap.bbz._vvz
    field_3975: { waveAmplitude: number; rotation: Float32Array | number[]; patchOrigin: number[] }[] | undefined;
    // 822 obf: bootstrap.bbz._vwb
    field_3976: class_81 | undefined;
    // 822 obf: bootstrap.bbz._bnn
    waterPatches: Water[] | null;
    // 822 obf: bootstrap.bdf._fvx
    method_1355!: typeof Entity.prototype.method_1355;
    // 822 obf: bootstrap.bdf._fvy
    method_1145!: typeof Entity.prototype.method_1145;
    // 822 obf: bootstrap.bdf._fwa
    method_1629!: typeof Entity.prototype.method_1629;
    // 822 obf: bootstrap.bdf._fwc
    method_129!: typeof Entity.prototype.method_129;
    // 822 obf: bootstrap.bdf._fwe
    method_1630!: typeof Entity.prototype.method_1630;
    // 822 obf: bootstrap.bdf._fwf
    method_1631!: typeof Entity.prototype.method_1631;
    // 822 obf: bootstrap.bdf._fwg
    method_1632!: typeof Entity.prototype.method_1632;
    // 822 obf: bootstrap.bdf._fwi
    method_1633!: typeof Entity.prototype.method_1633;
    // 822 obf: bootstrap.bdf._fwk
    method_1634!: typeof Entity.prototype.method_1634;
    // 822 obf: bootstrap.bdf._fwm
    method_1635!: typeof Entity.prototype.method_1635;
    // 822 obf: bootstrap.bdf._fwn
    method_1636!: typeof Entity.prototype.method_1636;
    // 822 obf: bootstrap.bdf._fwo
    method_1637!: typeof Entity.prototype.method_1637;
    // 822 obf: bootstrap.bdf._fwq
    method_1638!: typeof Entity.prototype.method_1638;
    // 822 obf: bootstrap.bdf._fws
    method_1639!: typeof Entity.prototype.method_1639;
    // 822 obf: bootstrap.bdf._fwt
    method_1640!: typeof Entity.prototype.method_1640;
    // 822 obf: bootstrap.bdf._fwv
    method_1641!: typeof Entity.prototype.method_1641;
    // 822 obf: bootstrap.bdf._fwx
    method_939!: typeof Entity.prototype.method_939;
    // 822 obf: bootstrap.bdf._fwz
    method_1642!: typeof Entity.prototype.method_1642;
    // 822 obf: bootstrap.bdf._fxb
    method_1628!: typeof Entity.prototype.method_1628;
    // 822 obf: bootstrap.bdf._fxd
    method_1643!: typeof Entity.prototype.method_1643;
    // 822 obf: bootstrap.bdf._fxf
    method_1644!: typeof Entity.prototype.method_1644;
    // 822 obf: bootstrap.bdf._fxh
    method_1645!: typeof Entity.prototype.method_1645;
    // 822 obf: bootstrap.bdf._fxi
    method_1646!: typeof Entity.prototype.method_1646;
    // 822 obf: bootstrap.bdf._fxk
    method_1647!: typeof Entity.prototype.method_1647;
    // 822 obf: bootstrap.bdf._bdn
    method_347!: typeof Entity.prototype.method_347;
    // 822 obf: bootstrap.bdf.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 822 obf: bootstrap.bdf._fxl
    method_1648!: typeof Entity.prototype.method_1648;
    // 822 obf: bootstrap.bdf._fxm
    method_1649!: typeof Entity.prototype.method_1649;
    // 822 obf: bootstrap.bdf._ji
    method_1650!: typeof Entity.prototype.method_1650;
    // 822 obf: bootstrap.bdf._jh
    method_1178!: typeof Entity.prototype.method_1178;
    // 822 obf: bootstrap.bdf._fxo
    method_1651!: typeof Entity.prototype.method_1651;
    // 822 obf: bootstrap.bdf._fxs
    method_1652!: typeof Entity.prototype.method_1652;
    // 822 obf: bootstrap.bdf._fxu
    method_1653!: typeof Entity.prototype.method_1653;
    // 822 obf: bootstrap.bdf._fxv
    method_1654!: typeof Entity.prototype.method_1654;
    // 822 obf: bootstrap.bdf._fxw
    method_1655!: typeof Entity.prototype.method_1655;
    // 822 obf: bootstrap.bdf._fxx
    method_1656!: typeof Entity.prototype.method_1656;
    // 822 obf: bootstrap.bdf._fxy
    method_1657!: typeof Entity.prototype.method_1657;
    // 822 obf: bootstrap.bdf._fxz
    method_1658!: typeof Entity.prototype.method_1658;
    // 822 obf: bootstrap.bdf._fya
    method_1659!: typeof Entity.prototype.method_1659;
    // 822 obf: bootstrap.bdf._fyb
    method_1660!: typeof Entity.prototype.method_1660;
    // 822 obf: bootstrap.bdf._fyf
    method_1661!: typeof Entity.prototype.method_1661;
    // 822 obf: bootstrap.bdf._fyh
    method_1662!: typeof Entity.prototype.method_1662;
    // 822 obf: bootstrap.bdf._fyj
    method_1663!: typeof Entity.prototype.method_1663;
    // 822 obf: bootstrap.bdf._fyk
    method_1664!: typeof Entity.prototype.method_1664;
    // 822 obf: bootstrap.bdf._fyl
    method_1665!: typeof Entity.prototype.method_1665;
    // 822 obf: bootstrap.bdf._jr
    method_1666!: typeof Entity.prototype.method_1666;
    // 822 obf: bootstrap.bdf._fym
    method_1667!: typeof Entity.prototype.method_1667;
    // 822 obf: bootstrap.bdf._fyo
    method_1668!: typeof Entity.prototype.method_1668;
    // 822 obf: bootstrap.bdf._fyr
    method_1669!: typeof Entity.prototype.method_1669;
    // 822 obf: bootstrap.bdf._fys
    method_1670!: typeof Entity.prototype.method_1670;
    // 822 obf: bootstrap.bdf.node
    node!: {
        method_939: () => { getHeight: () => number };
        method_1642: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_251: (arg0: unknown) => void;
        method_1671: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 822 obf: bootstrap.bdf.parent
    parent!: { method_1641: unknown } | null;
    // 822 obf: bootstrap.bdf._fvf
    field_234!: number;
    // 822 obf: bootstrap.bdf._fvg
    field_1613!: number;
    // 822 obf: bootstrap.bdf._fvi
    field_1614: { field_1615: unknown; field_1616: unknown }[] | undefined;
    // 822 obf: bootstrap.bdf.level
    level!: number;
    // 822 obf: bootstrap.bdf._fuf
    field_1617: unknown;
    // 822 obf: bootstrap.bdf._cue
    world!: {
        method_1672: () => { method_1673: (arg0: number, arg1: number) => boolean };
        method_1674: () => { method_1675: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 822 obf: bootstrap.bdf._fvk
    field_1618!: number;
    // 822 obf: bootstrap.bdf._fvl
    field_1619!: number;
    // 822 obf: bootstrap.bdf._fvn
    field_1620!: boolean;
    // 822 obf: bootstrap.bdf._fvo
    field_1621: unknown;
    // 822 obf: bootstrap.bdf._fvq
    field_1622!: boolean;
    // 822 obf: bootstrap.bdf._fvr
    field_1623!: number;
    // 822 obf: bootstrap.bdf._fxq
    field_1624: unknown;
    // 822 obf: bootstrap.bdf._fvs
    field_1625!: boolean;
    // 822 obf: bootstrap.bdf._fvt
    field_1626!: boolean;
    // 822 obf: bootstrap.bdf._fvv
    field_1627!: boolean;

    // 822 obf: bootstrap.bbz.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: number,
        arg5: { waveAmplitude: number; rotation: Float32Array | number[]; patchOrigin: number[] }[] | undefined
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined) {
            throw new Error('1606 ');
        }
        this.squareX = undefined;
        this.squareZ = undefined;
        this.field_3975 = undefined;
        this.field_3976 = undefined;
        this.waterPatches = null;
        BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_1606, -1);
        this.squareX = arg3;
        this.squareZ = arg4;
        this.field_3975 = arg5;
        this.method_1642(
            AABB(new Float32Array([0, 0, 0]), new Float32Array([MapConstants.field_1145, MapConstants.field_1145, MapConstants.field_1145]))
        );
    }

    // 822 obf: bootstrap.bbz._vwc
    method_3776(): { waveAmplitude: number; rotation: unknown; patchOrigin: number[] }[] | undefined {
        return this.field_3975;
    }

    // 822 obf: bootstrap.bbz._fft
    method_3669(): Water[] | null {
        return this.waterPatches;
    }

    // 822 obf: bootstrap.bbz._ih
    method_1529(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 822 obf: bootstrap._hbq
            method_1994: (arg0: class_81 | undefined) => boolean;
        }
    ): undefined;
    method_1529(
        this: WaterContainer,
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 822 obf: bootstrap._hbq
            method_1994: (arg0: class_81 | undefined) => boolean;
        }
    ): undefined {
        const var1 = this.method_1636();
        const var2 = this.method_1638();
        if (var2 <= LODLevel.HIGH) {
            if (this.waterPatches === null) {
                const var3 = (this.method_1634() as { method_1674: () => unknown }).method_1674();
                const var4 = (var3 as { method_1674: (arg0: number, arg1: number, arg2: number) => unknown }).method_1674(
                    0,
                    this.squareX! * MapConstants.field_1144,
                    this.squareZ! * MapConstants.field_1144
                );
                if (var4 !== null) {
                    if (this.field_3976 === undefined) {
                        let var5 = AssetPriority.field_443;
                        if ((this.method_1355() as { method_1875: () => unknown }).method_1875() === arg0) {
                            var5 += AssetPriority.field_1197;
                        }
                        var5 += AssetPriority.field_1198;
                        this.field_3976 = new class_81(
                            var5,
                            this.squareX,
                            this.squareZ,
                            var2,
                            this.field_3975,
                            var4,
                            MapConstants.field_1144
                        );
                        if (!arg3.method_1994(this.field_3976)) {
                            this.field_3976 = undefined;
                        }
                        return;
                    }
                    const var6 = this.field_3976.method_1420();
                    if (!(var6 as { field_2024: unknown }).field_2024) {
                        return;
                    }
                    if (!(var6 as { field_2026: unknown }).field_2026) {
                        this.field_3976 = undefined;
                        return;
                    }
                    const var7 = this.field_3976.method_1991();
                    if (var7 !== null) {
                        if (this.waterPatches !== null) {
                            this.method_150();
                        }
                        this.waterPatches = new Array<Water>((var7 as typeof var7 & { length: number }).length);
                        for (let var8 = 0; var8 < this.waterPatches.length; var8++) {
                            const var9 = new GraphNode();
                            const var10 = new WaterPatchRenderer({
                                field_236: arg1,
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
                            this.waterPatches[var8] = new Water(var9, this, this.method_1634(), var10);
                            var9.method_1872(this.waterPatches[var8]);
                            (this.method_1355() as { method_1237: (arg0: GraphNode) => void }).method_1237(var9);
                            const var11 = var10.method_2926();
                            var9.method_1876(
                                (var11 as { patchOrigin: number[] }).patchOrigin[0],
                                0,
                                (var11 as { patchOrigin: number[] }).patchOrigin[2]
                            );
                        }
                        this.field_3976.method_1988();
                        this.field_3976 = undefined;
                        (this.method_1355() as { method_1868: (arg0: boolean) => void }).method_1868(true);
                    }
                }
            }
        } else {
            this.method_150();
        }
        this.method_1637(var2);
    }

    // 822 obf: bootstrap.bbz._jk
    method_150(): void {
        if (this.waterPatches !== null) {
            for (let var1 = 0; var1 < this.waterPatches.length; var1++) {
                this.waterPatches[var1].method_150();
                (this.method_1355() as { removeChild: (arg0: unknown) => void }).removeChild(this.waterPatches[var1].method_1355());
            }
            this.waterPatches = null;
        }
    }

    // 822 obf: bootstrap.bbz._bzy
    method_2002(arg0: unknown, arg1: Float32Array | number[]): void {
        if (this.waterPatches !== null) {
            for (let var1 = 0; var1 < this.waterPatches.length; var1++) {
                this.waterPatches[var1].method_2002(arg0, arg1);
            }
        }
    }

    // 822 obf: bootstrap.bbz._hcw
    method_3777(): boolean {
        return this.waterPatches !== null && this.waterPatches.length > 0;
    }

    // 822 obf: bootstrap.bbz._vwe
    method_3778(arg0: Frustum, arg1: unknown, arg2: unknown): (number | undefined)[] {
        let var1 = Number.MAX_VALUE;
        let var2: number | undefined = undefined;
        if (this.waterPatches !== null) {
            for (let var3 = 0; var3 < this.waterPatches.length; var3++) {
                const var4 = this.waterPatches[var3];
                if ((var4.patchData as (| { method_155: () => void; method_2926: () => { width: number; patchOrigin: number[]; length: number; rotation: unknown }; method_156: () => void; method_334: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: Float32Array, arg5: Float32Array | undefined) => void; method_601: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: Float32Array, arg4: Float32Array | undefined) => void; } | undefined) & { field_3965: unknown }).field_3965 && !(var4.patchData as (| { method_155: () => void; method_2926: () => { width: number; patchOrigin: number[]; length: number; rotation: unknown }; method_156: () => void; method_334: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: Float32Array, arg5: Float32Array | undefined) => void; method_601: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: Float32Array, arg4: Float32Array | undefined) => void; } | undefined) & { hasVisibleSurface: unknown }).hasVisibleSurface) {
                    continue;
                }
                const var5 = this.field_3975![var3];
                const var6 = var4.method_1355().method_1820();
                if (!(arg0.method_629 as ((arg0_2: typeof var6) => ReturnType<typeof arg0.method_629>) & typeof arg0.method_629)(var6)) {
                    continue;
                }
                quat4.method_243(var5.rotation, field_6531, field_6530);
                if (Math.abs(field_6530[1]) > 0.95) {
                    const var7 = (var6 as { method_635: (arg0: unknown) => number }).method_635(arg2);
                    if (var7 < var1) {
                        var1 = var7;
                        var2 = var5.patchOrigin[1];
                    }
                }
            }
        }
        return [var2, var1];
    }

    // 822 obf: bootstrap.bbz._vwg
    method_3779(): number | undefined {
        let var1 = 0;
        let var2 = 0;
        for (let var3 = 0; var3 < this.field_3975!.length; var3++) {
            const var4 = this.field_3975![var3];
            quat4.method_243(var4.rotation, field_6531, field_6530);
            if (Math.abs(field_6530[1]) > 0.95) {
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

    // 822 obf: bootstrap.bbz._vwh
    method_3780(arg0: number[]): number | undefined {
        let var1 = Number.MAX_VALUE;
        let var2: number | undefined = undefined;
        for (let var3 = 0; var3 < this.field_3975!.length; var3++) {
            const var4 = this.field_3975![var3];
            quat4.method_243(var4.rotation, field_6531, field_6530);
            if ((Math.abs as ((arg0: boolean) => number) & typeof Math.abs)(field_6530[1] > 0.95)) {
                const var5 = arg0[1] - var4.patchOrigin[1];
                if (var5 > 0 && var5 < var1) {
                    var1 = var5;
                    var2 = var4.patchOrigin[1];
                }
            }
        }
        return var2;
    }

    // 822 obf: bootstrap.bbz._vwi
    method_3781(): number {
        let var1 = 0;
        for (let var2 = 0; var2 < this.field_3975!.length; var2++) {
            if (this.field_3975![var2].waveAmplitude > var1) {
                var1 = this.field_3975![var2].waveAmplitude;
            }
        }
        return var1;
    }

    // 822 obf: bootstrap.bbz._vwk
    method_3782(arg0: number, arg1: number): unknown {
        const var1 = (this.method_1355() as { method_1671: () => unknown }).method_1671();
        const var2 = (this.method_1634() as { method_1674: () => unknown }).method_1674();
        return (var2 as { method_3783: (arg0: number, arg1: number, arg2: number) => unknown }).method_3783(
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
