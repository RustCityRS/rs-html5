import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';

import type { Frustum } from '../../../../math/primitives/Frustum';
import { MapConstants } from '../../../../constants/MapConstants';
import { quat4 } from '../../../../glMatrix/quat4';
import { GraphNode } from '../../../../graphics/runetek7/scenegraph/GraphNode';
import { WaterPatchRenderer } from '../../../../graphics/runetek7/water/WaterPatchRenderer';
import { AABB } from '../../../../math/primitives/AABB';
import { class_30 } from '../../../../unidentified/class_30';
import { AssetPriority } from '../../assetbuilder/AssetPriority';
import { LODLevel } from '../../lod/LODLevel';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';
import { Water } from './Water';

// Candidate method: _is = build
// Candidate method: _jl = destroy

// 854 obf: bootstrap.bor.c
const field_5479 = new Float32Array(3);
// 854 obf: bootstrap.bor.a
const field_5480 = [0, 1, 0];
// 854 obf: bootstrap.bor
export class WaterContainer {
    // 854 obf: bootstrap.bor._cut
    squareX: number | undefined;
    // 854 obf: bootstrap.bor._cuv
    squareZ: number | undefined;
    // 854 obf: bootstrap.bor._wjk
    field_1866: { waveAmplitude: number; rotation: Float32Array | number[]; patchOrigin: number[] }[] | undefined;
    // 854 obf: bootstrap.bor._wjm
    field_1867: class_30 | undefined;
    // 854 obf: bootstrap.bor._bnv
    waterPatches: Water[] | null;
    // 854 obf: bootstrap.bui._fue
    method_1079!: typeof Entity.prototype.method_1079;
    // 854 obf: bootstrap.bui._fug
    method_778!: typeof Entity.prototype.method_778;
    // 854 obf: bootstrap.bui._fuh
    method_1445!: typeof Entity.prototype.method_1445;
    // 854 obf: bootstrap.bui._fui
    method_300!: typeof Entity.prototype.method_300;
    // 854 obf: bootstrap.bui._fuk
    method_1446!: typeof Entity.prototype.method_1446;
    // 854 obf: bootstrap.bui._ful
    method_1447!: typeof Entity.prototype.method_1447;
    // 854 obf: bootstrap.bui._fum
    method_1448!: typeof Entity.prototype.method_1448;
    // 854 obf: bootstrap.bui._fun
    method_1449!: typeof Entity.prototype.method_1449;
    // 854 obf: bootstrap.bui._fuo
    method_1450!: typeof Entity.prototype.method_1450;
    // 854 obf: bootstrap.bui._fuq
    method_1451!: typeof Entity.prototype.method_1451;
    // 854 obf: bootstrap.bui._fut
    method_1452!: typeof Entity.prototype.method_1452;
    // 854 obf: bootstrap.bui._fuv
    method_1453!: typeof Entity.prototype.method_1453;
    // 854 obf: bootstrap.bui._fuw
    method_1454!: typeof Entity.prototype.method_1454;
    // 854 obf: bootstrap.bui._fuy
    method_1455!: typeof Entity.prototype.method_1455;
    // 854 obf: bootstrap.bui._fuz
    method_1456!: typeof Entity.prototype.method_1456;
    // 854 obf: bootstrap.bui._fva
    method_1457!: typeof Entity.prototype.method_1457;
    // 854 obf: bootstrap.bui._fvc
    method_89!: typeof Entity.prototype.method_89;
    // 854 obf: bootstrap.bui._fvd
    method_1458!: typeof Entity.prototype.method_1458;
    // 854 obf: bootstrap.bui._fve
    method_989!: typeof Entity.prototype.method_989;
    // 854 obf: bootstrap.bui._fvg
    method_1459!: typeof Entity.prototype.method_1459;
    // 854 obf: bootstrap.bui._fvh
    method_1460!: typeof Entity.prototype.method_1460;
    // 854 obf: bootstrap.bui._fvj
    method_1461!: typeof Entity.prototype.method_1461;
    // 854 obf: bootstrap.bui._fvl
    method_1462!: typeof Entity.prototype.method_1462;
    // 854 obf: bootstrap.bui._fvm
    method_1463!: typeof Entity.prototype.method_1463;
    // 854 obf: bootstrap.bui._bdg
    method_828!: typeof Entity.prototype.method_828;
    // 854 obf: bootstrap.bui.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 854 obf: bootstrap.bui._fvo
    method_1464!: typeof Entity.prototype.method_1464;
    // 854 obf: bootstrap.bui._fvp
    method_1465!: typeof Entity.prototype.method_1465;
    // 854 obf: bootstrap.bui._jk
    method_1466!: typeof Entity.prototype.method_1466;
    // 854 obf: bootstrap.bui._jh
    method_1467!: typeof Entity.prototype.method_1467;
    // 854 obf: bootstrap.bui._fvr
    method_1468!: typeof Entity.prototype.method_1468;
    // 854 obf: bootstrap.bui._fvu
    method_1469!: typeof Entity.prototype.method_1469;
    // 854 obf: bootstrap.bui._fvw
    method_1470!: typeof Entity.prototype.method_1470;
    // 854 obf: bootstrap.bui._fvy
    method_1471!: typeof Entity.prototype.method_1471;
    // 854 obf: bootstrap.bui._fwa
    method_1472!: typeof Entity.prototype.method_1472;
    // 854 obf: bootstrap.bui._fwb
    method_1473!: typeof Entity.prototype.method_1473;
    // 854 obf: bootstrap.bui._fwc
    method_1474!: typeof Entity.prototype.method_1474;
    // 854 obf: bootstrap.bui._fwe
    method_1475!: typeof Entity.prototype.method_1475;
    // 854 obf: bootstrap.bui._fwg
    method_1476!: typeof Entity.prototype.method_1476;
    // 854 obf: bootstrap.bui._fwh
    method_1477!: typeof Entity.prototype.method_1477;
    // 854 obf: bootstrap.bui._fwl
    method_1478!: typeof Entity.prototype.method_1478;
    // 854 obf: bootstrap.bui._fwn
    method_1479!: typeof Entity.prototype.method_1479;
    // 854 obf: bootstrap.bui._fwp
    method_1480!: typeof Entity.prototype.method_1480;
    // 854 obf: bootstrap.bui._fwr
    method_1481!: typeof Entity.prototype.method_1481;
    // 854 obf: bootstrap.bui._fwt
    method_1482!: typeof Entity.prototype.method_1482;
    // 854 obf: bootstrap.bui._jr
    method_1483!: typeof Entity.prototype.method_1483;
    // 854 obf: bootstrap.bui._fwu
    method_1484!: typeof Entity.prototype.method_1484;
    // 854 obf: bootstrap.bui._fww
    method_1485!: typeof Entity.prototype.method_1485;
    // 854 obf: bootstrap.bui._fwy
    method_1486!: typeof Entity.prototype.method_1486;
    // 854 obf: bootstrap.bui._fxa
    method_1487!: typeof Entity.prototype.method_1487;
    // 854 obf: bootstrap.bui.node
    node!: {
        method_89: () => { getHeight: () => number };
        method_1458: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_48: (arg0: unknown) => void;
        method_1488: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 854 obf: bootstrap.bui.parent
    parent!: { method_1457: unknown } | null;
    // 854 obf: bootstrap.bui._ftn
    field_435!: number;
    // 854 obf: bootstrap.bui._ftp
    field_1503!: number;
    // 854 obf: bootstrap.bui._ftq
    field_1504: { field_1505: unknown; field_1506: unknown }[] | undefined;
    // 854 obf: bootstrap.bui.level
    level!: number;
    // 854 obf: bootstrap.bui._fso
    field_1507: unknown;
    // 854 obf: bootstrap.bui._cku
    world!: {
        method_1489: () => { method_1490: (arg0: number, arg1: number) => boolean };
        method_1491: () => { method_1492: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 854 obf: bootstrap.bui._ftr
    field_1508!: number;
    // 854 obf: bootstrap.bui._ftt
    field_1509!: number;
    // 854 obf: bootstrap.bui._ftv
    field_1510!: boolean;
    // 854 obf: bootstrap.bui._ftw
    field_1511: unknown;
    // 854 obf: bootstrap.bui._ftx
    field_1512!: boolean;
    // 854 obf: bootstrap.bui._ftz
    field_1513!: number;
    // 854 obf: bootstrap.bui._fvs
    field_1514: unknown;
    // 854 obf: bootstrap.bui._fua
    field_1515!: boolean;
    // 854 obf: bootstrap.bui._fub
    field_1516!: boolean;
    // 854 obf: bootstrap.bui._fud
    field_1517!: boolean;

    // 854 obf: bootstrap.bor.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: number,
        arg5: { waveAmplitude: number; rotation: Float32Array | number[]; patchOrigin: number[] }[] | undefined
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined) {
            throw new Error('1885 ');
        }
        this.squareX = undefined;
        this.squareZ = undefined;
        this.field_1866 = undefined;
        this.field_1867 = undefined;
        this.waterPatches = null;
        BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_1054, -1);
        this.squareX = arg3;
        this.squareZ = arg4;
        this.field_1866 = arg5;
        this.method_1458(
            AABB(new Float32Array([0, 0, 0]), new Float32Array([MapConstants.field_994, MapConstants.field_994, MapConstants.field_994]))
        );
    }

