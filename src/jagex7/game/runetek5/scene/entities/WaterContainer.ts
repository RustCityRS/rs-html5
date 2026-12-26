import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';

import type { Frustum } from '../../../../math/primitives/Frustum';
import { MapConstants } from '../../../../constants/MapConstants';
import { quat4 } from '../../../../glMatrix/quat4';
import { GraphNode } from '../../../../graphics/runetek7/scenegraph/GraphNode';
import { WaterPatchRenderer } from '../../../../graphics/runetek7/water/WaterPatchRenderer';
import { AABB } from '../../../../math/primitives/AABB';
import { AssetPriority } from '../../assetbuilder/AssetPriority';
import { BuildWaterMain } from '../../assetbuilder/jobs/buildwater/BuildWaterMain';
import { LODLevel } from '../../lod/LODLevel';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';
import { Water } from './Water';

// 858 obf: bootstrap.bzn.c
const field_3756 = new Float32Array(3);
// 858 obf: bootstrap.bzn.a
const field_3757 = [0, 1, 0];
// 858 obf: bootstrap.bzn
export class WaterContainer {
    // 858 obf: bootstrap.bzn._cvc
    squareX: number | undefined;
    // 858 obf: bootstrap.bzn._cvd
    squareZ: number | undefined;
    // 858 obf: bootstrap.bzn._wij
    field_1342: { waveAmplitude: number; rotation: Float32Array | number[]; patchOrigin: number[] }[] | undefined;
    // 858 obf: bootstrap.bzn._wik
    field_1343: BuildWaterMain | undefined;
    // 858 obf: bootstrap.bzn._boh
    waterPatches: Water[] | null;
    // 858 obf: bootstrap.td._fts
    getNode!: typeof Entity.prototype.getNode;
    // 858 obf: bootstrap.td._ftt
    getParent!: typeof Entity.prototype.getParent;
    // 858 obf: bootstrap.td._ftv
    setParent!: typeof Entity.prototype.setParent;
    // 858 obf: bootstrap.td._ftx
    getEntityType!: typeof Entity.prototype.getEntityType;
    // 858 obf: bootstrap.td._ftz
    getLevel!: typeof Entity.prototype.getLevel;
    // 858 obf: bootstrap.td._fub
    setLevel!: typeof Entity.prototype.setLevel;
    // 858 obf: bootstrap.td._fuc
    method_1094!: typeof Entity.prototype.method_1094;
    // 858 obf: bootstrap.td._fud
    method_1095!: typeof Entity.prototype.method_1095;
    // 858 obf: bootstrap.td._fuf
    getWorld!: typeof Entity.prototype.getWorld;
    // 858 obf: bootstrap.td._fug
    setWorld!: typeof Entity.prototype.setWorld;
    // 858 obf: bootstrap.td._fuh
    method_1096!: typeof Entity.prototype.method_1096;
    // 858 obf: bootstrap.td._fui
    method_1097!: typeof Entity.prototype.method_1097;
    // 858 obf: bootstrap.td._fuj
    getLOD!: typeof Entity.prototype.getLOD;
    // 858 obf: bootstrap.td._fuk
    method_1098!: typeof Entity.prototype.method_1098;
    // 858 obf: bootstrap.td._ful
    method_1099!: typeof Entity.prototype.method_1099;
    // 858 obf: bootstrap.td._fun
    method_1100!: typeof Entity.prototype.method_1100;
    // 858 obf: bootstrap.td._fup
    getAABB!: typeof Entity.prototype.getAABB;
    // 858 obf: bootstrap.td._fuq
    setAABB!: typeof Entity.prototype.setAABB;
    // 858 obf: bootstrap.td._fus
    method_920!: typeof Entity.prototype.method_920;
    // 858 obf: bootstrap.td._fuu
    method_1101!: typeof Entity.prototype.method_1101;
    // 858 obf: bootstrap.td._fuw
    method_1102!: typeof Entity.prototype.method_1102;
    // 858 obf: bootstrap.td._fux
    method_1103!: typeof Entity.prototype.method_1103;
    // 858 obf: bootstrap.td._fuz
    method_1104!: typeof Entity.prototype.method_1104;
    // 858 obf: bootstrap.td._fva
    method_1105!: typeof Entity.prototype.method_1105;
    // 858 obf: bootstrap.td._bdo
    getPosition!: typeof Entity.prototype.getPosition;
    // 858 obf: bootstrap.td.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 858 obf: bootstrap.td._fvc
    getDrawSortMode!: typeof Entity.prototype.getDrawSortMode;
    // 858 obf: bootstrap.td._fve
    method_1106!: typeof Entity.prototype.method_1106;
    // 858 obf: bootstrap.td._it
    method_1107!: typeof Entity.prototype.method_1107;
    // 858 obf: bootstrap.td._ir
    method_806!: typeof Entity.prototype.method_806;
    // 858 obf: bootstrap.td._fvf
    method_1108!: typeof Entity.prototype.method_1108;
    // 858 obf: bootstrap.td._fvh
    method_1109!: typeof Entity.prototype.method_1109;
    // 858 obf: bootstrap.td._fvj
    method_1110!: typeof Entity.prototype.method_1110;
    // 858 obf: bootstrap.td._fvk
    method_1111!: typeof Entity.prototype.method_1111;
    // 858 obf: bootstrap.td._fvm
    method_1112!: typeof Entity.prototype.method_1112;
    // 858 obf: bootstrap.td._fvo
    method_1113!: typeof Entity.prototype.method_1113;
    // 858 obf: bootstrap.td._fvp
    method_1114!: typeof Entity.prototype.method_1114;
    // 858 obf: bootstrap.td._fvq
    method_1115!: typeof Entity.prototype.method_1115;
    // 858 obf: bootstrap.td._fvr
    method_1116!: typeof Entity.prototype.method_1116;
    // 858 obf: bootstrap.td._fvt
    method_1117!: typeof Entity.prototype.method_1117;
    // 858 obf: bootstrap.td._fvx
    method_1118!: typeof Entity.prototype.method_1118;
    // 858 obf: bootstrap.td._fvy
    method_1119!: typeof Entity.prototype.method_1119;
    // 858 obf: bootstrap.td._fvz
    method_1120!: typeof Entity.prototype.method_1120;
    // 858 obf: bootstrap.td._fwb
    method_1121!: typeof Entity.prototype.method_1121;
    // 858 obf: bootstrap.td._fwc
    getOverlayHeight!: typeof Entity.prototype.getOverlayHeight;
    // 858 obf: bootstrap.td._jf
    method_1122!: typeof Entity.prototype.method_1122;
    // 858 obf: bootstrap.td._fwd
    method_1123!: typeof Entity.prototype.method_1123;
    // 858 obf: bootstrap.td._fwf
    method_1124!: typeof Entity.prototype.method_1124;
    // 858 obf: bootstrap.td._fwh
    method_1093!: typeof Entity.prototype.method_1093;
    // 858 obf: bootstrap.td._fwi
    method_1092!: typeof Entity.prototype.method_1092;
    // 858 obf: bootstrap.td.node
    node!: {
        getAABB: () => { getHeight: () => number };
        setAABB: (arg0: Float32Array<ArrayBufferLike>) => void;
        getTranslation: (arg0: unknown) => void;
        getWorldTranslation: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 858 obf: bootstrap.td.parent
    parent!: { method_1100: unknown } | null;
    // 858 obf: bootstrap.td._fta
    entityType!: number;
    // 858 obf: bootstrap.td._ftb
    field_1099!: number;
    // 858 obf: bootstrap.td._ftd
    field_1100: { field_1101: unknown; field_1102: unknown }[] | undefined;
    // 858 obf: bootstrap.td.level
    level!: number;
    // 858 obf: bootstrap.td._fsd
    field_1103: unknown;
    // 858 obf: bootstrap.td._clq
    world!: {
        method_1125: () => { isLinkBelow: (arg0: number, arg1: number) => boolean };
        getHeightMap: () => { method_1126: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 858 obf: bootstrap.td._fte
    field_1104!: number;
    // 858 obf: bootstrap.td._ftf
    field_1105!: number;
    // 858 obf: bootstrap.td._ftg
    field_1106!: boolean;
    // 858 obf: bootstrap.td._fti
    field_1107: unknown;
    // 858 obf: bootstrap.td._ftk
    field_1108!: boolean;
    // 858 obf: bootstrap.td._ftm
    field_1109!: number;
    // 858 obf: bootstrap.td._fvg
    field_1110: unknown;
    // 858 obf: bootstrap.td._fto
    field_1111!: boolean;
    // 858 obf: bootstrap.td._ftq
    field_1112!: boolean;
    // 858 obf: bootstrap.td._ftr
    field_1113!: boolean;

    // 858 obf: bootstrap.bzn.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: number,
        arg5: { waveAmplitude: number; rotation: Float32Array | number[]; patchOrigin: number[] }[] | undefined
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined) {
            throw new Error('1751 ');
        }
        this.squareX = undefined;
        this.squareZ = undefined;
        this.field_1342 = undefined;
        this.field_1343 = undefined;
        this.waterPatches = null;
        BrowserRuntime.method_15(this, Entity, arg0, arg1, arg2, EntityType.WATERCONTAINER, -1);
        this.squareX = arg3;
        this.squareZ = arg4;
        this.field_1342 = arg5;
        this.setAABB(
            AABB(
                new Float32Array([0, 0, 0]),
                new Float32Array([MapConstants.FINE_PER_SQUARE, MapConstants.FINE_PER_SQUARE, MapConstants.FINE_PER_SQUARE])
            )
        );
    }

    // 858 obf: bootstrap.bzn._wil
    method_1346(): { waveAmplitude: number; rotation: unknown; patchOrigin: number[] }[] | undefined {
        return this.field_1342;
    }

    // 858 obf: bootstrap.bzn._fcb
    getWaterPatches(): Water[] | null {
        return this.waterPatches;
    }

    // 858 obf: bootstrap.bzn._hw
    build(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 858 obf: bootstrap._hav
            method_636: (arg0: BuildWaterMain | undefined) => boolean;
        }
    ): undefined;
    build(
        this: WaterContainer,
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 858 obf: bootstrap._hav
            method_636: (arg0: BuildWaterMain | undefined) => boolean;
        }
    ): undefined {
        const var1 = this.method_1096();
        const var2 = this.getLOD();
        if (var2 <= LODLevel.HIGH) {
            if (this.waterPatches === null) {
                const var3 = (this.getWorld() as { getHeightMap: () => unknown }).getHeightMap();
                const var4 = (var3 as { getHeightMap: (arg0: number, arg1: number, arg2: number) => unknown }).getHeightMap(
                    0,
                    this.squareX! * MapConstants.TILES_PER_SQUARE,
                    this.squareZ! * MapConstants.TILES_PER_SQUARE
                );
                if (var4 !== null) {
                    if (this.field_1343 === undefined) {
                        let var5 = AssetPriority.WATER;
                        if ((this.getNode() as { getVisibilityTestCycle: () => unknown }).getVisibilityTestCycle() === arg0) {
                            var5 += AssetPriority.field_1190;
                        }
                        var5 += AssetPriority.field_1191;
                        this.field_1343 = new BuildWaterMain(
                            var5,
                            this.squareX,
                            this.squareZ,
                            var2,
                            this.field_1342,
                            var4,
                            MapConstants.TILES_PER_SQUARE
                        );
                        if (!arg3.method_636(this.field_1343)) {
                            this.field_1343 = undefined;
                        }
                        return;
                    }
                    const var6 = this.field_1343.getStatus();
                    if (!(var6 as { completed: unknown }).completed) {
                        return;
                    }
                    if (!(var6 as { successful: unknown }).successful) {
                        this.field_1343 = undefined;
                        return;
                    }
                    const var7 = this.field_1343.method_614();
                    if (var7 !== null) {
                        if (this.waterPatches !== null) {
                            this.destroy();
                        }
                        this.waterPatches = new Array<Water>((var7 as typeof var7 & { length: number }).length);
                        for (let var8 = 0; var8 < this.waterPatches.length; var8++) {
                            const var9 = new GraphNode();
                            const var10 = new WaterPatchRenderer({
                                field_33: arg1,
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
                            this.waterPatches[var8] = new Water(var9, this, this.getWorld(), var10);
                            var9.setEntity(this.waterPatches[var8]);
                            (this.getNode() as { addChild: (arg0: GraphNode) => void }).addChild(var9);
                            const var11 = var10.method_1292();
                            var9.setPositionXYZ(
                                (var11 as { patchOrigin: number[] }).patchOrigin[0],
                                0,
                                (var11 as { patchOrigin: number[] }).patchOrigin[2]
                            );
                        }
                        this.field_1343.method_603();
                        this.field_1343 = undefined;
                        (this.getNode() as { unionAABBWithChildren: (arg0: boolean) => void }).unionAABBWithChildren(true);
                    }
                }
            }
        } else {
            this.destroy();
        }
        this.method_1097(var2);
    }

    // 858 obf: bootstrap.bzn._iv
    destroy(): void {
        if (this.waterPatches !== null) {
            for (let var1 = 0; var1 < this.waterPatches.length; var1++) {
                this.waterPatches[var1].destroy();
                (this.getNode() as { removeChild: (arg0: unknown) => void }).removeChild(this.waterPatches[var1].getNode());
            }
            this.waterPatches = null;
        }
    }

    // 858 obf: bootstrap.bzn._car
    method_1150(arg0: unknown, arg1: Float32Array | number[]): void {
        if (this.waterPatches !== null) {
            for (let var1 = 0; var1 < this.waterPatches.length; var1++) {
                this.waterPatches[var1].method_1150(arg0, arg1);
            }
        }
    }

    // 858 obf: bootstrap.bzn._hcd
    method_1347(): boolean {
        return this.waterPatches !== null && this.waterPatches.length > 0;
    }

    // 858 obf: bootstrap.bzn._win
    method_1348(arg0: Frustum, arg1: unknown, arg2: unknown): (number | undefined)[] {
        let var1 = Number.MAX_VALUE;
        let var2: number | undefined = undefined;
        if (this.waterPatches !== null) {
            for (let var3 = 0; var3 < this.waterPatches.length; var3++) {
                const var4 = this.waterPatches[var3];
                if ((var4.patchData as typeof var4.patchData & { field_1289: unknown }).field_1289 && !(var4.patchData as typeof var4.patchData & { hasVisibleSurface: unknown }).hasVisibleSurface) {
                    continue;
                }
                const var5 = this.field_1342![var3];
                const var6 = var4.getNode().getWorldBoundingBox();
                if (!(arg0.intersectsBox as ((arg0_2: typeof var6) => ReturnType<typeof arg0.intersectsBox>) & typeof arg0.intersectsBox)(var6)) {
                    continue;
                }
                quat4.multiplyVec3(var5.rotation, field_3757, field_3756);
                if (Math.abs(field_3756[1]) > 0.95) {
                    const var7 = (var6 as { method_512: (arg0: unknown) => number }).method_512(arg2);
                    if (var7 < var1) {
                        var1 = var7;
                        var2 = var5.patchOrigin[1];
                    }
                }
            }
        }
        return [var2, var1];
    }

    // 858 obf: bootstrap.bzn._wip
    method_1349(): number | undefined {
        let var1 = 0;
        let var2 = 0;
        for (let var3 = 0; var3 < this.field_1342!.length; var3++) {
            const var4 = this.field_1342![var3];
            quat4.multiplyVec3(var4.rotation, field_3757, field_3756);
            if (Math.abs(field_3756[1]) > 0.95) {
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

    // 858 obf: bootstrap.bzn._wir
    method_1350(arg0: number[]): number | undefined {
        let var1 = Number.MAX_VALUE;
        let var2: number | undefined = undefined;
        for (let var3 = 0; var3 < this.field_1342!.length; var3++) {
            const var4 = this.field_1342![var3];
            quat4.multiplyVec3(var4.rotation, field_3757, field_3756);
            if (Math.abs(field_3756[1]) > 0.95) {
                const var5 = arg0[1] - var4.patchOrigin[1];
                if (var5 > 0 && var5 < var1) {
                    var1 = var5;
                    var2 = var4.patchOrigin[1];
                }
            }
        }
        return var2;
    }

    // 858 obf: bootstrap.bzn._wis
    method_1351(): number {
        let var1 = 0;
        for (let var2 = 0; var2 < this.field_1342!.length; var2++) {
            if (this.field_1342![var2].waveAmplitude > var1) {
                var1 = this.field_1342![var2].waveAmplitude;
            }
        }
        return var1;
    }

    // 858 obf: bootstrap.bzn._wit
    method_1352(arg0: number, arg1: number): unknown {
        const var1 = (this.getNode() as { getWorldTranslation: () => unknown }).getWorldTranslation();
        const var2 = (this.getWorld() as { getHeightMap: () => unknown }).getHeightMap();
        return (var2 as { getFineWaterDepth: (arg0: number, arg1: number, arg2: number) => unknown }).getFineWaterDepth(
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
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
