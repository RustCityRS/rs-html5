import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';

import type { Frustum } from '../../../../math/primitives/Frustum';
import { MapConstants } from '../../../../constants/MapConstants';
import { quat4 } from '../../../../glMatrix/quat4';
import { GraphNode } from '../../../../graphics/runetek7/scenegraph/GraphNode';
import { WaterPatchRenderer } from '../../../../graphics/runetek7/water/WaterPatchRenderer';
import { AABB } from '../../../../math/primitives/AABB';
import { class_20 } from '../../../../unidentified/class_20';
import { AssetPriority } from '../../assetbuilder/AssetPriority';
import { LODLevel } from '../../lod/LODLevel';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';
import { Water } from './Water';

// Candidate method: _ia = build
// Candidate method: _it = destroy

// 783 obf: bootstrap.bhe.c
const field_5700 = new Float32Array(3);
// 783 obf: bootstrap.bhe.a
const field_5701 = [0, 1, 0];
// 783 obf: bootstrap.bhe
export class WaterContainer {
    // 783 obf: bootstrap.bhe._cst
    squareX: number | undefined;
    // 783 obf: bootstrap.bhe._csu
    squareZ: number | undefined;
    // 783 obf: bootstrap.bhe._uuf
    field_3119: { waveAmplitude: number; rotation: Float32Array | number[]; patchOrigin: number[] }[] | undefined;
    // 783 obf: bootstrap.bhe._uuh
    field_3120: class_20 | undefined;
    // 783 obf: bootstrap.bhe._bnh
    waterPatches: Water[] | null;
    // 783 obf: bootstrap.sx._fqd
    method_1337!: typeof Entity.prototype.method_1337;
    // 783 obf: bootstrap.sx._fqf
    method_1458!: typeof Entity.prototype.method_1458;
    // 783 obf: bootstrap.sx._fqg
    method_1445!: typeof Entity.prototype.method_1445;
    // 783 obf: bootstrap.sx._fqh
    method_53!: typeof Entity.prototype.method_53;
    // 783 obf: bootstrap.sx._fqj
    method_1628!: typeof Entity.prototype.method_1628;
    // 783 obf: bootstrap.sx._fqk
    method_1629!: typeof Entity.prototype.method_1629;
    // 783 obf: bootstrap.sx._fql
    method_1630!: typeof Entity.prototype.method_1630;
    // 783 obf: bootstrap.sx._fqn
    method_1631!: typeof Entity.prototype.method_1631;
    // 783 obf: bootstrap.sx._fqo
    method_1632!: typeof Entity.prototype.method_1632;
    // 783 obf: bootstrap.sx._fqq
    method_1633!: typeof Entity.prototype.method_1633;
    // 783 obf: bootstrap.sx._fqs
    method_1634!: typeof Entity.prototype.method_1634;
    // 783 obf: bootstrap.sx._fqt
    method_1635!: typeof Entity.prototype.method_1635;
    // 783 obf: bootstrap.sx._fqv
    method_1636!: typeof Entity.prototype.method_1636;
    // 783 obf: bootstrap.sx._fqw
    method_1637!: typeof Entity.prototype.method_1637;
    // 783 obf: bootstrap.sx._fqx
    method_1638!: typeof Entity.prototype.method_1638;
    // 783 obf: bootstrap.sx._fqz
    method_1639!: typeof Entity.prototype.method_1639;
    // 783 obf: bootstrap.sx._frb
    method_1287!: typeof Entity.prototype.method_1287;
    // 783 obf: bootstrap.sx._frd
    method_1437!: typeof Entity.prototype.method_1437;
    // 783 obf: bootstrap.sx._frf
    method_1434!: typeof Entity.prototype.method_1434;
    // 783 obf: bootstrap.sx._frg
    method_1640!: typeof Entity.prototype.method_1640;
    // 783 obf: bootstrap.sx._frh
    method_1641!: typeof Entity.prototype.method_1641;
    // 783 obf: bootstrap.sx._fri
    method_1642!: typeof Entity.prototype.method_1642;
    // 783 obf: bootstrap.sx._frk
    method_1643!: typeof Entity.prototype.method_1643;
    // 783 obf: bootstrap.sx._frm
    method_1644!: typeof Entity.prototype.method_1644;
    // 783 obf: bootstrap.sx._bda
    method_745!: typeof Entity.prototype.method_745;
    // 783 obf: bootstrap.sx.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 783 obf: bootstrap.sx._frn
    method_1645!: typeof Entity.prototype.method_1645;
    // 783 obf: bootstrap.sx._fro
    method_1646!: typeof Entity.prototype.method_1646;
    // 783 obf: bootstrap.sx._is
    method_1647!: typeof Entity.prototype.method_1647;
    // 783 obf: bootstrap.sx._ir
    method_1648!: typeof Entity.prototype.method_1648;
    // 783 obf: bootstrap.sx._frq
    method_1649!: typeof Entity.prototype.method_1649;
    // 783 obf: bootstrap.sx._frt
    method_1650!: typeof Entity.prototype.method_1650;
    // 783 obf: bootstrap.sx._fru
    method_1651!: typeof Entity.prototype.method_1651;
    // 783 obf: bootstrap.sx._frv
    method_1652!: typeof Entity.prototype.method_1652;
    // 783 obf: bootstrap.sx._frw
    method_1653!: typeof Entity.prototype.method_1653;
    // 783 obf: bootstrap.sx._fry
    method_1654!: typeof Entity.prototype.method_1654;
    // 783 obf: bootstrap.sx._frz
    method_1655!: typeof Entity.prototype.method_1655;
    // 783 obf: bootstrap.sx._fsb
    method_1656!: typeof Entity.prototype.method_1656;
    // 783 obf: bootstrap.sx._fsc
    method_1657!: typeof Entity.prototype.method_1657;
    // 783 obf: bootstrap.sx._fsd
    method_1658!: typeof Entity.prototype.method_1658;
    // 783 obf: bootstrap.sx._fsg
    method_1659!: typeof Entity.prototype.method_1659;
    // 783 obf: bootstrap.sx._fsi
    method_1660!: typeof Entity.prototype.method_1660;
    // 783 obf: bootstrap.sx._fsj
    method_1661!: typeof Entity.prototype.method_1661;
    // 783 obf: bootstrap.sx._fsk
    method_1662!: typeof Entity.prototype.method_1662;
    // 783 obf: bootstrap.sx._fsm
    method_1663!: typeof Entity.prototype.method_1663;
    // 783 obf: bootstrap.sx._je
    method_1664!: typeof Entity.prototype.method_1664;
    // 783 obf: bootstrap.sx._fso
    method_1665!: typeof Entity.prototype.method_1665;
    // 783 obf: bootstrap.sx._fsq
    method_1666!: typeof Entity.prototype.method_1666;
    // 783 obf: bootstrap.sx._fss
    method_1667!: typeof Entity.prototype.method_1667;
    // 783 obf: bootstrap.sx._fst
    method_1668!: typeof Entity.prototype.method_1668;
    // 783 obf: bootstrap.sx.node
    node!: {
        method_1287: () => { getHeight: () => number };
        method_1437: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_615: (arg0: unknown) => void;
        method_1432: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 783 obf: bootstrap.sx.parent
    parent!: { method_1639: unknown } | null;
    // 783 obf: bootstrap.sx._fpn
    field_83!: number;
    // 783 obf: bootstrap.sx._fpp
    field_1659!: number;
    // 783 obf: bootstrap.sx._fpq
    field_1660: { field_1661: unknown; field_1662: unknown }[] | undefined;
    // 783 obf: bootstrap.sx.level
    level!: number;
    // 783 obf: bootstrap.sx._fol
    field_1663: unknown;
    // 783 obf: bootstrap.sx._csr
    world!: {
        method_1669: () => { method_1670: (arg0: number, arg1: number) => boolean };
        method_1671: () => { method_1672: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 783 obf: bootstrap.sx._fpr
    field_1664!: number;
    // 783 obf: bootstrap.sx._fpt
    field_1665!: number;
    // 783 obf: bootstrap.sx._fpu
    field_1666!: boolean;
    // 783 obf: bootstrap.sx._fpv
    field_1667: unknown;
    // 783 obf: bootstrap.sx._fpx
    field_1668!: boolean;
    // 783 obf: bootstrap.sx._fpy
    field_1669!: number;
    // 783 obf: bootstrap.sx._frr
    field_1670: unknown;
    // 783 obf: bootstrap.sx._fpz
    field_1671!: boolean;
    // 783 obf: bootstrap.sx._fqb
    field_1672!: boolean;
    // 783 obf: bootstrap.sx._fqc
    field_1673!: boolean;

    // 783 obf: bootstrap.bhe.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: number,
        arg5: { waveAmplitude: number; rotation: Float32Array | number[]; patchOrigin: number[] }[] | undefined
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined) {
            throw new Error('1748 ');
        }
        this.squareX = undefined;
        this.squareZ = undefined;
        this.field_3119 = undefined;
        this.field_3120 = undefined;
        this.waterPatches = null;
        BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_2304, -1);
        this.squareX = arg3;
        this.squareZ = arg4;
        this.field_3119 = arg5;
        this.method_1437(
            AABB(new Float32Array([0, 0, 0]), new Float32Array([MapConstants.field_1598, MapConstants.field_1598, MapConstants.field_1598]))
        );
    }

