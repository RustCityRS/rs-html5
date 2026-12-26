import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';

import type { Frustum } from '../../../../math/primitives/Frustum';
import { MapConstants } from '../../../../constants/MapConstants';
import { quat4 } from '../../../../glMatrix/quat4';
import { GraphNode } from '../../../../graphics/runetek7/scenegraph/GraphNode';
import { WaterPatchRenderer } from '../../../../graphics/runetek7/water/WaterPatchRenderer';
import { AABB } from '../../../../math/primitives/AABB';
import { class_8 } from '../../../../unidentified/class_8';
import { AssetPriority } from '../../assetbuilder/AssetPriority';
import { LODLevel } from '../../lod/LODLevel';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';
import { Water } from './Water';

// Candidate method: _ic = build
// Candidate method: _jc = destroy

// 789 obf: bootstrap.bsl.c
const field_6090 = new Float32Array(3);
// 789 obf: bootstrap.bsl.a
const field_6091 = [0, 1, 0];
// 789 obf: bootstrap.bsl
export class WaterContainer {
    // 789 obf: bootstrap.bsl._ctn
    squareX: number | undefined;
    // 789 obf: bootstrap.bsl._ctp
    squareZ: number | undefined;
    // 789 obf: bootstrap.bsl._vgq
    field_3609: { waveAmplitude: number; rotation: Float32Array | number[]; patchOrigin: number[] }[] | undefined;
    // 789 obf: bootstrap.bsl._vgs
    field_3610: class_8 | undefined;
    // 789 obf: bootstrap.bsl._bnh
    waterPatches: Water[] | null;
    // 789 obf: bootstrap.lc._fsp
    method_1266!: typeof Entity.prototype.method_1266;
    // 789 obf: bootstrap.lc._fsr
    method_435!: typeof Entity.prototype.method_435;
    // 789 obf: bootstrap.lc._fss
    method_1392!: typeof Entity.prototype.method_1392;
    // 789 obf: bootstrap.lc._fsu
    method_165!: typeof Entity.prototype.method_165;
    // 789 obf: bootstrap.lc._fsv
    method_1393!: typeof Entity.prototype.method_1393;
    // 789 obf: bootstrap.lc._fsx
    method_1394!: typeof Entity.prototype.method_1394;
    // 789 obf: bootstrap.lc._fsy
    method_1395!: typeof Entity.prototype.method_1395;
    // 789 obf: bootstrap.lc._fsz
    method_1396!: typeof Entity.prototype.method_1396;
    // 789 obf: bootstrap.lc._ftb
    method_1397!: typeof Entity.prototype.method_1397;
    // 789 obf: bootstrap.lc._ftd
    method_1398!: typeof Entity.prototype.method_1398;
    // 789 obf: bootstrap.lc._ftf
    method_1399!: typeof Entity.prototype.method_1399;
    // 789 obf: bootstrap.lc._fth
    method_1400!: typeof Entity.prototype.method_1400;
    // 789 obf: bootstrap.lc._fti
    method_1401!: typeof Entity.prototype.method_1401;
    // 789 obf: bootstrap.lc._ftk
    method_1402!: typeof Entity.prototype.method_1402;
    // 789 obf: bootstrap.lc._ftm
    method_1403!: typeof Entity.prototype.method_1403;
    // 789 obf: bootstrap.lc._fto
    method_1404!: typeof Entity.prototype.method_1404;
    // 789 obf: bootstrap.lc._ftq
    method_1005!: typeof Entity.prototype.method_1005;
    // 789 obf: bootstrap.lc._fts
    method_1405!: typeof Entity.prototype.method_1405;
    // 789 obf: bootstrap.lc._ftt
    method_1391!: typeof Entity.prototype.method_1391;
    // 789 obf: bootstrap.lc._ftu
    method_1406!: typeof Entity.prototype.method_1406;
    // 789 obf: bootstrap.lc._ftw
    method_1407!: typeof Entity.prototype.method_1407;
    // 789 obf: bootstrap.lc._ftx
    method_1408!: typeof Entity.prototype.method_1408;
    // 789 obf: bootstrap.lc._ftz
    method_1409!: typeof Entity.prototype.method_1409;
    // 789 obf: bootstrap.lc._fua
    method_1410!: typeof Entity.prototype.method_1410;
    // 789 obf: bootstrap.lc._bct
    method_573!: typeof Entity.prototype.method_573;
    // 789 obf: bootstrap.lc.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 789 obf: bootstrap.lc._fuc
    method_1411!: typeof Entity.prototype.method_1411;
    // 789 obf: bootstrap.lc._fue
    method_1412!: typeof Entity.prototype.method_1412;
    // 789 obf: bootstrap.lc._ja
    method_1413!: typeof Entity.prototype.method_1413;
    // 789 obf: bootstrap.lc._iv
    method_1414!: typeof Entity.prototype.method_1414;
    // 789 obf: bootstrap.lc._fuf
    method_1415!: typeof Entity.prototype.method_1415;
    // 789 obf: bootstrap.lc._fui
    method_1416!: typeof Entity.prototype.method_1416;
    // 789 obf: bootstrap.lc._fuk
    method_1417!: typeof Entity.prototype.method_1417;
    // 789 obf: bootstrap.lc._fum
    method_1418!: typeof Entity.prototype.method_1418;
    // 789 obf: bootstrap.lc._fun
    method_1419!: typeof Entity.prototype.method_1419;
    // 789 obf: bootstrap.lc._fup
    method_1420!: typeof Entity.prototype.method_1420;
    // 789 obf: bootstrap.lc._fut
    method_1421!: typeof Entity.prototype.method_1421;
    // 789 obf: bootstrap.lc._fuu
    method_1422!: typeof Entity.prototype.method_1422;
    // 789 obf: bootstrap.lc._fuw
    method_1423!: typeof Entity.prototype.method_1423;
    // 789 obf: bootstrap.lc._fux
    method_1424!: typeof Entity.prototype.method_1424;
    // 789 obf: bootstrap.lc._fvd
    method_1425!: typeof Entity.prototype.method_1425;
    // 789 obf: bootstrap.lc._fvf
    method_1426!: typeof Entity.prototype.method_1426;
    // 789 obf: bootstrap.lc._fvh
    method_1427!: typeof Entity.prototype.method_1427;
    // 789 obf: bootstrap.lc._fvj
    method_1428!: typeof Entity.prototype.method_1428;
    // 789 obf: bootstrap.lc._fvl
    method_1429!: typeof Entity.prototype.method_1429;
    // 789 obf: bootstrap.lc._jk
    method_1430!: typeof Entity.prototype.method_1430;
    // 789 obf: bootstrap.lc._fvn
    method_1431!: typeof Entity.prototype.method_1431;
    // 789 obf: bootstrap.lc._fvp
    method_1432!: typeof Entity.prototype.method_1432;
    // 789 obf: bootstrap.lc._fvr
    method_1433!: typeof Entity.prototype.method_1433;
    // 789 obf: bootstrap.lc._fvt
    method_1434!: typeof Entity.prototype.method_1434;
    // 789 obf: bootstrap.lc.node
    node!: {
        method_1005: () => { getHeight: () => number };
        method_1405: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_422: (arg0: unknown) => void;
        method_1435: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 789 obf: bootstrap.lc.parent
    parent!: { method_1404: unknown } | null;
    // 789 obf: bootstrap.lc._frx
    field_235!: number;
    // 789 obf: bootstrap.lc._fry
    field_1407!: number;
    // 789 obf: bootstrap.lc._frz
    field_1408: { field_1409: unknown; field_1410: unknown }[] | undefined;
    // 789 obf: bootstrap.lc.level
    level!: number;
    // 789 obf: bootstrap.lc._fqy
    field_1411: unknown;
    // 789 obf: bootstrap.lc._ctl
    world!: {
        method_1436: () => { method_1437: (arg0: number, arg1: number) => boolean };
        method_1438: () => { method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 789 obf: bootstrap.lc._fsa
    field_1412!: number;
    // 789 obf: bootstrap.lc._fsb
    field_1413!: number;
    // 789 obf: bootstrap.lc._fsd
    field_1414!: boolean;
    // 789 obf: bootstrap.lc._fse
    field_1415: unknown;
    // 789 obf: bootstrap.lc._fsf
    field_1416!: boolean;
    // 789 obf: bootstrap.lc._fsh
    field_1417!: number;
    // 789 obf: bootstrap.lc._fuh
    field_1418: unknown;
    // 789 obf: bootstrap.lc._fsj
    field_1419!: boolean;
    // 789 obf: bootstrap.lc._fsl
    field_1420!: boolean;
    // 789 obf: bootstrap.lc._fsn
    field_1421!: boolean;

    // 789 obf: bootstrap.bsl.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: number,
        arg5: { waveAmplitude: number; rotation: Float32Array | number[]; patchOrigin: number[] }[] | undefined
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined) {
            throw new Error('1289 ');
        }
        this.squareX = undefined;
        this.squareZ = undefined;
        this.field_3609 = undefined;
        this.field_3610 = undefined;
        this.waterPatches = null;
        BrowserRuntime.method_36(this, Entity, arg0, arg1, arg2, EntityType.field_1676, -1);
        this.squareX = arg3;
        this.squareZ = arg4;
        this.field_3609 = arg5;
        this.method_1405(
            AABB(new Float32Array([0, 0, 0]), new Float32Array([MapConstants.field_113, MapConstants.field_113, MapConstants.field_113]))
        );
    }

    // 789 obf: bootstrap.bsl._vgt
    method_3273(): { waveAmplitude: number; rotation: unknown; patchOrigin: number[] }[] | undefined {
        return this.field_3609;
    }

    // 789 obf: bootstrap.bsl._fce
    method_3128(): Water[] | null {
        return this.waterPatches;
    }

    // 789 obf: bootstrap.bsl._ic
    method_1537(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 789 obf: bootstrap._gxi
            method_3157: (arg0: class_8 | undefined) => boolean;
        }
    ): undefined;
    method_1537(
        this: WaterContainer,
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 789 obf: bootstrap._gxi
            method_3157: (arg0: class_8 | undefined) => boolean;
        }
    ): undefined {
        const var1 = this.method_1399();
        const var2 = this.method_1401();
        if (var2 <= LODLevel.HIGH) {
            if (this.waterPatches === null) {
                const var3 = (this.method_1397() as { method_1438: () => unknown }).method_1438();
                const var4 = (var3 as { method_1438: (arg0: number, arg1: number, arg2: number) => unknown }).method_1438(
                    0,
                    this.squareX! * MapConstants.field_112,
                    this.squareZ! * MapConstants.field_112
                );
                if (var4 !== null) {
                    if (this.field_3610 === undefined) {
                        let var5 = AssetPriority.field_666;
                        if ((this.method_1266() as { method_1934: () => unknown }).method_1934() === arg0) {
                            var5 += AssetPriority.field_1577;
                        }
                        var5 += AssetPriority.field_1578;
                        this.field_3610 = new class_8(
                            var5,
                            this.squareX,
                            this.squareZ,
                            var2,
                            this.field_3609,
                            var4,
                            MapConstants.field_112
                        );
                        if (!arg3.method_3157(this.field_3610)) {
                            this.field_3610 = undefined;
                        }
                        return;
                    }
                    const var6 = this.field_3610.method_2213();
                    if (!(var6 as { field_3280: unknown }).field_3280) {
                        return;
                    }
                    if (!(var6 as { field_3282: unknown }).field_3282) {
                        this.field_3610 = undefined;
                        return;
                    }
                    const var7 = this.field_3610.method_2674();
                    if (var7 !== null) {
                        if (this.waterPatches !== null) {
                            this.method_135();
                        }
                        this.waterPatches = new Array<Water>((var7 as typeof var7 & { length: number }).length);
                        for (let var8 = 0; var8 < this.waterPatches.length; var8++) {
                            const var9 = new GraphNode();
                            const var10 = new WaterPatchRenderer({
                                field_259: arg1,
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
                            this.waterPatches[var8] = new Water(var9, this, this.method_1397(), var10);
                            var9.method_1951(this.waterPatches[var8]);
                            (this.method_1266() as { method_437: (arg0: GraphNode) => void }).method_437(var9);
                            const var11 = var10.method_3168();
                            var9.method_1954(
                                (var11 as { patchOrigin: number[] }).patchOrigin[0],
                                0,
                                (var11 as { patchOrigin: number[] }).patchOrigin[2]
                            );
                        }
                        this.field_3610.method_2686();
                        this.field_3610 = undefined;
                        (this.method_1266() as { method_1948: (arg0: boolean) => void }).method_1948(true);
                    }
                }
            }
        } else {
            this.method_135();
        }
        this.method_1400(var2);
    }

    // 789 obf: bootstrap.bsl._jc
    method_135(): void {
        if (this.waterPatches !== null) {
            for (let var1 = 0; var1 < this.waterPatches.length; var1++) {
                this.waterPatches[var1].method_135();
                (this.method_1266() as { removeChild: (arg0: unknown) => void }).removeChild(this.waterPatches[var1].method_1266());
            }
            this.waterPatches = null;
        }
    }

    // 789 obf: bootstrap.bsl._caa
    method_2048(arg0: unknown, arg1: Float32Array | number[]): void {
        if (this.waterPatches !== null) {
            for (let var1 = 0; var1 < this.waterPatches.length; var1++) {
                this.waterPatches[var1].method_2048(arg0, arg1);
            }
        }
    }

    // 789 obf: bootstrap.bsl._gyu
    method_3274(): boolean {
        return this.waterPatches !== null && this.waterPatches.length > 0;
    }

    // 789 obf: bootstrap.bsl._vgv
    method_3275(arg0: Frustum, arg1: unknown, arg2: unknown): (number | undefined)[] {
        let var1 = Number.MAX_VALUE;
        let var2: number | undefined = undefined;
        if (this.waterPatches !== null) {
            for (let var3 = 0; var3 < this.waterPatches.length; var3++) {
                const var4 = this.waterPatches[var3];
                if ((var4.patchData as (| { method_166: () => void; method_3168: () => { width: number; patchOrigin: number[]; length: number; rotation: unknown }; method_167: () => void; method_647: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: Float32Array, arg5: Float32Array | undefined) => void; method_870: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: Float32Array, arg4: Float32Array | undefined) => void; } | undefined) & { field_3599: unknown }).field_3599 && !(var4.patchData as (| { method_166: () => void; method_3168: () => { width: number; patchOrigin: number[]; length: number; rotation: unknown }; method_167: () => void; method_647: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: Float32Array, arg5: Float32Array | undefined) => void; method_870: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: Float32Array, arg4: Float32Array | undefined) => void; } | undefined) & { hasVisibleSurface: unknown }).hasVisibleSurface) {
                    continue;
                }
                const var5 = this.field_3609![var3];
                const var6 = var4.method_1266().method_1795();
                if (!(arg0.method_531 as ((arg0_2: typeof var6) => ReturnType<typeof arg0.method_531>) & typeof arg0.method_531)(var6)) {
                    continue;
                }
                quat4.method_414(var5.rotation, field_6091, field_6090);
                if (Math.abs(field_6090[1]) > 0.95) {
                    const var7 = (var6 as { method_537: (arg0: unknown) => number }).method_537(arg2);
                    if (var7 < var1) {
                        var1 = var7;
                        var2 = var5.patchOrigin[1];
                    }
                }
            }
        }
        return [var2, var1];
    }

    // 789 obf: bootstrap.bsl._vgx
    method_3276(): number | undefined {
        let var1 = 0;
        let var2 = 0;
        for (let var3 = 0; var3 < this.field_3609!.length; var3++) {
            const var4 = this.field_3609![var3];
            quat4.method_414(var4.rotation, field_6091, field_6090);
            if (Math.abs(field_6090[1]) > 0.95) {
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

    // 789 obf: bootstrap.bsl._vgz
    method_3277(arg0: number[]): number | undefined {
        let var1 = Number.MAX_VALUE;
        let var2: number | undefined = undefined;
        for (let var3 = 0; var3 < this.field_3609!.length; var3++) {
            const var4 = this.field_3609![var3];
            quat4.method_414(var4.rotation, field_6091, field_6090);
            if ((Math.abs as ((arg0: boolean) => number) & typeof Math.abs)(field_6090[1] > 0.95)) {
                const var5 = arg0[1] - var4.patchOrigin[1];
                if (var5 > 0 && var5 < var1) {
                    var1 = var5;
                    var2 = var4.patchOrigin[1];
                }
            }
        }
        return var2;
    }

    // 789 obf: bootstrap.bsl._vhb
    method_3278(): number {
        let var1 = 0;
        for (let var2 = 0; var2 < this.field_3609!.length; var2++) {
            if (this.field_3609![var2].waveAmplitude > var1) {
                var1 = this.field_3609![var2].waveAmplitude;
            }
        }
        return var1;
    }

    // 789 obf: bootstrap.bsl._vhc
    method_3279(arg0: number, arg1: number): unknown {
        const var1 = (this.method_1266() as { method_1435: () => unknown }).method_1435();
        const var2 = (this.method_1397() as { method_1438: () => unknown }).method_1438();
        return (var2 as { method_3162: (arg0: number, arg1: number, arg2: number) => unknown }).method_3162(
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
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
