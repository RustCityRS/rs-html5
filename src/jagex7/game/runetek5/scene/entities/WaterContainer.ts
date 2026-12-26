import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';

import type { Frustum } from '../../../../math/primitives/Frustum';
import { MapConstants } from '../../../../constants/MapConstants';
import { quat4 } from '../../../../glMatrix/quat4';
import { GraphNode } from '../../../../graphics/runetek7/scenegraph/GraphNode';
import { WaterPatchRenderer } from '../../../../graphics/runetek7/water/WaterPatchRenderer';
import { AABB } from '../../../../math/primitives/AABB';
import { class_25 } from '../../../../unidentified/class_25';
import { AssetPriority } from '../../assetbuilder/AssetPriority';
import { LODLevel } from '../../lod/LODLevel';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';
import { Water } from './Water';

// Candidate method: _hw = build
// Candidate method: _iq = destroy

// 780 obf: bootstrap.byu.c
const field_6057 = new Float32Array(3);
// 780 obf: bootstrap.byu.a
const field_6058 = [0, 1, 0];
// 780 obf: bootstrap.byu
export class WaterContainer {
    // 780 obf: bootstrap.byu._csz
    squareX: number | undefined;
    // 780 obf: bootstrap.byu._ctb
    squareZ: number | undefined;
    // 780 obf: bootstrap.byu._utb
    field_3738: { waveAmplitude: number; rotation: Float32Array | number[]; patchOrigin: number[] }[] | undefined;
    // 780 obf: bootstrap.byu._utc
    field_3739: class_25 | undefined;
    // 780 obf: bootstrap.byu._bns
    waterPatches: Water[] | null;
    // 780 obf: bootstrap.kf._fqg
    method_1100!: typeof Entity.prototype.method_1100;
    // 780 obf: bootstrap.kf._fqi
    method_1090!: typeof Entity.prototype.method_1090;
    // 780 obf: bootstrap.kf._fqk
    method_1393!: typeof Entity.prototype.method_1393;
    // 780 obf: bootstrap.kf._fql
    method_604!: typeof Entity.prototype.method_604;
    // 780 obf: bootstrap.kf._fqn
    method_1394!: typeof Entity.prototype.method_1394;
    // 780 obf: bootstrap.kf._fqo
    method_1395!: typeof Entity.prototype.method_1395;
    // 780 obf: bootstrap.kf._fqq
    method_1396!: typeof Entity.prototype.method_1396;
    // 780 obf: bootstrap.kf._fqs
    method_1397!: typeof Entity.prototype.method_1397;
    // 780 obf: bootstrap.kf._fqu
    method_1398!: typeof Entity.prototype.method_1398;
    // 780 obf: bootstrap.kf._fqv
    method_1399!: typeof Entity.prototype.method_1399;
    // 780 obf: bootstrap.kf._fqw
    method_1400!: typeof Entity.prototype.method_1400;
    // 780 obf: bootstrap.kf._fqx
    method_1401!: typeof Entity.prototype.method_1401;
    // 780 obf: bootstrap.kf._fqy
    method_1402!: typeof Entity.prototype.method_1402;
    // 780 obf: bootstrap.kf._fqz
    method_1403!: typeof Entity.prototype.method_1403;
    // 780 obf: bootstrap.kf._fra
    method_1404!: typeof Entity.prototype.method_1404;
    // 780 obf: bootstrap.kf._frc
    method_1405!: typeof Entity.prototype.method_1405;
    // 780 obf: bootstrap.kf._frd
    method_1058!: typeof Entity.prototype.method_1058;
    // 780 obf: bootstrap.kf._fre
    method_1406!: typeof Entity.prototype.method_1406;
    // 780 obf: bootstrap.kf._frg
    method_1359!: typeof Entity.prototype.method_1359;
    // 780 obf: bootstrap.kf._frh
    method_1407!: typeof Entity.prototype.method_1407;
    // 780 obf: bootstrap.kf._frj
    method_1408!: typeof Entity.prototype.method_1408;
    // 780 obf: bootstrap.kf._frl
    method_1409!: typeof Entity.prototype.method_1409;
    // 780 obf: bootstrap.kf._frn
    method_1410!: typeof Entity.prototype.method_1410;
    // 780 obf: bootstrap.kf._fro
    method_1411!: typeof Entity.prototype.method_1411;
    // 780 obf: bootstrap.kf._bdj
    method_842!: typeof Entity.prototype.method_842;
    // 780 obf: bootstrap.kf.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 780 obf: bootstrap.kf._frq
    method_1412!: typeof Entity.prototype.method_1412;
    // 780 obf: bootstrap.kf._frs
    method_1413!: typeof Entity.prototype.method_1413;
    // 780 obf: bootstrap.kf._io
    method_1414!: typeof Entity.prototype.method_1414;
    // 780 obf: bootstrap.kf._il
    method_1348!: typeof Entity.prototype.method_1348;
    // 780 obf: bootstrap.kf._frt
    method_1415!: typeof Entity.prototype.method_1415;
    // 780 obf: bootstrap.kf._frx
    method_1416!: typeof Entity.prototype.method_1416;
    // 780 obf: bootstrap.kf._frz
    method_1417!: typeof Entity.prototype.method_1417;
    // 780 obf: bootstrap.kf._fsb
    method_1418!: typeof Entity.prototype.method_1418;
    // 780 obf: bootstrap.kf._fsd
    method_1419!: typeof Entity.prototype.method_1419;
    // 780 obf: bootstrap.kf._fsf
    method_1420!: typeof Entity.prototype.method_1420;
    // 780 obf: bootstrap.kf._fsh
    method_1421!: typeof Entity.prototype.method_1421;
    // 780 obf: bootstrap.kf._fsj
    method_1422!: typeof Entity.prototype.method_1422;
    // 780 obf: bootstrap.kf._fsk
    method_1423!: typeof Entity.prototype.method_1423;
    // 780 obf: bootstrap.kf._fsm
    method_1424!: typeof Entity.prototype.method_1424;
    // 780 obf: bootstrap.kf._fsr
    method_1425!: typeof Entity.prototype.method_1425;
    // 780 obf: bootstrap.kf._fst
    method_1426!: typeof Entity.prototype.method_1426;
    // 780 obf: bootstrap.kf._fsv
    method_1427!: typeof Entity.prototype.method_1427;
    // 780 obf: bootstrap.kf._fsw
    method_1428!: typeof Entity.prototype.method_1428;
    // 780 obf: bootstrap.kf._fsx
    method_1429!: typeof Entity.prototype.method_1429;
    // 780 obf: bootstrap.kf._jb
    method_1430!: typeof Entity.prototype.method_1430;
    // 780 obf: bootstrap.kf._fsz
    method_1431!: typeof Entity.prototype.method_1431;
    // 780 obf: bootstrap.kf._ftb
    method_1432!: typeof Entity.prototype.method_1432;
    // 780 obf: bootstrap.kf._fte
    method_1433!: typeof Entity.prototype.method_1433;
    // 780 obf: bootstrap.kf._ftg
    method_1434!: typeof Entity.prototype.method_1434;
    // 780 obf: bootstrap.kf.node
    node!: {
        method_1058: () => { getHeight: () => number };
        method_1406: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_46: (arg0: unknown) => void;
        method_1435: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 780 obf: bootstrap.kf.parent
    parent!: { method_1405: unknown } | null;
    // 780 obf: bootstrap.kf._fpm
    field_855!: number;
    // 780 obf: bootstrap.kf._fpo
    field_1393!: number;
    // 780 obf: bootstrap.kf._fpq
    field_1394: { field_1395: unknown; field_1396: unknown }[] | undefined;
    // 780 obf: bootstrap.kf.level
    level!: number;
    // 780 obf: bootstrap.kf._fon
    field_1397: unknown;
    // 780 obf: bootstrap.kf._csx
    world!: {
        method_1436: () => { method_1437: (arg0: number, arg1: number) => boolean };
        method_1438: () => { method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 780 obf: bootstrap.kf._fpt
    field_1398!: number;
    // 780 obf: bootstrap.kf._fpv
    field_1399!: number;
    // 780 obf: bootstrap.kf._fpx
    field_1400!: boolean;
    // 780 obf: bootstrap.kf._fpz
    field_1401: unknown;
    // 780 obf: bootstrap.kf._fqa
    field_1402!: boolean;
    // 780 obf: bootstrap.kf._fqb
    field_1403!: number;
    // 780 obf: bootstrap.kf._frv
    field_1404: unknown;
    // 780 obf: bootstrap.kf._fqd
    field_1405!: boolean;
    // 780 obf: bootstrap.kf._fqe
    field_1406!: boolean;
    // 780 obf: bootstrap.kf._fqf
    field_1407!: boolean;

    // 780 obf: bootstrap.byu.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: number,
        arg5: { waveAmplitude: number; rotation: Float32Array | number[]; patchOrigin: number[] }[] | undefined
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined) {
            throw new Error('1463 ');
        }
        this.squareX = undefined;
        this.squareZ = undefined;
        this.field_3738 = undefined;
        this.field_3739 = undefined;
        this.waterPatches = null;
        BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_1451, -1);
        this.squareX = arg3;
        this.squareZ = arg4;
        this.field_3738 = arg5;
        this.method_1406(
            AABB(new Float32Array([0, 0, 0]), new Float32Array([MapConstants.field_949, MapConstants.field_949, MapConstants.field_949]))
        );
    }