    // 783 obf: bootstrap.bhe._uuj
    method_2726(): { waveAmplitude: number; rotation: unknown; patchOrigin: number[] }[] | undefined {
        return this.field_3119;
    }

    // 783 obf: bootstrap.bhe._fab
    method_2727(): Water[] | null {
        return this.waterPatches;
    }

    // 783 obf: bootstrap.bhe._ia
    method_2043(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 783 obf: bootstrap._gvg
            method_1834: (arg0: class_20 | undefined) => boolean;
        }
    ): undefined;
    method_2043(
        this: WaterContainer,
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 783 obf: bootstrap._gvg
            method_1834: (arg0: class_20 | undefined) => boolean;
        }
    ): undefined {
        const var1 = this.method_1634();
        const var2 = this.method_1636();
        if (var2 <= LODLevel.HIGH) {
            if (this.waterPatches === null) {
                const var3 = (this.method_1632() as { method_1671: () => unknown }).method_1671();
                const var4 = (var3 as { method_1671: (arg0: number, arg1: number, arg2: number) => unknown }).method_1671(
                    0,
                    this.squareX! * MapConstants.field_1597,
                    this.squareZ! * MapConstants.field_1597
                );
                if (var4 !== null) {
                    if (this.field_3120 === undefined) {
                        let var5 = AssetPriority.field_884;
                        if ((this.method_1337() as { method_1447: () => unknown }).method_1447() === arg0) {
                            var5 += AssetPriority.field_2249;
                        }
                        var5 += AssetPriority.field_2250;
                        this.field_3120 = new class_20(
                            var5,
                            this.squareX,
                            this.squareZ,
                            var2,
                            this.field_3119,
                            var4,
                            MapConstants.field_1597
                        );
                        if (!arg3.method_1834(this.field_3120)) {
                            this.field_3120 = undefined;
                        }
                        return;
                    }
                    const var6 = this.field_3120.method_1769();
                    if (!(var6 as { field_1744: unknown }).field_1744) {
                        return;
                    }
                    if (!(var6 as { field_1748: unknown }).field_1748) {
                        this.field_3120 = undefined;
                        return;
                    }
                    const var7 = this.field_3120.method_1787();
                    if (var7 !== null) {
                        if (this.waterPatches !== null) {
                            this.method_68();
                        }
                        this.waterPatches = new Array<Water>((var7 as typeof var7 & { length: number }).length);
                        for (let var8 = 0; var8 < this.waterPatches.length; var8++) {
                            const var9 = new GraphNode();
                            const var10 = new WaterPatchRenderer({
                                field_159: arg1,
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
                            this.waterPatches[var8] = new Water(var9, this, this.method_1632(), var10);
                            var9.method_1440(this.waterPatches[var8]);
                            (this.method_1337() as { method_1444: (arg0: GraphNode) => void }).method_1444(var9);
                            const var11 = var10.method_2713();
                            var9.method_1449(
                                (var11 as { patchOrigin: number[] }).patchOrigin[0],
                                0,
                                (var11 as { patchOrigin: number[] }).patchOrigin[2]
                            );
                        }
                        this.field_3120.method_1778();
                        this.field_3120 = undefined;
                        (this.method_1337() as { method_1431: (arg0: boolean) => void }).method_1431(true);
                    }
                }
            }
        } else {
            this.method_68();
        }
        this.method_1635(var2);
    }

    // 783 obf: bootstrap.bhe._it
    method_68(): void {
        if (this.waterPatches !== null) {
            for (let var1 = 0; var1 < this.waterPatches.length; var1++) {
                this.waterPatches[var1].method_68();
                (this.method_1337() as { removeChild: (arg0: unknown) => void }).removeChild(this.waterPatches[var1].method_1337());
            }
            this.waterPatches = null;
        }
    }

    // 783 obf: bootstrap.bhe._bzj
    method_2009(arg0: unknown, arg1: Float32Array | number[]): void {
        if (this.waterPatches !== null) {
            for (let var1 = 0; var1 < this.waterPatches.length; var1++) {
                this.waterPatches[var1].method_2009(arg0, arg1);
            }
        }
    }

    // 783 obf: bootstrap.bhe._gwk
    method_2728(): boolean {
        return this.waterPatches !== null && this.waterPatches.length > 0;
    }

    // 783 obf: bootstrap.bhe._uuk
    method_2729(arg0: Frustum, arg1: unknown, arg2: unknown): (number | undefined)[] {
        let var1 = Number.MAX_VALUE;
        let var2: number | undefined = undefined;
        if (this.waterPatches !== null) {
            for (let var3 = 0; var3 < this.waterPatches.length; var3++) {
                const var4 = this.waterPatches[var3];
                if ((var4.patchData as (| { method_65: () => void; method_2713: () => { width: number; patchOrigin: number[]; length: number; rotation: unknown }; method_66: () => void; method_1009: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: Float32Array, arg5: Float32Array | undefined) => void; method_1120: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: Float32Array, arg4: Float32Array | undefined) => void; } | undefined) & { field_3109: unknown }).field_3109 && !(var4.patchData as (| { method_65: () => void; method_2713: () => { width: number; patchOrigin: number[]; length: number; rotation: unknown }; method_66: () => void; method_1009: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: Float32Array, arg5: Float32Array | undefined) => void; method_1120: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: Float32Array, arg4: Float32Array | undefined) => void; } | undefined) & { hasVisibleSurface: unknown }).hasVisibleSurface) {
                    continue;
                }
                const var5 = this.field_3119![var3];
                const var6 = var4.method_1337().method_1438();
                if (!(arg0.method_1251 as ((arg0_2: typeof var6) => ReturnType<typeof arg0.method_1251>) & typeof arg0.method_1251)(var6)) {
                    continue;
                }
                quat4.method_594(var5.rotation, field_5701, field_5700);
                if (Math.abs(field_5700[1]) > 0.95) {
                    const var7 = (var6 as { method_1257: (arg0: unknown) => number }).method_1257(arg2);
                    if (var7 < var1) {
                        var1 = var7;
                        var2 = var5.patchOrigin[1];
                    }
                }
            }
        }
        return [var2, var1];
    }

    // 783 obf: bootstrap.bhe._uul
    method_2730(): number | undefined {
        let var1 = 0;
        let var2 = 0;
        for (let var3 = 0; var3 < this.field_3119!.length; var3++) {
            const var4 = this.field_3119![var3];
            quat4.method_594(var4.rotation, field_5701, field_5700);
            if (Math.abs(field_5700[1]) > 0.95) {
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

    // 783 obf: bootstrap.bhe._uun
    method_2731(arg0: number[]): number | undefined {
        let var1 = Number.MAX_VALUE;
        let var2: number | undefined = undefined;
        for (let var3 = 0; var3 < this.field_3119!.length; var3++) {
            const var4 = this.field_3119![var3];
            quat4.method_594(var4.rotation, field_5701, field_5700);
            if ((Math.abs as ((arg0: boolean) => number) & typeof Math.abs)(field_5700[1] > 0.95)) {
                const var5 = arg0[1] - var4.patchOrigin[1];
                if (var5 > 0 && var5 < var1) {
                    var1 = var5;
                    var2 = var4.patchOrigin[1];
                }
            }
        }
        return var2;
    }

    // 783 obf: bootstrap.bhe._uuo
    method_2732(): number {
        let var1 = 0;
        for (let var2 = 0; var2 < this.field_3119!.length; var2++) {
            if (this.field_3119![var2].waveAmplitude > var1) {
                var1 = this.field_3119![var2].waveAmplitude;
            }
        }
        return var1;
    }

    // 783 obf: bootstrap.bhe._uup
    method_2733(arg0: number, arg1: number): unknown {
        const var1 = (this.method_1337() as { method_1432: () => unknown }).method_1432();
        const var2 = (this.method_1632() as { method_1671: () => unknown }).method_1671();
        return (var2 as { method_2734: (arg0: number, arg1: number, arg2: number) => unknown }).method_2734(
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