    // 854 obf: bootstrap.bor._wjn
    method_1901(): { waveAmplitude: number; rotation: unknown; patchOrigin: number[] }[] | undefined {
        return this.field_1866;
    }

    // 854 obf: bootstrap.bor._fcy
    method_1887(): Water[] | null {
        return this.waterPatches;
    }

    // 854 obf: bootstrap.bor._is
    method_1616(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 854 obf: bootstrap._hbs
            method_1665: (arg0: class_30 | undefined) => boolean;
        }
    ): undefined;
    method_1616(
        this: WaterContainer,
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 854 obf: bootstrap._hbs
            method_1665: (arg0: class_30 | undefined) => boolean;
        }
    ): undefined {
        const var1 = this.method_1452();
        const var2 = this.method_1454();
        if (var2 <= LODLevel.HIGH) {
            if (this.waterPatches === null) {
                const var3 = (this.method_1450() as { method_1491: () => unknown }).method_1491();
                const var4 = (var3 as { method_1491: (arg0: number, arg1: number, arg2: number) => unknown }).method_1491(
                    0,
                    this.squareX! * MapConstants.field_993,
                    this.squareZ! * MapConstants.field_993
                );
                if (var4 !== null) {
                    if (this.field_1867 === undefined) {
                        let var5 = AssetPriority.field_378;
                        if ((this.method_1079() as { method_1765: () => unknown }).method_1765() === arg0) {
                            var5 += AssetPriority.field_1495;
                        }
                        var5 += AssetPriority.field_1496;
                        this.field_1867 = new class_30(
                            var5,
                            this.squareX,
                            this.squareZ,
                            var2,
                            this.field_1866,
                            var4,
                            MapConstants.field_993
                        );
                        if (!arg3.method_1665(this.field_1867)) {
                            this.field_1867 = undefined;
                        }
                        return;
                    }
                    const var6 = this.field_1867.method_974();
                    if (!(var6 as { field_998: unknown }).field_998) {
                        return;
                    }
                    if (!(var6 as { field_1002: unknown }).field_1002) {
                        this.field_1867 = undefined;
                        return;
                    }
                    const var7 = this.field_1867.method_988();
                    if (var7 !== null) {
                        if (this.waterPatches !== null) {
                            this.method_302();
                        }
                        this.waterPatches = new Array<Water>((var7 as typeof var7 & { length: number }).length);
                        for (let var8 = 0; var8 < this.waterPatches.length; var8++) {
                            const var9 = new GraphNode();
                            const var10 = new WaterPatchRenderer({
                                field_261: arg1,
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
                            this.waterPatches[var8] = new Water(var9, this, this.method_1450(), var10);
                            var9.method_1761(this.waterPatches[var8]);
                            (this.method_1079() as { method_854: (arg0: GraphNode) => void }).method_854(var9);
                            const var11 = var10.method_1889();
                            var9.method_1706(
                                (var11 as { patchOrigin: number[] }).patchOrigin[0],
                                0,
                                (var11 as { patchOrigin: number[] }).patchOrigin[2]
                            );
                        }
                        this.field_1867.method_984();
                        this.field_1867 = undefined;
                        (this.method_1079() as { method_1757: (arg0: boolean) => void }).method_1757(true);
                    }
                }
            }
        } else {
            this.method_302();
        }
        this.method_1453(var2);
    }

    // 854 obf: bootstrap.bor._jl
    method_302(): void {
        if (this.waterPatches !== null) {
            for (let var1 = 0; var1 < this.waterPatches.length; var1++) {
                this.waterPatches[var1].method_302();
                (this.method_1079() as { removeChild: (arg0: unknown) => void }).removeChild(this.waterPatches[var1].method_1079());
            }
            this.waterPatches = null;
        }
    }

    // 854 obf: bootstrap.bor._bzw
    method_1673(arg0: unknown, arg1: Float32Array | number[]): void {
        if (this.waterPatches !== null) {
            for (let var1 = 0; var1 < this.waterPatches.length; var1++) {
                this.waterPatches[var1].method_1673(arg0, arg1);
            }
        }
    }

    // 854 obf: bootstrap.bor._hcw
    method_1902(): boolean {
        return this.waterPatches !== null && this.waterPatches.length > 0;
    }

    // 854 obf: bootstrap.bor._wjp
    method_1903(arg0: Frustum, arg1: unknown, arg2: unknown): (number | undefined)[] {
        let var1 = Number.MAX_VALUE;
        let var2: number | undefined = undefined;
        if (this.waterPatches !== null) {
            for (let var3 = 0; var3 < this.waterPatches.length; var3++) {
                const var4 = this.waterPatches[var3];
                if ((var4.patchData as (| { method_129: () => void; method_1889: () => { width: number; patchOrigin: number[]; length: number; rotation: unknown }; method_128: () => void; method_612: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: Float32Array, arg5: Float32Array | undefined) => void; method_755: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: Float32Array, arg4: Float32Array | undefined) => void; } | undefined) & { field_1856: unknown }).field_1856 && !(var4.patchData as (| { method_129: () => void; method_1889: () => { width: number; patchOrigin: number[]; length: number; rotation: unknown }; method_128: () => void; method_612: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: Float32Array, arg5: Float32Array | undefined) => void; method_755: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: Float32Array, arg4: Float32Array | undefined) => void; } | undefined) & { hasVisibleSurface: unknown }).hasVisibleSurface) {
                    continue;
                }
                const var5 = this.field_1866![var3];
                const var6 = var4.method_1079().method_1561();
                if (!(arg0.method_72 as ((arg0_2: typeof var6) => ReturnType<typeof arg0.method_72>) & typeof arg0.method_72)(var6)) {
                    continue;
                }
                quat4.method_40(var5.rotation, field_5480, field_5479);
                if (Math.abs(field_5479[1]) > 0.95) {
                    const var7 = (var6 as { method_78: (arg0: unknown) => number }).method_78(arg2);
                    if (var7 < var1) {
                        var1 = var7;
                        var2 = var5.patchOrigin[1];
                    }
                }
            }
        }
        return [var2, var1];
    }

    // 854 obf: bootstrap.bor._wjr
    method_1904(): number | undefined {
        let var1 = 0;
        let var2 = 0;
        for (let var3 = 0; var3 < this.field_1866!.length; var3++) {
            const var4 = this.field_1866![var3];
            quat4.method_40(var4.rotation, field_5480, field_5479);
            if (Math.abs(field_5479[1]) > 0.95) {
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

    // 854 obf: bootstrap.bor._wjs
    method_1905(arg0: number[]): number | undefined {
        let var1 = Number.MAX_VALUE;
        let var2: number | undefined = undefined;
        for (let var3 = 0; var3 < this.field_1866!.length; var3++) {
            const var4 = this.field_1866![var3];
            quat4.method_40(var4.rotation, field_5480, field_5479);
            if ((Math.abs as ((arg0: boolean) => number) & typeof Math.abs)(field_5479[1] > 0.95)) {
                const var5 = arg0[1] - var4.patchOrigin[1];
                if (var5 > 0 && var5 < var1) {
                    var1 = var5;
                    var2 = var4.patchOrigin[1];
                }
            }
        }
        return var2;
    }

    // 854 obf: bootstrap.bor._wjt
    method_1906(): number {
        let var1 = 0;
        for (let var2 = 0; var2 < this.field_1866!.length; var2++) {
            if (this.field_1866![var2].waveAmplitude > var1) {
                var1 = this.field_1866![var2].waveAmplitude;
            }
        }
        return var1;
    }

    // 854 obf: bootstrap.bor._wjv
    method_1907(arg0: number, arg1: number): unknown {
        const var1 = (this.method_1079() as { method_1488: () => unknown }).method_1488();
        const var2 = (this.method_1450() as { method_1491: () => unknown }).method_1491();
        return (var2 as { method_1908: (arg0: number, arg1: number, arg2: number) => unknown }).method_1908(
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