    // 780 obf: bootstrap.byu._ute
    method_3387(): { waveAmplitude: number; rotation: unknown; patchOrigin: number[] }[] | undefined {
        return this.field_3738;
    }

    // 780 obf: bootstrap.byu._fag
    method_3388(): Water[] | null {
        return this.waterPatches;
    }

    // 780 obf: bootstrap.byu._hw
    method_1470(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 780 obf: bootstrap._gvr
            method_1778: (arg0: class_25 | undefined) => boolean;
        }
    ): undefined;
    method_1470(
        this: WaterContainer,
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 780 obf: bootstrap._gvr
            method_1778: (arg0: class_25 | undefined) => boolean;
        }
    ): undefined {
        const var1 = this.method_1400();
        const var2 = this.method_1402();
        if (var2 <= LODLevel.HIGH) {
            if (this.waterPatches === null) {
                const var3 = (this.method_1398() as { method_1438: () => unknown }).method_1438();
                const var4 = (var3 as { method_1438: (arg0: number, arg1: number, arg2: number) => unknown }).method_1438(
                    0,
                    this.squareX! * MapConstants.field_948,
                    this.squareZ! * MapConstants.field_948
                );
                if (var4 !== null) {
                    if (this.field_3739 === undefined) {
                        let var5 = AssetPriority.field_514;
                        if ((this.method_1100() as { method_1541: () => unknown }).method_1541() === arg0) {
                            var5 += AssetPriority.field_526;
                        }
                        var5 += AssetPriority.field_527;
                        this.field_3739 = new class_25(
                            var5,
                            this.squareX,
                            this.squareZ,
                            var2,
                            this.field_3738,
                            var4,
                            MapConstants.field_948
                        );
                        if (!arg3.method_1778(this.field_3739)) {
                            this.field_3739 = undefined;
                        }
                        return;
                    }
                    const var6 = this.field_3739.method_1771();
                    if (!(var6 as { field_2181: unknown }).field_2181) {
                        return;
                    }
                    if (!(var6 as { field_2185: unknown }).field_2185) {
                        this.field_3739 = undefined;
                        return;
                    }
                    const var7 = this.field_3739.method_1792();
                    if (var7 !== null) {
                        if (this.waterPatches !== null) {
                            this.method_607();
                        }
                        this.waterPatches = new Array<Water>((var7 as typeof var7 & { length: number }).length);
                        for (let var8 = 0; var8 < this.waterPatches.length; var8++) {
                            const var9 = new GraphNode();
                            const var10 = new WaterPatchRenderer({
                                field_266: arg1,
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
                            this.waterPatches[var8] = new Water(var9, this, this.method_1398(), var10);
                            var9.method_1537(this.waterPatches[var8]);
                            (this.method_1100() as { method_1092: (arg0: GraphNode) => void }).method_1092(var9);
                            const var11 = var10.method_3375();
                            var9.method_1542(
                                (var11 as { patchOrigin: number[] }).patchOrigin[0],
                                0,
                                (var11 as { patchOrigin: number[] }).patchOrigin[2]
                            );
                        }
                        this.field_3739.method_1788();
                        this.field_3739 = undefined;
                        (this.method_1100() as { method_1532: (arg0: boolean) => void }).method_1532(true);
                    }
                }
            }
        } else {
            this.method_607();
        }
        this.method_1401(var2);
    }

    // 780 obf: bootstrap.byu._iq
    method_607(): void {
        if (this.waterPatches !== null) {
            for (let var1 = 0; var1 < this.waterPatches.length; var1++) {
                this.waterPatches[var1].method_607();
                (this.method_1100() as { removeChild: (arg0: unknown) => void }).removeChild(this.waterPatches[var1].method_1100());
            }
            this.waterPatches = null;
        }
    }

    // 780 obf: bootstrap.byu._bzq
    method_2607(arg0: unknown, arg1: Float32Array | number[]): void {
        if (this.waterPatches !== null) {
            for (let var1 = 0; var1 < this.waterPatches.length; var1++) {
                this.waterPatches[var1].method_2607(arg0, arg1);
            }
        }
    }

    // 780 obf: bootstrap.byu._gwy
    method_3389(): boolean {
        return this.waterPatches !== null && this.waterPatches.length > 0;
    }

    // 780 obf: bootstrap.byu._utg
    method_3390(arg0: Frustum, arg1: unknown, arg2: unknown): (number | undefined)[] {
        let var1 = Number.MAX_VALUE;
        let var2: number | undefined = undefined;
        if (this.waterPatches !== null) {
            for (let var3 = 0; var3 < this.waterPatches.length; var3++) {
                const var4 = this.waterPatches[var3];
                if ((var4.patchData as (| { method_574: () => void; method_3375: () => { width: number; patchOrigin: number[]; length: number; rotation: unknown }; method_582: () => void; method_707: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: Float32Array, arg5: Float32Array | undefined) => void; method_768: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: Float32Array, arg4: Float32Array | undefined) => void; } | undefined) & { field_3728: unknown }).field_3728 && !(var4.patchData as (| { method_574: () => void; method_3375: () => { width: number; patchOrigin: number[]; length: number; rotation: unknown }; method_582: () => void; method_707: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: Float32Array, arg5: Float32Array | undefined) => void; method_768: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: Float32Array, arg4: Float32Array | undefined) => void; } | undefined) & { hasVisibleSurface: unknown }).hasVisibleSurface) {
                    continue;
                }
                const var5 = this.field_3738![var3];
                const var6 = var4.method_1100().method_1535();
                if (!(arg0.method_1028 as ((arg0_2: typeof var6) => ReturnType<typeof arg0.method_1028>) & typeof arg0.method_1028)(var6)) {
                    continue;
                }
                quat4.method_38(var5.rotation, field_6058, field_6057);
                if (Math.abs(field_6057[1]) > 0.95) {
                    const var7 = (var6 as { method_1034: (arg0: unknown) => number }).method_1034(arg2);
                    if (var7 < var1) {
                        var1 = var7;
                        var2 = var5.patchOrigin[1];
                    }
                }
            }
        }
        return [var2, var1];
    }

    // 780 obf: bootstrap.byu._uti
    method_3391(): number | undefined {
        let var1 = 0;
        let var2 = 0;
        for (let var3 = 0; var3 < this.field_3738!.length; var3++) {
            const var4 = this.field_3738![var3];
            quat4.method_38(var4.rotation, field_6058, field_6057);
            if (Math.abs(field_6057[1]) > 0.95) {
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

    // 780 obf: bootstrap.byu._utk
    method_3392(arg0: number[]): number | undefined {
        let var1 = Number.MAX_VALUE;
        let var2: number | undefined = undefined;
        for (let var3 = 0; var3 < this.field_3738!.length; var3++) {
            const var4 = this.field_3738![var3];
            quat4.method_38(var4.rotation, field_6058, field_6057);
            if ((Math.abs as ((arg0: boolean) => number) & typeof Math.abs)(field_6057[1] > 0.95)) {
                const var5 = arg0[1] - var4.patchOrigin[1];
                if (var5 > 0 && var5 < var1) {
                    var1 = var5;
                    var2 = var4.patchOrigin[1];
                }
            }
        }
        return var2;
    }

    // 780 obf: bootstrap.byu._utm
    method_3393(): number {
        let var1 = 0;
        for (let var2 = 0; var2 < this.field_3738!.length; var2++) {
            if (this.field_3738![var2].waveAmplitude > var1) {
                var1 = this.field_3738![var2].waveAmplitude;
            }
        }
        return var1;
    }

    // 780 obf: bootstrap.byu._uto
    method_3394(arg0: number, arg1: number): unknown {
        const var1 = (this.method_1100() as { method_1435: () => unknown }).method_1435();
        const var2 = (this.method_1398() as { method_1438: () => unknown }).method_1438();
        return (var2 as { method_3395: (arg0: number, arg1: number, arg2: number) => unknown }).method_3395(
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
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
